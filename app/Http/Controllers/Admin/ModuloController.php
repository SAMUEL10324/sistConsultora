<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Modulo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ModuloController extends Controller
{
    /**
     * Retorna la lista de secciones/módulos con sus funcionalidades asociadas.
     */
    public function ver()
    {
        // Traemos todos los módulos y anidamos sus funcionalidades relacionadas.
        $modulos = Modulo::with('funcionalidades')->orderBy('id', 'asc')->get();
        // También pasamos todas las funcionalidades para el modal (agrupadas por nombre por si hay duplicados en DB)
        $todasFuncionalidades = \App\Models\Funcionalidad::all()->unique('nombre')->values();

        return Inertia::render('Dashboard/Modulos/Index', [
            'modulos' => $modulos,
            'funcionalidades_disponibles' => $todasFuncionalidades
        ]);
    }

    /**
     * Guarda un nuevo módulo en la base de datos.
     */
    public function crear(Request $request)
    {
        $request->validate([
            'nombre'               => 'required|string|max:255',
            'descripcion'          => 'nullable|string',
            'estado'               => 'boolean',
            'funcionalidades_id'   => 'nullable|array',
            'funcionalidades_id.*' => 'exists:funcionalidad,id_funcionalidad'
        ]);

        $modulo = Modulo::create([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->estado ?? true,
        ]);

        if ($request->has('funcionalidades_id')) {
            $modulo->funcionalidades()->sync($request->funcionalidades_id);
        }

        return redirect()->back()->with('success', 'Módulo creado exitosamente.');
    }

    /**
     * Actualiza la información de un módulo existente.
     */
    public function editar(Request $request, Modulo $modulo)
    {
        $request->validate([
            'nombre'               => 'required|string|max:255',
            'descripcion'          => 'nullable|string',
            'estado'               => 'boolean',
            'funcionalidades_id'   => 'nullable|array',
            'funcionalidades_id.*' => 'exists:funcionalidad,id_funcionalidad'
        ]);

        $modulo->update([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->has('estado') ? $request->estado : $modulo->estado,
        ]);

        if ($request->has('funcionalidades_id')) {
            $modulo->funcionalidades()->sync($request->funcionalidades_id);
        } else {
            $modulo->funcionalidades()->sync([]);
        }

        return redirect()->back()->with('success', 'Módulo actualizado exitosamente.');
    }

    /**
     * Elimina lógicamente o físicamente un módulo.
     */
    public function deshabilitar(Modulo $modulo)
    {
        // Limpiamos las asociaciones pivot antes de borrar
        $modulo->funcionalidades()->detach();
        $modulo->delete();

        return redirect()->back()->with('success', 'Módulo eliminado correctamente.');
    }
}
