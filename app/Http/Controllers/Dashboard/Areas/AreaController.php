<?php

namespace App\Http\Controllers\Dashboard\Areas;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Area;

class AreaController extends Controller
{
    /**
     * [ver] Consultar áreas técnicas.
     * Funcionalidad: areas.areas
     */
    public function ver()
    {
        // Obtenemos todas las áreas, contando profesionales
        $areas = Area::withCount(['usuarios as profesionales', 'usuarios as especialistas'])->get()->map(function ($area) {
            return [
                'id' => $area->id,
                'nombre' => $area->nombre,
                'descripcion' => $area->descripcion,
                'estado' => $area->estado ? 'ACTIVO' : 'INACTIVO',
                'profesionales' => $area->profesionales ?? $area->especialistas ?? 0,
                'especialistas' => $area->profesionales ?? $area->especialistas ?? 0,
                'servicios' => 0, // Placeholder hasta que existan los servicios
                'icono' => $area->icono ?? 'Briefcase' // Usa el de la BD o el por defecto
            ];
        });

        return Inertia::render('Dashboard/Areas/Index', [
            'areas' => $areas
        ]);
    }

    /**
     * [crear] Registrar nueva área técnica.
     * Funcionalidad: areas.areas
     */
    public function crear(Request $request)
    {
        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'estado' => 'boolean',
            'icono' => 'nullable|string'
        ]);

        Area::create($validated);

        return redirect()->back()->with('success', 'Área creada correctamente.');
    }

    /**
     * [editar] Modificar un área técnica existente.
     * Funcionalidad: areas.areas
     */
    public function editar(Request $request, $id)
    {
        $area = Area::findOrFail($id);

        $validated = $request->validate([
            'nombre' => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'estado' => 'boolean',
            'icono' => 'nullable|string'
        ]);

        $area->update($validated);

        return redirect()->back()->with('success', 'Área actualizada correctamente.');
    }

    /**
     * [deshabilitar] Deshabilitar un área técnica.
     * Funcionalidad: areas.areas
     */
    public function deshabilitar($id)
    {
        $area = Area::findOrFail($id);
        $area->update(['estado' => false]);

        return redirect()->back()->with('success', 'Área deshabilitada correctamente.');
    }

    /**
     * [activar] Activar un área técnica.
     * Funcionalidad: areas.areas
     */
    public function activar($id)
    {
        $area = Area::findOrFail($id);
        $area->update(['estado' => true]);

        return redirect()->back()->with('success', 'Área activada correctamente.');
    }

    /**
     * [asociar] Integrar catálogos (Vincular profesionales y servicios).
     * Funcionalidad: areas.integracion
     */
    public function asociar(Request $request, $id)
    {
        // Lógica para sincronizar los profesionales y servicios asociados al área

        return redirect()->back()->with('success', 'Catálogos integrados correctamente.');
    }
}
