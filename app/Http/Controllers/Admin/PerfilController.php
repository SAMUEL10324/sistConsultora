<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Perfil;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PerfilController extends Controller
{
    /**
     * Muestra la lista de perfiles y sus permisos (funcionalidades).
     */
    public function index()
    {
        $perfiles = Perfil::with('funcionalidades')->orderBy('id', 'desc')->get();

        return Inertia::render('Admin/Perfiles/Index', [
            'perfiles' => $perfiles
        ]);
    }

    /**
     * Crea un nuevo perfil y asocia permisos.
     */
    public function store(Request $request)
    {
        $request->validate([
            'nombre'             => 'required|string|max:255',
            'descripcion'        => 'nullable|string',
            'estado'             => 'boolean',
            'funcionalidad_id'   => 'nullable|array',
            'funcionalidad_id.*' => 'exists:funcionalidades,id'
        ]);

        $perfil = Perfil::create([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->estado ?? true,
        ]);

        if ($request->has('funcionalidad_id')) {
            $perfil->funcionalidades()->sync($request->funcionalidad_id);
        }

        return redirect()->back()->with('success', 'Perfil creado exitosamente.');
    }

    /**
     * Actualiza un perfil y sincroniza sus permisos.
     */
    public function update(Request $request, Perfil $perfil)
    {
        $request->validate([
            'nombre'             => 'required|string|max:255',
            'descripcion'        => 'nullable|string',
            'estado'             => 'boolean',
            'funcionalidad_id'   => 'nullable|array',
            'funcionalidad_id.*' => 'exists:funcionalidades,id'
        ]);

        $perfil->update([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->has('estado') ? $request->estado : $perfil->estado,
        ]);

        // Si se envían funcionalidades las sincroniza, sino vacía los permisos (array vacío)
        if ($request->has('funcionalidad_id')) {
            $perfil->funcionalidades()->sync($request->funcionalidad_id);
        } else {
            $perfil->funcionalidades()->sync([]);
        }

        return redirect()->back()->with('success', 'Perfil actualizado exitosamente.');
    }

    /**
     * Elimina el perfil verificando previamente que no tenga usuarios asignados.
     */
    public function destroy(Perfil $perfil)
    {
        if ($perfil->usuarios()->count() > 0) {
            abort(400, 'Operación denegada. El perfil no puede ser eliminado porque tiene usuarios asignados.');
        }

        // Separar las relaciones pivot por seguridad antes de borrar (opcional, pero buena práctica si la BD no tiene cascade on delete)
        $perfil->funcionalidades()->detach();
        $perfil->delete();

        return redirect()->back()->with('success', 'Perfil eliminado correctamente.');
    }
}
