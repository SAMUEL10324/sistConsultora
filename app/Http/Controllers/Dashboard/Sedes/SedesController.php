<?php

namespace App\Http\Controllers\Dashboard\Sedes;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Sede;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class SedesController extends Controller
{
    /**
     * Funcionalidad: sedes.sedes
     * Permiso: ver
     * Descripción: Consultar sedes operativas.
     */
    public function ver(Request $request)
    {
        // Obtener sedes con su director y conteo de profesionales activos asociados
        $sedes = Sede::with(['director:id,name,apellido,email,estado'])
            ->withCount([
                'usuarios as profesionales' => function ($query) {
                    $query->where('estado', true);
                },
                'usuarios as especialistas' => function ($query) {
                    $query->where('estado', true);
                },
            ])
            ->orderBy('id', 'asc')
            ->get();

        $metrics = [
            'totalSedes' => $sedes->count(),
            'profesionalesActivos' => User::where('estado', true)->whereNotNull('sede_id')->count(),
            'especialistasActivos' => User::where('estado', true)->whereNotNull('sede_id')->count(),
            'jurisdicciones' => $sedes->unique('provincia')->count(),
            'sedesEnEspera' => $sedes->where('estado', false)->count()
        ];

        // Format para el front
        $sedesData = $sedes->map(function ($sede) {
            $directorActivo = $sede->director && $sede->director->estado ? $sede->director : null;
            $directorNombre = $directorActivo
                ? (trim($directorActivo->name . ' ' . ($directorActivo->apellido ?? '')) ?: $directorActivo->email)
                : null;

            return [
                'id' => $sede->id,
                'nombre' => $sede->nombre,
                'direccion' => $sede->direccion,
                'provincia' => $sede->provincia,
                'pais' => $sede->pais ?? 'Argentina',
                'latitud' => $sede->latitud ?? null,
                'longitud' => $sede->longitud ?? null,
                'telefono_contacto' => $sede->telefono_contacto,
                'email' => $sede->email,
                'estado' => $sede->estado,
                'usuarios_count' => $sede->profesionales ?? $sede->especialistas,
                'director_id' => $directorActivo ? $directorActivo->id : null,
                'director' => $directorNombre,
                'imagen_url' => $sede->imagen_url
            ];
        });

        // Obtener todos los profesionales (usuarios activos) para el modal de vinculación y designación de director
        $profesionales = User::with(['perfiles', 'area', 'sede', 'perfilProfesional'])
            ->where('estado', true)
            ->orderBy('name')
            ->orderBy('apellido')
            ->get()
            ->map(function ($user) {
                $nombreCompleto = trim($user->name . ' ' . ($user->apellido ?? '')) ?: $user->email;
                $perfilNombre = $user->perfiles->where('estado', true)->pluck('nombre')->first()
                    ?? $user->perfiles->pluck('nombre')->first()
                    ?? 'Profesional';

                $fotoUrl = $user->perfilProfesional?->foto_url;
                if ($fotoUrl && !str_starts_with($fotoUrl, 'http://') && !str_starts_with($fotoUrl, 'https://') && !str_starts_with($fotoUrl, '/')) {
                    $fotoUrl = '/storage/' . $fotoUrl;
                }
                if (!$fotoUrl) {
                    $fotoUrl = $user->foto_perfil_url
                        ?: 'https://ui-avatars.com/api/?name=' . urlencode($nombreCompleto) . '&background=0A2342&color=ffffff';
                }

                return [
                    'id' => $user->id,
                    'name' => $nombreCompleto,
                    'nombre' => $nombreCompleto,
                    'email' => $user->email,
                    'matricula' => $user->matricula,
                    'role' => $perfilNombre,
                    'rol' => $perfilNombre,
                    'area_id' => $user->area_id,
                    'area_nombre' => $user->area?->nombre,
                    'sede_id' => $user->sede_id,
                    'sede_nombre' => $user->sede?->nombre,
                    'location' => $user->sede?->provincia ?: ($user->sede?->nombre ?: 'Sin sede asignada'),
                    'avatar' => $fotoUrl,
                    'status' => 'online',
                ];
            });

        return Inertia::render('Dashboard/Sedes/Index', [
            'sedes' => $sedesData,
            'metrics' => $metrics,
            'profesionales' => $profesionales,
            'especialistas' => $profesionales
        ]);
    }

    /**
     * Funcionalidad: sedes.sedes
     * Permiso: crear
     * Descripción: Registrar nuevas sedes operativas.
     */
    public function crear(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'direccion' => 'nullable|string|max:255',
            'provincia' => 'required|string|max:100',
            'pais' => 'nullable|string|max:100',
            'latitud' => 'nullable|numeric|between:-90,90',
            'longitud' => 'nullable|numeric|between:-180,180',
            'telefono_contacto' => 'nullable|string|max:50',
            'email' => 'nullable|email|max:150',
            'estado' => 'boolean',
            'imagen' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048'
        ]);

        if (!isset($validated['estado'])) {
            $validated['estado'] = true;
        }

        // Si subió imagen, la guardamos en public/sedes
        if ($request->hasFile('imagen')) {
            $path = $request->file('imagen')->store('sedes', 'public');
            $validated['imagen_url'] = '/storage/' . $path; 
        }

        Sede::create($validated);

        return redirect()->back()->with('success', 'Sede registrada correctamente.');
    }

    /**
     * Funcionalidad: sedes.sedes
     * Permiso: editar
     * Descripción: Modificar sedes operativas.
     */
    public function editar(Request $request, $id)
    {
        $sede = Sede::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:100',
            'direccion' => 'nullable|string|max:255',
            'provincia' => 'required|string|max:100',
            'pais' => 'nullable|string|max:100',
            'latitud' => 'nullable|numeric|between:-90,90',
            'longitud' => 'nullable|numeric|between:-180,180',
            'telefono_contacto' => 'nullable|string|max:50',
            'email' => 'nullable|email|max:150',
            'estado' => 'boolean',
            'imagen' => 'nullable|image|mimes:jpeg,png,jpg,webp|max:2048'
        ]);
        
        if (!isset($validated['estado'])) {
            $validated['estado'] = true;
        }

        if ($request->hasFile('imagen')) {
            $path = $request->file('imagen')->store('sedes', 'public');
            $validated['imagen_url'] = '/storage/' . $path; 
        }

        $sede->update($validated);

        return redirect()->back()->with('success', 'Sede actualizada correctamente.');
    }

    /**
     * Funcionalidad: sedes.sedes
     * Permiso: deshabilitar
     * Descripción: Deshabilitar sedes operativas.
     */
    public function deshabilitar(Request $request, $id)
    {
        $sede = Sede::findOrFail($id);
        $sede->update(['estado' => false]);

        return redirect()->back()->with('success', 'Sede deshabilitada.');
    }

    /**
     * Funcionalidad: sedes.sedes
     * Permiso: activar
     * Descripción: Activar sedes operativas.
     */
    public function activar(Request $request, $id)
    {
        $sede = Sede::findOrFail($id);
        $sede->update(['estado' => true]);

        return redirect()->back()->with('success', 'Sede activada.');
    }

    /**
     * Funcionalidad: sedes.vincular
     * Permiso: asociar
     * Descripción: Asociar profesionales y designar al director de la sede provincial.
     */
    public function asociar(Request $request, $idSede)
    {
        $sede = Sede::findOrFail($idSede);

        $validated = $request->validate([
            'profesionales_ids' => 'sometimes|array',
            'profesionales_ids.*' => 'integer|exists:users,id',
            'especialistas_ids' => 'sometimes|array',
            'especialistas_ids.*' => 'integer|exists:users,id',
            'director_id' => 'nullable|integer|exists:users,id',
        ]);

        $ids = collect($validated['profesionales_ids'] ?? $validated['especialistas_ids'] ?? [])
            ->map(fn ($id) => (int) $id)
            ->unique()
            ->values()
            ->all();

        $directorId = isset($validated['director_id']) && $validated['director_id'] !== null
            ? (int) $validated['director_id']
            : null;

        // Si se designó un director, asegurar que también quede vinculado a esta sede
        if ($directorId !== null && !in_array($directorId, $ids, true)) {
            $ids[] = $directorId;
        }

        DB::transaction(function () use ($sede, $ids, $directorId) {
            // 1. Quitar de esta sede a los usuarios previamente vinculados
            User::where('sede_id', $sede->id)->update(['sede_id' => null]);

            // 2. Asignar los nuevos profesionales a esta sede
            if (!empty($ids)) {
                User::whereIn('id', $ids)->update(['sede_id' => $sede->id]);

                // Si alguno de estos profesionales era director de otra sede, limpiar esa asignación previa
                Sede::where('id', '!=', $sede->id)
                    ->whereIn('director_id', $ids)
                    ->update(['director_id' => null]);
            }

            // 3. Actualizar el director de la sede actual
            $sede->update(['director_id' => $directorId]);
        });

        return redirect()->back()->with('success', 'Jurisdicción y director de la sede actualizados correctamente.');
    }
}
