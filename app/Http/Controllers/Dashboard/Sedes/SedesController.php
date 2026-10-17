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
        // Obtener sedes con conteo de especialistas (usuarios con estado true asociados a la sede)
        $sedes = Sede::withCount(['usuarios as especialistas' => function($query) {
            $query->where('estado', true);
        }])->orderBy('id', 'asc')->get();

        $metrics = [
            'totalSedes' => $sedes->count(),
            'especialistasActivos' => User::where('estado', true)->whereNotNull('sede_id')->count(),
            'jurisdicciones' => $sedes->unique('provincia')->count(),
            'sedesEnEspera' => $sedes->where('estado', false)->count()
        ];

        // Format para el front
        $sedesData = $sedes->map(function($sede) {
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
                'usuarios_count' => $sede->especialistas,
                'director' => 'Sin asignar',
                'imagen_url' => $sede->imagen_url
            ];
        });

        // Obtener todos los especialistas (usuarios activos) para el modal de vinculación
        $especialistas = User::where('estado', true)->get()->map(function($user) {
            return [
                'id' => $user->id,
                'name' => $user->name . ' ' . $user->apellido,
                'role' => 'Especialista', // Placeholder, se puede extender desde roles o areas
                'location' => 'N/A', 
                'avatar' => 'https://ui-avatars.com/api/?name='.urlencode($user->name).'&background=random',
                'status' => 'online',
                'sede_id' => $user->sede_id
            ];
        });

        return Inertia::render('Dashboard/Sedes/Index', [
            'sedes' => $sedesData,
            'metrics' => $metrics,
            'especialistas' => $especialistas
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
     * Descripción: Asociar especialistas a las sedes provinciales.
     */
    public function asociar(Request $request, $idSede)
    {
        $sede = Sede::findOrFail($idSede);
        
        $validated = $request->validate([
            'especialistas_ids' => 'present|array', // present permite array vacio para desvincular a todos
            'especialistas_ids.*' => 'exists:users,id'
        ]);

        DB::transaction(function () use ($sede, $validated) {
            // 1. Quitar de esta sede a los que ya estaban y no vienen en la nueva selección
            User::where('sede_id', $sede->id)->update(['sede_id' => null]);
            
            // 2. Asignar los nuevos especialistas a la sede
            if (!empty($validated['especialistas_ids'])) {
                User::whereIn('id', $validated['especialistas_ids'])->update(['sede_id' => $sede->id]);
            }
        });

        return redirect()->back()->with('success', 'Especialistas vinculados correctamente a la sede.');
    }
}
