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
     * Muestra la Tabla Maestra de Gestión de la Bandeja de Solicitudes (RF-5.3)
     */
    public function ver(Request $request)
    {
        // Asegurar que la tabla tenga las columnas necesarias si aún no fueron creadas en la BD
        if (Schema::hasTable('solicitudes_contacto') && ! Schema::hasColumn('solicitudes_contacto', 'area')) {
            try {
                Schema::table('solicitudes_contacto', function ($table) {
                    if (! Schema::hasColumn('solicitudes_contacto', 'area')) {
                        $table->string('area', 100)->nullable();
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
            } catch (\Throwable $e) {
                // Silencioso ante contingencias de permisos DDL
            }
        }

        $query = SolicitudContacto::query();
        if (Schema::hasColumn('solicitudes_contacto', 'profesional_asignado_id')) {
            $query->with('profesionalAsignado');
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

        // 3. Filtro desplegable por Área Técnica
        if ($request->filled('area') && $request->area !== 'todas') {
            if (Schema::hasColumn('solicitudes_contacto', 'area')) {
                $query->where('area', $request->area);
            }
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

        // Cálculo de métricas operativas
        $totalSolicitudes = SolicitudContacto::count();
        $totalNuevas = SolicitudContacto::where('estado', 'nuevas')->count();
        $totalEnRevision = SolicitudContacto::where('estado', 'en_revision')->count();
        $totalConvertidas = SolicitudContacto::where('estado', 'convertidas')->count();

        $tasaConversion = $totalSolicitudes > 0
            ? round(($totalConvertidas / $totalSolicitudes) * 100) . '%'
            : '0%';

        $metricas = [
            'consultasTotales' => $totalSolicitudes,
            'nuevas' => $totalNuevas,
            'enRevision' => $totalEnRevision,
            'convertidas' => $totalConvertidas,
        ];

        // Profesionales activos del staff para derivación
        $profesionales = User::where('estado', true)
            ->select('id', 'name', 'apellido', 'email', 'matricula')
            ->orderBy('name')
            ->get()
            ->map(function ($u) {
                return [
                    'id' => $u->id,
                    'nombre' => trim($u->name . ' ' . ($u->apellido ?? '')),
                    'email' => $u->email,
                    'matricula' => $u->matricula ?: 'S/M',
                ];
            });

        // Áreas técnicas disponibles para el selector de filtros (desde el catálogo de Áreas)
        try {
            $areasDisponibles = Area::where('estado', true)->pluck('nombre')->filter()->values()->all();
        } catch (\Throwable $e) {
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

        $datosTransformados = $solicitudes->map(fn($s) => $s->toTablaArray())->values()->all();

        return Inertia::render('Dashboard/BandejaEntrada/Index', [
            'solicitudes' => $datosTransformados,
            'solicitudesProp' => $datosTransformados, // compatibilidad
            'metricas' => $metricas,
            'metricasProp' => $metricas, // compatibilidad
            'profesionales' => $profesionales,
            'areasDisponibles' => $areasDisponibles,
            'filtros' => [
                'search' => $request->input('search', ''),
                'estado' => $request->input('estado', 'todos'),
                'area' => $request->input('area', 'todas'),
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

        $solicitud = SolicitudContacto::create([
            'nombre' => $validated['nombre'],
            'apellido' => $validated['apellido'] ?? '',
            'cuit_cuil' => $validated['cuit_cuil'] ?? 'S/D',
            'telefono' => $validated['telefono'],
            'correo' => $validated['correo'],
            'servicio_interes' => $validated['servicio_interes'] ?? 'Asesoría General',
            'area' => $validated['area'] ?? 'Contable y Tributaria',
            'sede' => $validated['sede'] ?? 'Sede Central (Posadas)',
            'motivo_consulta' => $validated['motivo_consulta'],
            'prioridad' => strtoupper($validated['prioridad'] ?? 'MEDIA'),
            'estado' => $validated['estado'] ?? 'nuevas',
            'fecha_solicitud' => now(),
        ]);

        return redirect()->back()->with('success', "Solicitud {$solicitud->codigo} registrada exitosamente.");
    }

    /**
     * Actualiza el estado de la solicitud (por ejemplo, marcar como revisada)
     */
    public function cambiarEstado(Request $request, SolicitudContacto $solicitud)
    {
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
        $codigo = $solicitud->codigo;
        $solicitud->delete();

        return redirect()->back()->with('success', "Solicitud {$codigo} eliminada correctamente.");
    }

    /**
     * Recepción pública de consultas desde el formulario de la landing page (/contacto)
     */
    public function crearPublica(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'apellidos' => 'nullable|string|max:100',
            'cuit' => 'required_without:cuit_cuil|string|max:30',
            'cuit_cuil' => 'required_without:cuit|string|max:30',
            'email' => 'required|email|max:150',
            'telefono' => 'required|string|max:50',
            'area' => 'nullable|string|max:150',
            'servicio' => 'nullable|string|max:150',
            'mensaje' => 'required|string|max:1500',
        ], [
            'cuit.required_without' => 'El campo CUIT o CUIL es obligatorio.',
            'cuit_cuil.required_without' => 'El campo CUIT o CUIL es obligatorio.',
        ]);

        $cuit = !empty($validated['cuit']) ? $validated['cuit'] : (!empty($validated['cuit_cuil']) ? $validated['cuit_cuil'] : 'S/D');
        $area = $validated['area'] ?? null;

        // Si no se envió área directa pero sí servicio, inferir área por compatibilidad
        if (empty($area) && !empty($validated['servicio'])) {
            $servLower = strtolower($validated['servicio']);
            if (str_contains($servLower, 'legal') || str_contains($servLower, 'juríd')) {
                $area = 'Jurídica y Legal';
            } elseif (str_contains($servLower, 'habilit') || str_contains($servLower, 'gest')) {
                $area = 'Gestoría y Habilitaciones';
            } elseif (str_contains($servLower, 'auditor')) {
                $area = 'Auditoría Técnica';
            } else {
                $area = 'Contable y Tributaria';
            }
        }

        $areaFinal = $area ?: 'Contable y Tributaria';
        $servicioFinal = $validated['servicio'] ?? "Atención Área: {$areaFinal}";

        $solicitud = SolicitudContacto::create([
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
        ]);

        // Intento de envío del correo al área correspondiente (sin interrumpir la respuesta si falla el transporte de mail)
        try {
            $areaModel = Area::where('nombre', $areaFinal)->first();
            $destinatarios = [];

            if ($areaModel) {
                $destinatarios = User::where('area_id', $areaModel->id)
                    ->where('estado', true)
                    ->pluck('email')
                    ->filter()
                    ->toArray();
            }

            if (empty($destinatarios) && config('mail.from.address')) {
                $destinatarios = [config('mail.from.address')];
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
