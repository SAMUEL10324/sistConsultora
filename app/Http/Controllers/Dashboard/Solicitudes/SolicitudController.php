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
     */
    public function ver(Request $request)
    {
        $this->asegurarColumnasTabla();

        $usuarioAutenticado = $request->user();
        $esAdmin = $this->esAdministrador($usuarioAutenticado);

        // Obtener siempre el área actual asignada al usuario directamente desde la BD
        $areaUsuario = ($usuarioAutenticado && $usuarioAutenticado->area_id)
            ? Area::find($usuarioAutenticado->area_id)
            : null;

        // Callback para restringir expedientes estrictamente al área actual del profesional.
        // Si el profesional fue desasignado de su área (area_id = null), no ve ninguna consulta.
        $aplicarRestriccionArea = function ($q) use ($areaUsuario) {
            if (! $areaUsuario) {
                $q->whereRaw('1 = 0');
                return;
            }

            $this->aplicarFiltroPorArea($q, $areaUsuario);
        };

        $query = SolicitudContacto::query();
        if (Schema::hasColumn('solicitudes_contacto', 'profesional_asignado_id')) {
            $query->with('profesionalAsignado');
        }

        // Restricción estricta: los usuarios no administradores solo ven consultas de su área asignada actual
        if (! $esAdmin) {
            $aplicarRestriccionArea($query);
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

        // 3. Filtro por Área Técnica
        $filtroArea = $request->input('area', 'todas');
        if (! $esAdmin) {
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

        // Cálculo de métricas operativas contextuales al área del usuario
        $baseMetricasQuery = SolicitudContacto::query();
        if (! $esAdmin) {
            $aplicarRestriccionArea($baseMetricasQuery);
        }

        $totalSolicitudes = (clone $baseMetricasQuery)->count();
        $totalNuevas = (clone $baseMetricasQuery)->where('estado', 'nuevas')->count();
        $totalEnRevision = (clone $baseMetricasQuery)->where('estado', 'en_revision')->count();
        $totalConvertidas = (clone $baseMetricasQuery)->where('estado', 'convertidas')->count();

        $metricas = [
            'consultasTotales' => $totalSolicitudes,
            'nuevas' => $totalNuevas,
            'enRevision' => $totalEnRevision,
            'convertidas' => $totalConvertidas,
        ];

        // Profesionales activos del staff para derivación con sus respectivas áreas
        $profesionalesQuery = User::with('area')
            ->where('estado', true)
            ->select('id', 'name', 'apellido', 'email', 'matricula', 'area_id')
            ->orderBy('name');

        if (! $esAdmin) {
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

        // Áreas técnicas activas y conteo exacto de consultas (incluso en áreas sin profesionales asignados)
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

        // Conteo por área para las pestañas/separadores de la bandeja
        $conteosPorArea = [];
        $areasInfo = [];
        if ($esAdmin) {
            if ($areasDB->isNotEmpty()) {
                foreach ($areasDB as $areaItem) {
                    $qArea = SolicitudContacto::query();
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

        $datosTransformados = $solicitudes->map(fn($s) => $s->toTablaArray())->values()->all();

        return Inertia::render('Dashboard/BandejaEntrada/Index', [
            'solicitudes' => $datosTransformados,
            'solicitudesProp' => $datosTransformados, // compatibilidad
            'metricas' => $metricas,
            'metricasProp' => $metricas, // compatibilidad
            'profesionales' => $profesionales,
            'areasDisponibles' => $areasDisponibles,
            'areasInfo' => $areasInfo,
            'conteosPorArea' => $conteosPorArea,
            'esAdmin' => $esAdmin,
            'areaAsignada' => $areaUsuario ? [
                'id' => $areaUsuario->id,
                'nombre' => $areaUsuario->nombre,
            ] : null,
            'filtros' => [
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
            'estado' => 'nullable|string|in:nuevas,en_revision,convertidas',
        ]);

        $usuario = $request->user();
        $areaNombre = $validated['area'] ?? ($usuario?->area?->nombre ?? 'Contable y Tributaria');
        $areaModel = Area::whereRaw('LOWER(TRIM(nombre)) = ?', [mb_strtolower(trim($areaNombre))])->first();
        $areaId = $areaModel?->id ?? $usuario?->area_id;

        $solicitudData = [
            'nombre' => $validated['nombre'],
            'apellido' => $validated['apellido'] ?? '',
            'cuit_cuil' => $validated['cuit_cuil'] ?? 'S/D',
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
     * Valida que el usuario actual tenga autorización sobre la solicitud según su área técnica asignada.
     */
    private function verificarAccesoSolicitud(?User $user, SolicitudContacto $solicitud): void
    {
        if (! $user) {
            abort(403, 'Acceso denegado: Usuario no autenticado.');
        }

        if ($this->esAdministrador($user)) {
            return;
        }

        // Si el profesional fue desasignado o no tiene un área asignada actualmente, no puede acceder a ninguna consulta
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
        $this->verificarAccesoSolicitud($request->user(), $solicitud);

        $validated = $request->validate([
            'estado' => 'required|string|in:nuevas,en_revision,convertidas',
        ]);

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

        $etiquetaEstado = match ($validated['estado']) {
            'nuevas' => 'Nueva',
            'en_revision' => 'En Revisión',
            'convertidas' => 'Convertida',
            default => $validated['estado']
        };

        return redirect()->back()->with('success', "Solicitud {$solicitud->codigo} actualizada al estado: {$etiquetaEstado}.");
    }

    /**
     * Deriva la solicitud a un profesional del equipo
     */
    public function derivar(Request $request, SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud($request->user(), $solicitud);

        $validated = $request->validate([
            'profesional_id' => 'required|exists:users,id',
            'observacion' => 'nullable|string|max:500',
        ]);

        $profesional = User::findOrFail($validated['profesional_id']);

        DB::transaction(function () use ($solicitud, $profesional) {
            $solicitud->profesional_asignado_id = $profesional->id;

            // Si la solicitud estaba en 'nuevas', pasa automáticamente a 'en_revision'
            if ($solicitud->estado === 'nuevas') {
                $solicitud->estado = 'en_revision';
            }

            $solicitud->save();
        });

        $nombreCompletoProf = trim($profesional->name . ' ' . ($profesional->apellido ?? ''));

        return redirect()->back()->with('success', "Solicitud {$solicitud->codigo} derivada con éxito al profesional {$nombreCompletoProf}.");
    }

    /**
     * Convierte la solicitud a Cliente formal sin reingresar datos (RF-5.5)
     */
    public function convertir(Request $request, SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud($request->user(), $solicitud);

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
    public function deshabilitar(SolicitudContacto $solicitud)
    {
        $this->verificarAccesoSolicitud(auth()->user(), $solicitud);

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
            'area' => 'required|string|max:150',
            'servicio' => 'nullable|string|max:150',
            'mensaje' => 'required|string|max:1500',
        ], [
            'area.required' => 'Debe seleccionar el área de destino correspondiente a su consulta.',
            'cuit.required_without' => 'El campo CUIT o CUIL es obligatorio.',
            'cuit_cuil.required_without' => 'El campo CUIT o CUIL es obligatorio.',
        ]);

        $cuit = !empty($validated['cuit']) ? $validated['cuit'] : (!empty($validated['cuit_cuil']) ? $validated['cuit_cuil'] : 'S/D');
        $areaModel = Area::whereRaw('LOWER(TRIM(nombre)) = ?', [mb_strtolower(trim($validated['area']))])->first();
        $areaFinal = $areaModel ? $areaModel->nombre : trim($validated['area']);
        $areaId = $areaModel?->id;
        $servicioFinal = $validated['servicio'] ?? "Atención Área: {$areaFinal}";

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

        // La consulta queda registrada en el área seleccionada incluso si no hay profesionales asignados actualmente
        $solicitud = SolicitudContacto::create($solicitudData);

        // Intento de envío del correo de notificación ÚNICAMENTE a los profesionales activos del área seleccionada
        try {
            $destinatarios = [];

            if ($areaModel) {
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
            \Illuminate\Support\Facades\Log::info('Aviso: No se pudo enviar el correo de notificación al área: ' . $e->getMessage());
        }

        return redirect()->back()->with('success', '¡Gracias por contactarnos! Su solicitud ha sido enviada al área seleccionada y nuestro equipo la revisará a la brevedad.');
    }
}
