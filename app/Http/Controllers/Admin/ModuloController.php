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
    public function index()
    {
        // Traemos todos los módulos y anidamos sus funcionalidades relacionadas.
        $modulos = Modulo::with('funcionalidades')->orderBy('id', 'asc')->get();

        return Inertia::render('Admin/Modulos/Index', [
            'modulos' => $modulos
        ]);
    }

    /**
     * Guarda un nuevo módulo en la base de datos.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nombre'      => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'estado'      => 'boolean'
        ]);

        Modulo::create([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->estado ?? true,
        ]);

        return redirect()->back()->with('success', 'Módulo creado exitosamente.');
    }

    /**
     * Actualiza la información de un módulo existente.
     */
    public function update(Request $request, Modulo $modulo)
    {
        $request->validate([
            'nombre'      => 'required|string|max:255',
            'descripcion' => 'nullable|string',
            'estado'      => 'boolean'
        ]);

        $modulo->update([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->has('estado') ? $request->estado : $modulo->estado,
        ]);

        return redirect()->back()->with('success', 'Módulo actualizado exitosamente.');
    }
}
