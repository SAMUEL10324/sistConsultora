<?php

namespace App\Http\Controllers\Dashboard\Solicitudes;

use App\Http\Controllers\Controller;
use App\Models\Area;
use App\Models\Cliente;
use App\Models\SolicitudContacto;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;

class SolicitudController extends Controller
{
    /**
     * Asegura que la tabla solicitudes_contacto cuente con las columnas requeridas.
     */
    private function asegurarColumnasTabla(): void
    {
        if (! Schema::hasTable('solicitudes_contacto')) {
            return;
        }

        try {
            $faltantes = ! Schema::hasColumn('solicitudes_contacto', 'area')
                || ! Schema::hasColumn('solicitudes_contacto', 'area_id')
                || ! Schema::hasColumn('solicitudes_contacto', 'sede')
                || ! Schema::hasColumn('solicitudes_contacto', 'prioridad')
                || ! Schema::hasColumn('solicitudes_contacto', 'profesional_asignado_id');

            if ($faltantes) {
                Schema::table('solicitudes_contacto', function ($table) {
                    if (! Schema::hasColumn('solicitudes_contacto', 'area')) {
                        $table->string('area', 100)->nullable();
                    }
                    if (! Schema::hasColumn('solicitudes_contacto', 'area_id')) {
                        $table->unsignedBigInteger('area_id')->nullable();
                    }
                    if (! Schema::hasColumn('solicitudes_contacto', 'sede')) {
                        $table->string('sede', 100)->nullable();
                    }
                    if (! Schema::hasColumn('solicitudes_contacto', 'prioridad')) {
                        $table->string('prioridad', 20)->default('MEDIA');
                    }
                    if (! Schema::hasColumn('solicitudes_contacto', 'profesional_asignado_id')) {
                        $table->unsignedBigInteger('profesional_asignado_id')->nullable();
                    }
                });
            }
        } catch (\Throwable $e) {
            // Silencioso ante contingencias de permisos DDL
        }
    }

    /**
     * Verifica si ya existe una solicitud de contacto activa (nueva o en revisión)
     * registrada con el mismo CUIT/CUIL, ignorando guiones, espacios y puntos.
     */
    private function existeSolicitudActivaConCuit(?string $cuit): bool
    {
        $cuitLimpio = trim((string) $cuit);
        if ($cuitLimpio === '' || strtoupper($cuitLimpio) === 'S/D') {
            return false;
        }

        $soloDigitos = preg_replace('/\D+/', '', $cuitLimpio);

        $query = SolicitudContacto::query()
            ->whereRaw("LOWER(TRIM(COALESCE(estado, ''))) IN ('nuevas', 'en_revision', 'pendiente')");

        if ($soloDigitos !== '') {
            if (DB::getDriverName() === 'pgsql') {
                $query->whereRaw("REGEXP_REPLACE(COALESCE(cuit_cuil, ''), '[^0-9]', '', 'g') = ?", [$soloDigitos]);
            } else {
                $query->whereRaw("REPLACE(REPLACE(REPLACE(TRIM(COALESCE(cuit_cuil, '')), '-', ''), ' ', ''), '.', '') = ?", [$soloDigitos]);
            }
        } else {
            $query->whereRaw('LOWER(TRIM(cuit_cuil)) = ?', [mb_strtolower($cuitLimpio)]);
        }

        return $query->exists();
    }

    /**
     * Determina si el usuario cuenta con perfil o permisos de Administrador Global.
     */
    private function esAdministrador(?User $user): bool
    {
        if (! $user || ! $user->estado) {
            return false;
        }

        return $user->tienePermiso('usuarios.usuarios.ver')
            || $user->tienePermiso('perfiles.perfiles.ver')
            || $user->perfiles()
                ->where('perfiles.estado', true)
                ->wherePivot('estado', true)
                ->where('perfiles.nombre', 'ilike', '%admin%')
                ->exists();
    }

    /**
     * Aplica filtro estricto de pertenencia de una solicitud a un área técnica específica.
     */
    private function aplicarFiltroPorArea($query, ?Area $areaModel, ?string $areaNombre = null): void
    {
        $tieneColAreaId = Schema::hasColumn('solicitudes_contacto', 'area_id');
        $tieneColArea = Schema::hasColumn('solicitudes_contacto', 'area');

        if (! $areaModel && empty($areaNombre)) {
            $query->whereRaw('1 = 0');
            return;
        }

        $nombreNormalizado = mb_strtolower(trim($areaModel ? $areaModel->nombre : (string) $areaNombre));

        $query->where(function ($sub) use ($areaModel, $nombreNormalizado, $tieneColAreaId, $tieneColArea) {
            if ($areaModel && $tieneColAreaId && $tieneColArea) {
                $sub->where('solicitudes_contacto.area_id', $areaModel->id)
                    ->orWhere(function ($legacy) use ($nombreNormalizado) {
                        $legacy->whereNull('solicitudes_contacto.area_id')
                            ->whereRaw('LOWER(TRIM(solicitudes_contacto.area)) = ?', [$nombreNormalizado]);
                    });
            } elseif ($areaModel && $tieneColAreaId) {
                $sub->where('solicitudes_contacto.area_id', $areaModel->id);
            } elseif ($tieneColArea && $nombreNormalizado !== '') {
                $sub->whereRaw('LOWER(TRIM(solicitudes_contacto.area)) = ?', [$nombreNormalizado]);
            } else {
                $sub->whereRaw('1 = 0');
            }
        });
    }

    /**
     * Muestra la Tabla Maestra de Gestión de la Bandeja de Solicitudes (RF-5.3)
     * Soporta la Bandeja General (admision.solicitudes) y Mi Bandeja Asignada (admision.bandeja_profesional).
     */
    public function ver(Request $request)
    {
        $this->asegurarColumnasTabla();

        $usuarioAutenticado = $request->user();
        if (! $usuarioAutenticado) {
            abort(403, 'Acceso denegado: Usuario no autenticado.');
        }

        // Permisos reales del usuario autenticado sobre Admisión
        $puedeVerGeneral = $usuarioAutenticado->tienePermiso('admision.solicitudes.ver');
        $puedeVerPersonal = $usuarioAutenticado->tienePermiso('admision.bandeja_profesional.ver');

        if (! $puedeVerGeneral && ! $puedeVerPersonal) {
            abort(403, 'Acceso denegado: No posee permisos para acceder al módulo de Admisión.');
        }

        // Determinar la bandeja activa respetando estrictamente los permisos del usuario
        if ($puedeVerGeneral && $puedeVerPersonal) {
            $bandejaActiva = $request->input('bandeja') === 'personal' ? 'personal' : 'general';
        } elseif ($puedeVerPersonal) {
            $bandejaActiva = 'personal';
        } else {
            $bandejaActiva = 'general';
        }

        $puedeEditarGeneral = $usuarioAutenticado->tienePermiso('admision.solicitudes.editar');
        $puedeEditarPersonal = $usuarioAutenticado->tienePermiso('admision.bandeja_profesional.editar');
        $puedeDeshabilitarGeneral = $usuarioAutenticado->tienePermiso('admision.solicitudes.deshabilitar');
        $puedeDeshabilitarPersonal = $usuarioAutenticado->tienePermiso('admision.bandeja_profesional.deshabilitar');
        $puedeDerivar = $usuarioAutenticado->tienePermiso('admision.derivar.derivar');
        $puedeConvertir = $usuarioAutenticado->tienePermiso('admision.transformar.convertir');

        $puedeEditarActiva = $bandejaActiva === 'personal'
            ? ($puedeEditarPersonal || $puedeEditarGeneral)
            : $puedeEditarGeneral;

        $puedeDeshabilitarActiva = $bandejaActiva === 'personal'
            ? ($puedeDeshabilitarPersonal || $puedeDeshabilitarGeneral)
            : $puedeDeshabilitarGeneral;

        $esAdmin = $this->esAdministrador($usuarioAutenticado);
        $tieneColProfesional = Schema::hasColumn('solicitudes_contacto', 'profesional_asignado_id');

        // Obtener siempre el área actual asignada al usuario directamente desde la BD
        $areaUsuario = ($usuarioAutenticado->area_id)
            ? Area::find($usuarioAutenticado->area_id)
            : null;

        // Callback para restringir expedientes estrictamente al área actual del profesional en bandeja general.
        // Si el profesional fue desasignado de su área (area_id = null), no ve ninguna consulta general.
        $aplicarRestriccionArea = function ($q) use ($areaUsuario) {
            if (! $areaUsuario) {
                $q->whereRaw('1 = 0');
                return;
            }

            $this->aplicarFiltroPorArea($q, $areaUsuario);
        };

        $query = SolicitudContacto::query();
        if ($tieneColProfesional) {
            $query->with('profesionalAsignado');
        }

        // Filtrado base según la bandeja activa
        if ($bandejaActiva === 'personal') {
            if ($tieneColProfesional) {
                $query->where('profesional_asignado_id', $usuarioAutenticado->id);
            } else {
                $query->whereRaw('1 = 0');
            }
        } else {
            // En Bandeja General solo se muestran consultas generales (sin profesional específico asignado),
            // evitando que las consultas directas a un profesional sean visibles para otros miembros del área.
            if ($tieneColProfesional) {
                $query->whereNull('profesional_asignado_id');
            }

            if (! $esAdmin) {
                // En bandeja general, los usuarios no administradores solo ven consultas de su área asignada actual
                $aplicarRestriccionArea($query);
            }
        }

        // 1. Buscador por texto libre (nombre, apellido, CUIT, servicio, correo, motivo)
        if ($request->filled('search')) {
            $term = trim($request->search);
            $query->where(function ($q) use ($term) {
                $q->where('nombre', 'ilike', "%{$term}%")
                    ->orWhere('apellido', 'ilike', "%{$term}%")
                    ->orWhere('cuit_cuil', 'ilike', "%{$term}%")
                    ->orWhere('servicio_interes', 'ilike', "%{$term}%")
                    ->orWhere('correo', 'ilike', "%{$term}%")
                    ->orWhere('motivo_consulta', 'ilike', "%{$term}%");
            });
        }

        // 2. Filtro desplegable por Estado Actual
        if ($request->filled('estado') && $request->estado !== 'todos') {
            $query->where('estado', $request->estado);
        }

        // 3. Filtro por Área Técnica (aplica en bandeja general)
        $filtroArea = $request->input('area', 'todas');
        if ($bandejaActiva === 'personal') {
            $filtroArea = 'todas';
        } elseif (! $esAdmin) {
            // Un profesional no puede consultar otra área; si no tiene área asignada, queda vacío
            $filtroArea = $areaUsuario ? $areaUsuario->nombre : '';
        } elseif ($request->filled('area') && $request->area !== 'todas') {
            $areaFiltroModel = Area::whereRaw('LOWER(TRIM(nombre)) = ?', [mb_strtolower(trim($request->area))])->first();
            $this->aplicarFiltroPorArea($query, $areaFiltroModel, $request->area);
        }

        // 4. Filtro por Prioridad
        if ($request->filled('prioridad') && $request->prioridad !== 'todas') {
            if (Schema::hasColumn('solicitudes_contacto', 'prioridad')) {
                $query->where('prioridad', strtoupper($request->prioridad));
            }
        }

        // 5. Filtro por Rango de Fechas (Desde y Hasta)
        if ($request->filled('fecha_desde')) {
            $query->whereDate('fecha_solicitud', '>=', $request->fecha_desde);
        }
        if ($request->filled('fecha_hasta')) {
            $query->whereDate('fecha_solicitud', '<=', $request->fecha_hasta);
        }

        $solicitudes = $query->orderBy('fecha_solicitud', 'desc')->orderBy('id', 'desc')->get();

        // Cálculo de métricas operativas contextuales a la bandeja activa
        $baseMetricasQuery = SolicitudContacto::query();
        if ($bandejaActiva === 'personal') {
            if ($tieneColProfesional) {
                $baseMetricasQuery->where('profesional_asignado_id', $usuarioAutenticado->id);
            } else {
                $baseMetricasQuery->whereRaw('1 = 0');
            }
        } else {
            if ($tieneColProfesional) {
                $baseMetricasQuery->whereNull('profesional_asignado_id');
            }

            if (! $esAdmin) {
                $aplicarRestriccionArea($baseMetricasQuery);
            }
        }

        $totalSolicitudes = (clone $baseMetricasQuery)->count();
        $totalNuevas = (clone $baseMetricasQuery)->where('estado', 'nuevas')->count();
        $totalEnRevision = (clone $baseMetricasQuery)->where('estado', 'en_revision')->count();
        $totalRespondidas = (clone $baseMetricasQuery)->where('estado', 'respondidas')->count();
        $totalConvertidas = (clone $baseMetricasQuery)->where('estado', 'convertidas')->count();

        $metricas = [
            'consultasTotales' => $totalSolicitudes,
            'nuevas' => $totalNuevas,
            'enRevision' => $totalEnRevision,
            'respondidas' => $totalRespondidas,
            'convertidas' => $totalConvertidas,
        ];

        // Contadores de consultas pendientes ('nuevas') para los badges de cada bandeja
        $pendientesGeneral = 0;
        if ($puedeVerGeneral) {
            $qPendGeneral = SolicitudContacto::where('estado', 'nuevas');
            if ($tieneColProfesional) {
                $qPendGeneral->whereNull('profesional_asignado_id');
            }
            if (! $esAdmin) {
                $aplicarRestriccionArea($qPendGeneral);
            }
            $pendientesGeneral = $qPendGeneral->count();
        }

        $pendientesPersonal = 0;
        if ($puedeVerPersonal && $tieneColProfesional) {
            $pendientesPersonal = SolicitudContacto::where('profesional_asignado_id', $usuarioAutenticado->id)
                ->where('estado', 'nuevas')
                ->count();
        }

        // Profesionales activos del staff para derivación con sus respectivas áreas
        $profesionalesQuery = User::with('area')
            ->where('estado', true)
            ->select('id', 'name', 'apellido', 'email', 'matricula', 'area_id')
            ->orderBy('name');

        if (! $esAdmin && ! $puedeDerivar) {
            if ($areaUsuario) {
                $profesionalesQuery->where('area_id', $areaUsuario->id);
            } else {
                $profesionalesQuery->whereRaw('1 = 0');
            }
        }

        $profesionales = $profesionalesQuery
            ->get()
            ->map(function ($u) {
                return [
                    'id' => $u->id,
                    'nombre' => trim($u->name . ' ' . ($u->apellido ?? '')),
                    'email' => $u->email,
                    'matricula' => $u->matricula ?: 'S/M',
                    'area_id' => $u->area_id,
                    'area_nombre' => $u->area?->nombre ?: 'Sin Área Asignada',
                ];
            });

        // Áreas técnicas activas y conteo exacto de consultas (solo relevantes en bandeja general)
        try {
            $areasDB = Area::where('estado', true)
                ->withCount(['usuarios as profesionales_count' => function ($q) {
                    $q->where('estado', true);
                }])
                ->orderBy('nombre')
                ->get();
            $areasDisponibles = $areasDB->pluck('nombre')->filter()->values()->all();
        } catch (\Throwable $e) {
            $areasDB = collect([]);
            $areasDisponibles = [];
        }

        if (empty($areasDisponibles)) {
            $areasDisponibles = [
                'Contable y Tributaria',
                'Jurídica y Legal',
                'Gestoría y Habilitaciones',
                'Auditoría Técnica',
                'Consultoría Corporativa',
            ];
        }

        // Conteo por área para las pestañas/separadores de la bandeja general (solo consultas generales sin profesional asignado)
        $conteosPorArea = [];
        $areasInfo = [];
        if ($esAdmin && $puedeVerGeneral) {
            if ($areasDB->isNotEmpty()) {
                foreach ($areasDB as $areaItem) {
                    $qArea = SolicitudContacto::query();
                    if ($tieneColProfesional) {
                        $qArea->whereNull('profesional_asignado_id');
                    }
                    $this->aplicarFiltroPorArea($qArea, $areaItem);
                    $totalArea = $qArea->count();
                    $conteosPorArea[$areaItem->nombre] = $totalArea;
                    $areasInfo[] = [
                        'id' => $areaItem->id,
                        'nombre' => $areaItem->nombre,
                        'profesionales_count' => (int) ($areaItem->profesionales_count ?? 0),
                        'consultas_count' => $totalArea,
                    ];
                }
            } else {
                foreach ($areasDisponibles as $nombreArea) {
                    $qArea = SolicitudContacto::query();
                    if ($tieneColProfesional) {
                        $qArea->whereNull('profesional_asignado_id');
                    }
                    $this->aplicarFiltroPorArea($qArea, null, $nombreArea);
                    $totalArea = $qArea->count();
                    $conteosPorArea[$nombreArea] = $totalArea;
                    $areasInfo[] = [
                        'id' => null,
                        'nombre' => $nombreArea,
                        'profesionales_count' => 0,
                        'consultas_count' => $totalArea,
                    ];
                }
            }
        } else {
            // Si es profesional y no admin, las áreas disponibles se acotan exclusivamente a su área actual
            $areasDisponibles = $areaUsuario ? [$areaUsuario->nombre] : [];
            if ($areaUsuario) {
                $conteosPorArea[$areaUsuario->nombre] = $totalSolicitudes;
            }
        }

        // Catálogo de áreas activas para derivar hacia la Bandeja General de un área
        $areasDerivacion = $areasDB->map(function ($areaItem) {
            return [
                'id' => $areaItem->id,
                'nombre' => $areaItem->nombre,
                'profesionales_count' => (int) ($areaItem->profesionales_count ?? 0),
            ];
        })->values()->all();

        $datosTransformados = $solicitudes->map(fn($s) => $s->toTablaArray())->values()->all();

        return Inertia::render('Dashboard/BandejaEntrada/Index', [
            'solicitudes' => $datosTransformados,
            'solicitudesProp' => $datosTransformados, // compatibilidad
            'metricas' => $metricas,
            'metricasProp' => $metricas, // compatibilidad
            'bandejaActiva' => $bandejaActiva,
            'puedeVerGeneral' => $puedeVerGeneral,
            'puedeVerPersonal' => $puedeVerPersonal,
            'permisos' => [
                'puedeVerGeneral' => $puedeVerGeneral,
                'puedeVerPersonal' => $puedeVerPersonal,
                'editar' => $puedeEditarActiva,
                'deshabilitar' => $puedeDeshabilitarActiva,
                'derivar' => $puedeDerivar,
                'convertir' => $puedeConvertir,
                'editarGeneral' => $puedeEditarGeneral,
                'editarPersonal' => $puedeEditarPersonal,
                'deshabilitarGeneral' => $puedeDeshabilitarGeneral,
                'deshabilitarPersonal' => $puedeDeshabilitarPersonal,
            ],
            'contadoresBandejas' => [
                'general' => $pendientesGeneral,
                'personal' => $pendientesPersonal,
            ],
            'profesionales' => $profesionales,
            'areasDerivacion' => $areasDerivacion,
            'areasDisponibles' => $areasDisponibles,
            'areasInfo' => $areasInfo,
            'conteosPorArea' => $conteosPorArea,
            'esAdmin' => $esAdmin,
            'areaAsignada' => $areaUsuario ? [
                'id' => $areaUsuario->id,
                'nombre' => $areaUsuario->nombre,
            ] : null,
            'filtros' => [
                'bandeja' => $bandejaActiva,
                'search' => $request->input('search', ''),
                'estado' => $request->input('estado', 'todos'),
                'area' => $filtroArea,
                'prioridad' => $request->input('prioridad', 'todas'),
                'fecha_desde' => $request->input('fecha_desde', ''),
                'fecha_hasta' => $request->input('fecha_hasta', ''),
            ],
        ]);
    }

    /**
     * Registra una nueva solicitud desde el panel interno
     */
    public function crear(Request $request)
    {
        $this->asegurarColumnasTabla();

        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'apellido' => 'nullable|string|max:100',
            'cuit_cuil' => 'nullable|string|max:20',
            'telefono' => 'required|string|max:50',
            'correo' => 'required|email|max:150',
            'servicio_interes' => 'nullable|string|max:150',
            'area' => 'nullable|string|max:100',
            'sede' => 'nullable|string|max:100',
            'motivo_consulta' => 'required|string|max:1000',
            'prioridad' => 'nullable|string|in:ALTA,MEDIA,BAJA,alta,media,baja',
            'estado' => 'nullable|string|in:nuevas,en_revision,respondidas,convertidas',
        ]);

        $cuitIngresado = trim((string) ($validated['cuit_cuil'] ?? ''));
        $estadoNuevo = $validated['estado'] ?? 'nuevas';

        if (in_array($estadoNuevo, ['nuevas', 'en_revision'], true) && $this->existeSolicitudActivaConCuit($cuitIngresado)) {
            throw ValidationException::withMessages([
                'cuit_cuil' => 'Ya existe una solicitud activa (nueva o en revisión) registrada con este CUIT/CUIL.',
            ]);
        }

        $usuario = $request->user();
        $areaNombre = $validated['area'] ?? ($usuario?->area?->nombre ?? 'Contable y Tributaria');
        $areaModel = Area::whereRaw('LOWER(TRIM(nombre)) = ?', [mb_strtolower(trim($areaNombre))])->first();
        $areaId = $areaModel?->id ?? $usuario?->area_id;

        $solicitudData = [
            'nombre' => $validated['nombre'],
            'apellido' => $validated['apellido'] ?? '',
            'cuit_cuil' => $cuitIngresado !== '' ? $cuitIngresado : 'S/D',
            'telefono' => $validated['telefono'],
            'correo' => $validated['correo'],
            'servicio_interes' => $validated['servicio_interes'] ?? 'Asesoría General',
            'area' => $areaModel ? $areaModel->nombre : $areaNombre,
            'sede' => $validated['sede'] ?? 'Sede Central (Posadas)',
            'motivo_consulta' => $validated['motivo_consulta'],
            'prioridad' => strtoupper($validated['prioridad'] ?? 'MEDIA'),
            'estado' => $validated['estado'] ?? 'nuevas',
            'fecha_solicitud' => now(),
        ];

        if (Schema::hasTable('solicitudes_contacto') && Schema::hasColumn('solicitudes_contacto', 'area_id')) {
            $solicitudData['area_id'] = $areaId;
        }

        $solicitud = SolicitudContacto::create($solicitudData);

        return redirect()->back()->with('success', "Solicitud {$solicitud->codigo} registrada exitosamente.");
    }

    /**
     * Valida autorización y propiedad Anti-IDOR sobre la solicitud.
     * - Si el usuario NO tiene permiso general (admision.solicitudes), únicamente puede operar
     *   sobre solicitudes cuyo profesional_asignado_id coincida estrictamente con $user->id.
     * - Si tiene permiso general, valida perfil administrador, propiedad directa o pertenencia al área.
     */
    private function verificarAccesoSolicitud(?User $user, SolicitudContacto $solicitud, string $accion = 'editar'): void
    {
        if (! $user || ! $user->estado) {
            abort(403, 'Acceso denegado: Usuario no autenticado o inactivo.');
        }

        if ($accion === 'convertir') {
            if (! $user->tienePermiso('admision.transformar.convertir')) {
                abort(403, 'Acceso denegado: No posee permisos para convertir solicitudes en clientes.');
            }
            $tienePermisoGeneral = $user->tienePermiso('admision.solicitudes.ver');
            $tienePermisoPersonal = $user->tienePermiso('admision.bandeja_profesional.ver');
        } elseif ($accion === 'derivar') {
            if (! $user->tienePermiso('admision.derivar.derivar')) {
                abort(403, 'Acceso denegado: No posee permisos para derivar solicitudes a otros profesionales.');
            }
            $tienePermisoGeneral = $user->tienePermiso('admision.solicitudes.ver');
            $tienePermisoPersonal = $user->tienePermiso('admision.bandeja_profesional.ver');
        } elseif ($accion === 'deshabilitar') {
            $tienePermisoGeneral = $user->tienePermiso('admision.solicitudes.deshabilitar');
            $tienePermisoPersonal = $user->tienePermiso('admision.bandeja_profesional.deshabilitar');
        } else {
            $tienePermisoGeneral = $user->tienePermiso('admision.solicitudes.editar');
            $tienePermisoPersonal = $user->tienePermiso('admision.bandeja_profesional.editar');
        }

        if (! $tienePermisoGeneral && ! $tienePermisoPersonal) {
            abort(403, 'Acceso denegado: No posee permisos suficientes para ejecutar esta acción.');
        }

        $esPropia = $solicitud->profesional_asignado_id !== null
            && (int) $solicitud->profesional_asignado_id === (int) $user->id;

        // Validación estricta Anti-IDOR: sin permiso de Bandeja General, solo puede operar sus propias solicitudes
        if (! $tienePermisoGeneral) {
            if (! $esPropia) {
                abort(403, 'Acceso denegado: Solo puede gestionar solicitudes asignadas directamente a su perfil.');
            }
            return;
        }

        if ($this->esAdministrador($user) || $esPropia) {
            return;
        }

        // Si la solicitud fue dirigida/asignada a un profesional específico, ningún otro colega del área puede operarla
        if ($solicitud->profesional_asignado_id !== null) {
            abort(403, 'Acceso denegado: Esta consulta está asignada de forma exclusiva a otro profesional.');
        }

        // Si el profesional fue desasignado o no tiene un área asignada actualmente, no puede acceder a consultas generales
        if (! $user->area_id) {
            abort(403, 'Acceso denegado: No se encuentra asignado a ningún área técnica.');
        }

        $areaUsuario = Area::find($user->area_id);
        $esDeSuArea = false;

        if ($solicitud->area_id) {
            $esDeSuArea = ((int) $user->area_id === (int) $solicitud->area_id);
        } elseif ($areaUsuario && $solicitud->area) {
            $esDeSuArea = (mb_strtolower(trim($areaUsuario->nombre)) === mb_strtolower(trim($solicitud->area)));
        }

        if (! $esDeSuArea) {
            abort(403, 'Acceso denegado: Esta consulta pertenece a otra área técnica y solo puede ser gestionada por sus profesionales asignados.');
        }
    }

    /**
     * Actualiza el estado de la solicitud (por ejemplo, marcar como revisada)
     */
    public function cambiarEstado(Request $request, SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud($request->user(), $solicitud, 'editar');

        $validated = $request->validate([
            'estado' => 'required|string|in:nuevas,en_revision,respondidas,convertidas',
        ]);

        if ($validated['estado'] === 'convertidas' && ! $request->user()->tienePermiso('admision.transformar.convertir')) {
            abort(403, 'Acceso denegado: No posee permisos para convertir solicitudes en clientes.');
        }

        $estadoAnterior = $solicitud->estado;

        DB::transaction(function () use ($solicitud, $validated) {
            $solicitud->update(['estado' => $validated['estado']]);

            // Si se movió a convertidas, crear automáticamente el cliente
            if ($validated['estado'] === 'convertidas' && ! empty($solicitud->cuit_cuil) && $solicitud->cuit_cuil !== 'S/D') {
                Cliente::firstOrCreate(
                    ['cuit' => $solicitud->cuit_cuil],
                    [
                        'razon_social' => $solicitud->nombre_completo,
                        'regimen_fiscal' => 'Responsable Inscripto',
                        'estado' => 'Activo',
                        'profesional_asignado_id' => $solicitud->profesional_asignado_id,
                        'fecha_alta' => now(),
                    ]
                );
            }
        });

        // Enviar correo de aviso al solicitante cuando se marca la solicitud como "En Revisión"
        if ($validated['estado'] === 'en_revision' && $estadoAnterior !== 'en_revision' && ! empty($solicitud->correo)) {
            try {
                \Illuminate\Support\Facades\Mail::to($solicitud->correo)
                    ->send(new \App\Mail\SolicitudEnRevisionMail($solicitud, $request->user()));
            } catch (\Throwable $e) {
                \Illuminate\Support\Facades\Log::info('Aviso: No se pudo enviar el correo de solicitud en revisión: ' . $e->getMessage());
            }
        }

        $etiquetaEstado = match ($validated['estado']) {
            'nuevas' => 'Nueva',
            'en_revision' => 'En Revisión',
            'respondidas' => 'Respondida',
            'convertidas' => 'Convertida',
            default => $validated['estado']
        };

        return redirect()->back()->with('success', "Solicitud {$solicitud->codigo} actualizada al estado: {$etiquetaEstado}.");
    }

    /**
     * Redacta y envía un correo personalizado al solicitante desde la bandeja de entrada
     */
    public function enviarCorreo(Request $request, SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud($request->user(), $solicitud, 'editar');

        if (empty($solicitud->correo)) {
            return redirect()->back()->withErrors([
                'correo' => 'Esta solicitud no posee un correo electrónico registrado.',
            ]);
        }

        $validated = $request->validate([
            'asunto' => 'required|string|max:180',
            'mensaje' => 'required|string|max:4000',
        ], [
            'asunto.required' => 'Debe indicar el asunto del correo.',
            'asunto.max' => 'El asunto no puede superar los 180 caracteres.',
            'mensaje.required' => 'Debe escribir un mensaje antes de enviar el correo.',
            'mensaje.max' => 'El mensaje no puede superar los 4000 caracteres.',
        ]);

        $remitente = $request->user();
        $remitente?->loadMissing('area');

        try {
            \Illuminate\Support\Facades\Mail::to($solicitud->correo)->send(
                new \App\Mail\RespuestaSolicitudMail(
                    $solicitud,
                    trim($validated['asunto']),
                    trim($validated['mensaje']),
                    $remitente
                )
            );
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error("Error al enviar respuesta de solicitud {$solicitud->codigo}: " . $e->getMessage());

            return redirect()->back()->withErrors([
                'correo' => 'No se pudo enviar el correo en este momento. Verificá la configuración SMTP e intentá nuevamente.',
            ]);
        }

        // Actualizar el estado de la consulta a "respondidas" (sin degradar si ya fue convertida a cliente)
        if ($solicitud->estado !== 'convertidas') {
            $solicitud->update(['estado' => 'respondidas']);
        }

        return redirect()->back()->with('success', "Correo enviado correctamente a {$solicitud->nombre_completo} ({$solicitud->correo}).");
    }

    /**
     * Deriva la solicitud a la bandeja personal de un profesional o a la bandeja general de un área técnica
     */
    public function derivar(Request $request, SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud($request->user(), $solicitud, 'derivar');

        $tipoDestino = $request->input('tipo_destino', 'profesional');

        $validated = $request->validate([
            'tipo_destino' => 'nullable|string|in:profesional,area',
            'profesional_id' => $tipoDestino === 'profesional' ? 'required|exists:users,id' : 'nullable|exists:users,id',
            'area_id' => $tipoDestino === 'area' ? 'required|exists:areas,id' : 'nullable|exists:areas,id',
            'observacion' => 'nullable|string|max:500',
        ], [
            'profesional_id.required' => 'Debe seleccionar un profesional destinatario.',
            'area_id.required' => 'Debe seleccionar el área técnica de destino.',
        ]);

        if ($tipoDestino === 'area') {
            $areaDestino = Area::where('id', $validated['area_id'])->where('estado', true)->firstOrFail();

            DB::transaction(function () use ($solicitud, $areaDestino) {
                $solicitud->profesional_asignado_id = null;
                $solicitud->area = $areaDestino->nombre;

                if (Schema::hasTable('solicitudes_contacto') && Schema::hasColumn('solicitudes_contacto', 'area_id')) {
                    $solicitud->area_id = $areaDestino->id;
                }

                $solicitud->save();
            });

            return redirect()->back()->with('success', "Solicitud derivada con éxito a la Bandeja General del área {$areaDestino->nombre}.");
        }

        $profesional = User::with('area')->where('id', $validated['profesional_id'])->where('estado', true)->firstOrFail();

        DB::transaction(function () use ($solicitud, $profesional) {
            $solicitud->profesional_asignado_id = $profesional->id;

            if ($profesional->area) {
                $solicitud->area = $profesional->area->nombre;
                if (Schema::hasTable('solicitudes_contacto') && Schema::hasColumn('solicitudes_contacto', 'area_id')) {
                    $solicitud->area_id = $profesional->area->id;
                }
            }

            // Si la solicitud estaba en 'nuevas', pasa automáticamente a 'en_revision'
            if ($solicitud->estado === 'nuevas') {
                $solicitud->estado = 'en_revision';
            }

            $solicitud->save();
        });

        $nombreCompletoProf = trim($profesional->name . ' ' . ($profesional->apellido ?? ''));

        return redirect()->back()->with('success', "Solicitud derivada con éxito a la bandeja personal de {$nombreCompletoProf}.");
    }

    /**
     * Convierte la solicitud a Cliente formal sin reingresar datos (RF-5.5)
     */
    public function convertir(Request $request, SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud($request->user(), $solicitud, 'convertir');

        DB::transaction(function () use ($solicitud) {
            $solicitud->update(['estado' => 'convertidas']);

            $cuit = (! empty($solicitud->cuit_cuil) && $solicitud->cuit_cuil !== 'S/D')
                ? $solicitud->cuit_cuil
                : 'C-' . str_pad((string) $solicitud->id, 8, '0', STR_PAD_LEFT);

            Cliente::firstOrCreate(
                ['cuit' => $cuit],
                [
                    'razon_social' => $solicitud->nombre_completo,
                    'regimen_fiscal' => 'Responsable Inscripto',
                    'estado' => 'Activo',
                    'profesional_asignado_id' => $solicitud->profesional_asignado_id,
                    'fecha_alta' => now(),
                ]
            );
        });

        return redirect()->back()->with('success', "¡{$solicitud->nombre_completo} ha sido convertida a Cliente formal de SEJ Consultora!");
    }

    /**
     * Descarta / Elimina una solicitud
     */
    public function deshabilitar(Request $request, SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud($request->user(), $solicitud, 'deshabilitar');

        $codigo = $solicitud->codigo;
        $solicitud->delete();

        return redirect()->back()->with('success', "Solicitud {$codigo} eliminada correctamente.");
    }

    /**
     * Recepción pública de consultas desde el formulario de la landing page (/contacto)
     */
    public function crearPublica(Request $request)
    {
        $this->asegurarColumnasTabla();

        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'apellidos' => 'nullable|string|max:100',
            'cuit' => 'required_without:cuit_cuil|string|max:30',
            'cuit_cuil' => 'required_without:cuit|string|max:30',
            'email' => 'required|email|max:150',
            'telefono' => 'required|string|max:50',
            'area' => 'required_without_all:profesional_asignado_id,profesional_id|nullable|string|max:150',
            'servicio' => 'nullable|string|max:150',
            'mensaje' => 'required|string|max:1500',
            'profesional_asignado_id' => 'nullable|integer|exists:users,id',
            'profesional_id' => 'nullable|integer|exists:users,id',
            'acepta_privacidad' => ['accepted'],
        ], [
            'email.required' => 'El campo Correo Electrónico es obligatorio.',
            'email.email' => 'Debe ingresar un correo electrónico válido.',
            'telefono.required' => 'El campo Teléfono de Contacto es obligatorio.',
            'area.required_without_all' => 'Debe seleccionar el área de destino correspondiente a su consulta.',
            'cuit.required_without' => 'El campo CUIT o CUIL es obligatorio.',
            'cuit_cuil.required_without' => 'El campo CUIT o CUIL es obligatorio.',
            'profesional_asignado_id.exists' => 'El profesional seleccionado no es válido.',
            'profesional_id.exists' => 'El profesional seleccionado no es válido.',
            'acepta_privacidad.accepted' => 'Debe leer y aceptar la Política de Privacidad para enviar su consulta.',
        ]);

        // Capturar profesional destinatario si viene desde Servicios y Profesionales (null en contacto general)
        // Solo se permite vincular a un profesional activo, con área técnica activa asignada y perfil público habilitado.
        $profesionalIdInput = $validated['profesional_asignado_id'] ?? $validated['profesional_id'] ?? null;
        $profesionalDestino = null;
        if ($profesionalIdInput) {
            $profesionalQuery = User::with('area')
                ->where('id', $profesionalIdInput)
                ->where('estado', true)
                ->whereNotNull('area_id')
                ->whereHas('area', function ($q) {
                    $q->where('estado', true);
                });

            if (Schema::hasTable('perfil_profesional') && Schema::hasColumn('perfil_profesional', 'activo')) {
                $profesionalQuery->whereHas('perfilProfesional', function ($q) {
                    $q->where('activo', true);
                });
            }

            $profesionalDestino = $profesionalQuery->first();
        }

        $cuit = trim((string) (!empty($validated['cuit']) ? $validated['cuit'] : (!empty($validated['cuit_cuil']) ? $validated['cuit_cuil'] : 'S/D')));

        if ($this->existeSolicitudActivaConCuit($cuit)) {
            $campoError = $request->has('cuit') ? 'cuit' : 'cuit_cuil';

            throw ValidationException::withMessages([
                $campoError => 'Ya existe una solicitud de contacto pendiente o en revisión con este CUIT/CUIL. Aguarde nuestra respuesta antes de enviar una nueva consulta.',
            ]);
        }

        $areaTexto = trim((string) ($validated['area'] ?? ''));

        if ($profesionalDestino) {
            $areaModel = $profesionalDestino->area;
            $areaFinal = $areaModel?->nombre ?: ($areaTexto !== '' ? $areaTexto : 'Consulta Directa');
            $areaId = $areaModel?->id;
            $nombreProfesional = trim($profesionalDestino->name . ' ' . ($profesionalDestino->apellido ?? ''));
            $servicioFinal = $validated['servicio'] ?? "Consulta Directa: {$nombreProfesional}";
        } else {
            $areaModel = $areaTexto !== ''
                ? Area::whereRaw('LOWER(TRIM(nombre)) = ?', [mb_strtolower($areaTexto)])->first()
                : null;
            $areaFinal = $areaModel ? $areaModel->nombre : ($areaTexto !== '' ? $areaTexto : 'Área General');
            $areaId = $areaModel?->id;
            $servicioFinal = $validated['servicio'] ?? "Atención Área: {$areaFinal}";
        }

        $solicitudData = [
            'nombre' => $validated['nombre'],
            'apellido' => $validated['apellidos'] ?? '',
            'cuit_cuil' => $cuit,
            'correo' => $validated['email'],
            'telefono' => $validated['telefono'],
            'servicio_interes' => $servicioFinal,
            'area' => $areaFinal,
            'sede' => 'Sede Central (Posadas)',
            'motivo_consulta' => $validated['mensaje'],
            'prioridad' => 'MEDIA',
            'estado' => 'nuevas',
            'fecha_solicitud' => now(),
        ];

        if (Schema::hasTable('solicitudes_contacto') && Schema::hasColumn('solicitudes_contacto', 'area_id')) {
            $solicitudData['area_id'] = $areaId;
        }

        if (Schema::hasTable('solicitudes_contacto') && Schema::hasColumn('solicitudes_contacto', 'profesional_asignado_id')) {
            $solicitudData['profesional_asignado_id'] = $profesionalDestino?->id;
        }

        // La consulta queda registrada en el área seleccionada (y vinculada al profesional si fue elegido)
        $solicitud = SolicitudContacto::create($solicitudData);

        // Envío de notificación: si se eligió un profesional específico se le notifica directamente; si no, al área
        try {
            $destinatarios = [];

            if ($profesionalDestino && !empty($profesionalDestino->email)) {
                $destinatarios = [$profesionalDestino->email];
            } elseif ($areaModel) {
                $destinatarios = User::where('area_id', $areaModel->id)
                    ->where('estado', true)
                    ->pluck('email')
                    ->filter()
                    ->toArray();
            }

            if (!empty($destinatarios)) {
                \Illuminate\Support\Facades\Mail::to($destinatarios)->send(new \App\Mail\SolicitudContactoMail($solicitud));
            }
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::info('Aviso: No se pudo enviar el correo de notificación: ' . $e->getMessage());
        }

        $mensajeExito = $profesionalDestino
            ? '¡Gracias por contactarnos! Su solicitud fue enviada directamente al profesional seleccionado y será revisada a la brevedad.'
            : '¡Gracias por contactarnos! Su solicitud ha sido enviada al área seleccionada y nuestro equipo la revisará a la brevedad.';

        return redirect()->back()->with('success', $mensajeExito);
    }
}
