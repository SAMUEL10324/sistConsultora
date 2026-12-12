<?php

namespace App\Http\Controllers\Dashboard\Areas;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Area;
use App\Models\User;
use Illuminate\Support\Facades\DB;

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
                'icono' => $area->icono ?? 'Briefcase' // Usa el de la BD o el por defecto
            ];
        });

        // Obtenemos todos los profesionales para el modal de integración
        $profesionales = User::with(['perfiles', 'area'])
            ->orderBy('name')
            ->get()
            ->map(function ($user) {
                $perfilNombre = $user->perfiles->pluck('nombre')->first() ?? 'Profesional';
                $especialidad = $user->sobre_mi ?: ($user->servicios_ofrecidos ?: 'Consultoría Especializada');
                $nombreCompleto = trim($user->name . ' ' . ($user->apellido ?? ''));

                return [
                    'id' => $user->id,
                    'nombre' => $nombreCompleto ?: $user->email,
                    'name' => $nombreCompleto ?: $user->email,
                    'email' => $user->email,
                    'matricula' => $user->matricula,
                    'rol' => $perfilNombre,
                    'role' => $perfilNombre,
                    'especialidad' => $especialidad,
                    'avatar' => $user->foto_perfil_url ?: 'https://ui-avatars.com/api/?name=' . urlencode($nombreCompleto ?: 'U') . '&background=0A2342&color=ffffff',
                    'status' => ($user->estado === false || $user->estado === 'inactivo' || $user->estado === 0) ? 'offline' : 'online',
                    'estado' => $user->estado,
                    'area_id' => $user->area_id,
                    'area_nombre' => $user->area?->nombre,
                ];
            });

        return Inertia::render('Dashboard/Areas/Index', [
            'areas' => $areas,
            'profesionales' => $profesionales,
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

        // Desactivar los perfiles profesionales de quienes pertenezcan a un área deshabilitada
        if (
            \Illuminate\Support\Facades\Schema::hasTable('perfil_profesional')
            && \Illuminate\Support\Facades\Schema::hasColumn('perfil_profesional', 'activo')
        ) {
            $idsUsuariosArea = User::where('area_id', $area->id)->pluck('id')->all();
            if (!empty($idsUsuariosArea)) {
                \App\Models\PerfilProfesional::whereIn('user_id', $idsUsuariosArea)->update(['activo' => false]);
            }
        }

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
     * [asociar] Integrar profesionales al área técnica.
     * Funcionalidad: areas.integracion
     */
    public function asociar(Request $request, $id)
    {
        $area = Area::findOrFail($id);

        $validated = $request->validate([
            'profesionales_ids' => 'nullable|array',
            'profesionales_ids.*' => 'exists:users,id',
            'especialistas_ids' => 'nullable|array',
            'especialistas_ids.*' => 'exists:users,id',
        ]);

        $ids = $validated['profesionales_ids'] ?? $validated['especialistas_ids'] ?? [];

        DB::transaction(function () use ($area, $ids) {
            // Identificar usuarios que pertenecían al área y están siendo desasignados
            $idsActuales = User::where('area_id', $area->id)->pluck('id')->all();
            $idsDesasignados = array_values(array_diff($idsActuales, $ids));

            // 1. Desvincular del área actual a quienes ya no pertenezcan a la selección
            User::where('area_id', $area->id)->update(['area_id' => null]);

            // 2. Asignar los profesionales seleccionados a esta área
            if (!empty($ids)) {
                User::whereIn('id', $ids)->update(['area_id' => $area->id]);
            }

            // 3. Si algún profesional quedó sin área asignada, desactivar su perfil profesional público
            if (
                !empty($idsDesasignados)
                && \Illuminate\Support\Facades\Schema::hasTable('perfil_profesional')
                && \Illuminate\Support\Facades\Schema::hasColumn('perfil_profesional', 'activo')
            ) {
                \App\Models\PerfilProfesional::whereIn('user_id', $idsDesasignados)->update(['activo' => false]);
            }

            // 4. Limpiar derivaciones abiertas de los profesionales desasignados en esta área
            // (las consultas permanecen en el área incluso si no queda ningún profesional asignado)
            if (!empty($idsDesasignados) && \Illuminate\Support\Facades\Schema::hasTable('solicitudes_contacto')) {
                $solicitudesArea = \App\Models\SolicitudContacto::whereIn('profesional_asignado_id', $idsDesasignados)
                    ->where('estado', '!=', 'convertidas')
                    ->where(function ($q) use ($area) {
                        if (\Illuminate\Support\Facades\Schema::hasColumn('solicitudes_contacto', 'area_id')) {
                            $q->where('area_id', $area->id)
                                ->orWhere(function ($legacy) use ($area) {
                                    $legacy->whereNull('area_id')
                                        ->whereRaw('LOWER(TRIM(area)) = ?', [mb_strtolower(trim($area->nombre))]);
                                });
                        } else {
                            $q->whereRaw('LOWER(TRIM(area)) = ?', [mb_strtolower(trim($area->nombre))]);
                        }
                    });

                $solicitudesArea->update(['profesional_asignado_id' => null]);
            }
        });

        return redirect()->back()->with('success', 'Profesionales vinculados correctamente al área.');
    }
}
