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
    public function ver()
    {
        $perfiles = Perfil::withCount('usuarios')->with(['perfilPermisos' => function($q) {
            $q->where('habilitado', true);
        }])->orderBy('id', 'desc')->get();
        
        $modulos = \App\Models\Modulo::with(['funcionalidades.permisos'])->orderBy('id', 'asc')->get();
        $usuarios = \App\Models\User::with('perfiles')->orderBy('id', 'desc')->get();
        $todasFuncionalidades = \App\Models\Funcionalidad::all()->unique('nombre')->values();

        return Inertia::render('Dashboard/Perfiles/Index', [
            'perfiles' => $perfiles,
            'modulos' => $modulos,
            'usuarios' => $usuarios,
            'funcionalidades_disponibles' => $todasFuncionalidades
        ]);
    }

    /**
     * Crea un nuevo perfil y asocia permisos.
     */
    public function crear(Request $request)
    {
        $request->validate([
            'nombre'             => 'required|string|max:255',
            'descripcion'        => 'nullable|string',
            'estado'             => 'boolean'
        ]);

        $perfil = Perfil::create([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->estado ?? true,
        ]);

        if ($request->has('permisos') && is_array($request->permisos)) {
            foreach ($request->permisos as $p) {
                // p contains: id_modulo, id_funcionalidad, id_permiso
                \App\Models\PerfilPermiso::create([
                    'id_perfil' => $perfil->id,
                    'id_modulo' => $p['id_modulo'],
                    'id_funcionalidad' => $p['id_funcionalidad'],
                    'id_permiso' => $p['id_permiso'],
                    'habilitado' => true
                ]);
            }
        }

        return redirect()->back()->with('success', 'Perfil creado exitosamente.');
    }

    /**
     * Actualiza un perfil y sincroniza sus permisos.
     */
    public function editar(Request $request, Perfil $perfil)
    {
        $request->validate([
            'nombre'             => 'required|string|max:255',
            'descripcion'        => 'nullable|string',
            'estado'             => 'boolean'
        ]);

        $perfil->update([
            'nombre'      => $request->nombre,
            'descripcion' => $request->descripcion,
            'estado'      => $request->has('estado') ? $request->estado : $perfil->estado,
        ]);

        // Deshabilitar todos los permisos actuales SIEMPRE
        \App\Models\PerfilPermiso::where('id_perfil', $perfil->id)->update(['habilitado' => false]);

        if ($request->has('permisos') && is_array($request->permisos)) {
            foreach ($request->permisos as $p) {
                \App\Models\PerfilPermiso::updateOrCreate(
                    [
                        'id_perfil' => $perfil->id,
                        'id_modulo' => $p['id_modulo'],
                        'id_funcionalidad' => $p['id_funcionalidad'],
                        'id_permiso' => $p['id_permiso']
                    ],
                    ['habilitado' => true]
                );
            }
        }

        return redirect()->back()->with('success', 'Perfil actualizado exitosamente.');
    }

    /**
     * Elimina el perfil verificando previamente que no tenga usuarios asignados.
     */
    public function deshabilitar(Perfil $perfil)
    {
        if ($perfil->usuarios()->count() > 0) {
            abort(400, 'Operación denegada. El perfil no puede ser deshabilitado porque tiene usuarios asignados.');
        }

        $perfil->update(['estado' => false]);

        return redirect()->back()->with('success', 'Perfil deshabilitado correctamente.');
    }

    /**
     * Reactiva el perfil.
     */
    public function reactivar(Perfil $perfil)
    {
        $perfil->update(['estado' => true]);

        return redirect()->back()->with('success', 'Perfil reactivado correctamente.');
    }

    /**
     * Retorna la matriz de permisos y el estado actual para un perfil.
     */
    public function obtenerPermisos(Perfil $perfil)
    {
        $funcionalidades = \App\Models\Funcionalidad::with('permisos')->where('estado', 'activo')->get();
        $perfilPermisos = \App\Models\PerfilPermiso::where('id_perfil', $perfil->id)
                                                   ->where('habilitado', true)
                                                   ->get();

        return response()->json([
            'funcionalidades' => $funcionalidades,
            'perfil_permisos' => $perfilPermisos
        ]);
    }

    /**
     * Guarda la matriz de permisos para un perfil.
     */
    public function guardarPermisos(Request $request, Perfil $perfil)
    {
        $request->validate([
            'permisos' => 'array',
            'permisos.*.id_funcionalidad' => 'required|integer',
            'permisos.*.id_permiso' => 'required|integer',
        ]);

        // Deshabilitar todos primero
        \App\Models\PerfilPermiso::where('id_perfil', $perfil->id)->update(['habilitado' => false]);

        if ($request->has('permisos')) {
            foreach ($request->permisos as $p) {
                \App\Models\PerfilPermiso::updateOrCreate(
                    [
                        'id_perfil' => $perfil->id,
                        'id_funcionalidad' => $p['id_funcionalidad'],
                        'id_permiso' => $p['id_permiso']
                    ],
                    ['habilitado' => true]
                );
            }
        }

        return redirect()->back()->with('success', 'Permisos actualizados correctamente.');
    }
}
