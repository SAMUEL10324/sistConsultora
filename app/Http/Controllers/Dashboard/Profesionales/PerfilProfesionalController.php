<?php

namespace App\Http\Controllers\Dashboard\Profesionales;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class PerfilProfesionalController extends Controller
{
    /**
     * Determina si el usuario cuenta con un área técnica activa asignada.
     */
    private function tieneAreaActiva(?User $user): bool
    {
        if (!$user || !$user->area_id) {
            return false;
        }

        $user->loadMissing('area');

        return $user->area !== null && (bool) $user->area->estado;
    }

    /**
     * Consulta el perfil profesional propio del especialista autenticado.
     */
    public function inicio(Request $request): Response
    {
        $user = $request->user();

        if (!$user || !$user->tienePermiso('profesionales.perfil', 'ver')) {
            abort(403, 'Acceso denegado. No tienes permisos para ver tu perfil profesional.');
        }

        $user->loadMissing(['area', 'sede']);
        $tieneAreaActiva = $this->tieneAreaActiva($user);
        $perfil = $user->perfilProfesional;

        // Si el profesional no tiene un área activa asignada, garantizar que su perfil quede desactivado
        if (
            !$tieneAreaActiva
            && $perfil
            && Schema::hasTable('perfil_profesional')
            && Schema::hasColumn('perfil_profesional', 'activo')
            && $perfil->activo
        ) {
            $perfil->activo = false;
            $perfil->save();
        }

        return Inertia::render('Dashboard/Profesionales/Index', [
            'perfil' => $perfil,
            'profesional' => [
                'id'                  => $user->id,
                'name'                => $user->name ?? '',
                'apellido'            => $user->apellido ?? '',
                'email'               => $user->email ?? '',
                'telefono'            => $user->telefono ?? '',
                'matricula'           => $user->matricula,
                'area_id'             => $user->area_id,
                'area'                => $tieneAreaActiva ? ($user->area?->nombre ?? null) : null,
                'tiene_area_asignada' => $tieneAreaActiva,
                'sede'                => $user->sede?->nombre ?? null,
                'updated_at'          => $user->updated_at ? $user->updated_at->toIso8601String() : null,
            ],
        ]);
    }

    /**
     * Guarda o actualiza el perfil profesional propio del especialista autenticado.
     */
    public function actualizar(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (!$user || !$user->tienePermiso('profesionales.perfil', 'editar')) {
            abort(403, 'Acceso denegado. No tienes permisos para editar tu perfil profesional.');
        }

        $perfilActual = $user->perfilProfesional;
        $requiereFoto = empty($perfilActual?->foto_url) || $request->boolean('eliminar_foto');

        $validados = $request->validate([
            'name'                    => ['sometimes', 'required', 'string', 'max:255'],
            'apellido'                => ['sometimes', 'required', 'string', 'max:100'],
            'telefono'                => ['nullable', 'string', 'max:50'],
            'foto'                    => [
                Rule::requiredIf($requiereFoto),
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],
            'eliminar_foto'           => ['nullable', 'boolean'],
            'descripcion'             => ['nullable', 'string', 'max:5000'],
            'servicios_ofrecidos'     => ['nullable', 'string'],
            'experiencia_cronologica' => ['nullable', 'array'],
            'activo'                  => ['nullable', 'boolean'],
        ], [
            'name.required'                   => 'El nombre es obligatorio.',
            'apellido.required'               => 'El apellido es obligatorio.',
            'foto.required'                   => 'La fotografía oficial de identidad es obligatoria.',
            'foto.image'                      => 'El archivo debe ser una imagen válida.',
            'foto.mimes'                      => 'La fotografía debe estar en formato JPG, PNG o WebP.',
            'foto.max'                        => 'La fotografía no debe superar los 5MB.',
            'descripcion.max'                 => 'La descripción no debe superar los 5000 caracteres.',
            'experiencia_cronologica.array'   => 'La experiencia cronológica debe tener un formato de lista válido.',
        ]);

        $datosUsuario = [];
        foreach (['name', 'apellido', 'telefono'] as $campoUsuario) {
            if (array_key_exists($campoUsuario, $validados)) {
                $datosUsuario[$campoUsuario] = $validados[$campoUsuario];
            }
        }

        if (!empty($datosUsuario)) {
            $user->update($datosUsuario);
        }

        $tieneAreaActiva = $this->tieneAreaActiva($user);
        $datos = [];

        if (Schema::hasTable('perfil_profesional') && Schema::hasColumn('perfil_profesional', 'activo')) {
            // Sin área técnica activa asignada, el perfil permanece obligatoriamente desactivado (no visible en la web)
            $datos['activo'] = $tieneAreaActiva
                ? ($request->has('activo') ? $request->boolean('activo') : ($perfilActual?->activo ?? false))
                : false;
        }

        foreach (['descripcion', 'servicios_ofrecidos', 'experiencia_cronologica'] as $campo) {
            if (array_key_exists($campo, $validados)) {
                $datos[$campo] = $validados[$campo];
            }
        }

        if ($request->hasFile('foto')) {
            $this->eliminarFotoAnterior($perfilActual?->foto_url);

            $datos['foto_url'] = Storage::disk('public')->putFile('perfiles', $request->file('foto'));
        }

        $user->perfilProfesional()->updateOrCreate(
            ['user_id' => $user->id],
            $datos
        );

        $mensaje = $tieneAreaActiva
            ? 'Perfil actualizado correctamente.'
            : 'Perfil guardado en modo desactivado. Permanecerá oculto en la web hasta tener un área técnica asignada.';

        return redirect()->back()->with('success', $mensaje);
    }

    /**
     * Elimina del disco público la fotografía anterior si existe localmente.
     */
    private function eliminarFotoAnterior(?string $fotoUrl): void
    {
        if (!$fotoUrl || str_starts_with($fotoUrl, 'http://') || str_starts_with($fotoUrl, 'https://')) {
            return;
        }

        $ruta = ltrim(str_replace('/storage/', '', $fotoUrl), '/');

        if (Storage::disk('public')->exists($ruta)) {
            Storage::disk('public')->delete($ruta);
        }
    }
}

