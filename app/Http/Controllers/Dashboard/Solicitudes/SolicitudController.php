<?php

namespace App\Http\Controllers\Dashboard\Solicitudes;

use App\Http\Controllers\Controller;
use App\Models\Cliente;
use App\Models\SolicitudContacto;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class SolicitudController extends Controller
{
    /**
     * Muestra el tablero Kanban y lista de la Bandeja de Solicitud (RF-5)
     */
    public function ver(Request $request)
    {
        $query = SolicitudContacto::query();

        // Búsqueda en tiempo real por texto (nombre, apellido, cuit, servicio, correo)
        if ($request->filled('search')) {
            $term = $request->search;
            $query->where(function ($q) use ($term) {
                $q->where('nombre', 'ilike', "%{$term}%")
                    ->orWhere('apellido', 'ilike', "%{$term}%")
                    ->orWhere('cuit_cuil', 'ilike', "%{$term}%")
                    ->orWhere('servicio_interes', 'ilike', "%{$term}%")
                    ->orWhere('correo', 'ilike', "%{$term}%");
            });
        }

        // Filtro por prioridad
        if ($request->filled('prioridad') && $request->prioridad !== 'todas') {
            $query->where('prioridad', strtoupper($request->prioridad));
        }

        // Filtro por servicio
        if ($request->filled('servicio') && $request->servicio !== 'Todos') {
            $query->where('servicio_interes', $request->servicio);
        }

        $solicitudes = $query->orderBy('id', 'desc')->get();

        // Cálculo de métricas operativas
        $totalSolicitudes = SolicitudContacto::count();
        $totalConvertidas = SolicitudContacto::where('estado', 'convertidas')->count();
        $tasaConversion = $totalSolicitudes > 0
            ? round(($totalConvertidas / $totalSolicitudes) * 100).'%'
            : '0%';

        $metricas = [
            'tiempoRespuesta' => '2.4 horas',
            'tasaConversion' => $tasaConversion,
            'consultasTotales' => $totalSolicitudes,
            'proximoHito' => 'Revisión Mensual',
        ];

        return Inertia::render('Dashboard/BandejaEntrada/Index', [
            'solicitudesProp' => $solicitudes->map(fn ($s) => $s->toKanbanArray())->values()->all(),
            'metricasProp' => $metricas,
            'filters' => $request->only(['search', 'prioridad', 'servicio']),
        ]);
    }

    /**
     * Registra una nueva solicitud desde el panel interno (+ Nueva Solicitud)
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
            'motivo_consulta' => $validated['motivo_consulta'],
            'prioridad' => strtoupper($validated['prioridad'] ?? 'MEDIA'),
            'estado' => $validated['estado'] ?? 'nuevas',
            'fecha_solicitud' => now(),
        ]);

        return redirect()->back()->with('success', "Solicitud {$solicitud->codigo} registrada exitosamente.");
    }

    /**
     * Actualiza el estado (Kanban drag & drop o botón rápido)
     */
    public function cambiarEstado(Request $request, SolicitudContacto $solicitud)
    {
        $validated = $request->validate([
            'estado' => 'required|string|in:nuevas,en_revision,convertidas',
        ]);

        DB::transaction(function () use ($solicitud, $validated) {
            $solicitud->update(['estado' => $validated['estado']]);

            // Si se movió directamente a convertidas, crear/asegurar el cliente en clientes
            if ($validated['estado'] === 'convertidas' && ! empty($solicitud->cuit_cuil) && $solicitud->cuit_cuil !== 'S/D') {
                Cliente::firstOrCreate(
                    ['cuit' => $solicitud->cuit_cuil],
                    [
                        'razon_social' => $solicitud->nombre_completo,
                        'regimen_fiscal' => 'Responsable Inscripto',
                        'estado' => 'Activo',
                        'fecha_alta' => now(),
                    ]
                );
            }
        });

        return redirect()->back()->with('success', "Solicitud {$solicitud->codigo} movida a {$validated['estado']}.");
    }

    /**
     * Convierte la solicitud a Cliente formal (RF-14 / Admisión)
     */
    public function convertir(Request $request, SolicitudContacto $solicitud)
    {
        DB::transaction(function () use ($solicitud) {
            $solicitud->update(['estado' => 'convertidas']);

            $cuit = (! empty($solicitud->cuit_cuil) && $solicitud->cuit_cuil !== 'S/D')
                ? $solicitud->cuit_cuil
                : 'C-'.str_pad((string) $solicitud->id, 8, '0', STR_PAD_LEFT);

            Cliente::firstOrCreate(
                ['cuit' => $cuit],
                [
                    'razon_social' => $solicitud->nombre_completo,
                    'regimen_fiscal' => 'Responsable Inscripto',
                    'estado' => 'Activo',
                    'fecha_alta' => now(),
                ]
            );
        });

        return redirect()->back()->with('success', "¡{$solicitud->nombre_completo} convertida a Cliente de SEJ Consultora!");
    }

    /**
     * Descarta / Elimina una solicitud del tablero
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
            'cuit' => 'nullable|string|max:20',
            'email' => 'required|email|max:150',
            'telefono' => 'required|string|max:50',
            'servicio' => 'nullable|string|max:150',
            'mensaje' => 'required|string|max:1500',
        ]);

        $solicitud = SolicitudContacto::create([
            'nombre' => $validated['nombre'],
            'apellido' => $validated['apellidos'] ?? '',
            'cuit_cuil' => $validated['cuit'] ?? 'S/D',
            'correo' => $validated['email'],
            'telefono' => $validated['telefono'],
            'servicio_interes' => $validated['servicio'] ?? 'Consulta Web General',
            'motivo_consulta' => $validated['mensaje'],
            'prioridad' => 'MEDIA',
            'estado' => 'nuevas',
            'fecha_solicitud' => now(),
        ]);

        return redirect()->back()->with('success', '¡Gracias por contactarnos! Su solicitud ha sido recibida y nuestro equipo la revisará a la brevedad.');
    }
}
