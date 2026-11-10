<?php

namespace App\Http\Controllers\Dashboard\Profesionales;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProfesionalesController extends Controller
{
    /**
     * Muestra la vista del módulo Profesionales (Edición de Perfil Profesional - Autogestión).
     */
    public function editar(Request $request): Response
    {
        $user = $request->user()->load(['sede', 'area', 'perfiles']);

        $legajoOficial = '#SEJ-' . str_pad((string) (4000 + ($user->id ?? 1)), 4, '0', STR_PAD_LEFT);

        return Inertia::render('Dashboard/Profesionales/Edit', [
            'profesional' => [
                'id'                      => $user->id,
                'legajo'                  => $legajoOficial,
                'matricula'               => $user->matricula,
                'name'                    => $user->name ?? '',
                'apellido'                => $user->apellido ?? '',
                'email'                   => $user->email ?? '',
                'telefono'                => $user->telefono ?? '',
                'estado'                  => (bool) $user->estado,
                'foto_perfil_url'         => $user->foto_perfil_url,
                'sobre_mi'                => $user->sobre_mi ?? '',
                'servicios_ofrecidos'     => $user->servicios_ofrecidos ?? '',
                'experiencia_profesional' => $user->experiencia_profesional ?? '',
                'updated_at'              => $user->updated_at ? $user->updated_at->toIso8601String() : null,
            ],
        ]);
    }

    /**
     * Procesa el guardado de los datos del profesional y la fotografía oficial.
     * Los campos de Sede y Área se gestionan internamente desde el backend y no se reciben del formulario.
     */
    public function actualizar(Request $request): RedirectResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'name'                    => ['required', 'string', 'max:255'],
            'apellido'                => ['required', 'string', 'max:100'],
            'telefono'                => ['nullable', 'string', 'max:50'],
            'sobre_mi'                => ['nullable', 'string', 'max:5000'],
            'servicios_ofrecidos'     => ['nullable', 'string', 'max:5000'],
            'experiencia_profesional' => ['nullable', 'string', 'max:10000'],
            'foto'                    => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'eliminar_foto'           => ['nullable', 'boolean'],
        ], [
            'name.required'     => 'El nombre es obligatorio.',
            'apellido.required' => 'El apellido es obligatorio.',
            'foto.mimes'        => 'La fotografía debe estar en formato JPG, PNG o WebP.',
            'foto.max'          => 'La fotografía no debe superar los 5MB.',
        ]);

        // Datos básicos editables por autogestión (sin modificar sede_id ni area_id)
        $datosActualizar = [
            'name'     => $validated['name'],
            'apellido' => $validated['apellido'],
            'telefono' => $validated['telefono'] ?? null,
        ];

        // Procesamiento de fotografía oficial en Storage (disco 'public')
        $fotoActual = $user->getAttribute('foto_perfil');
        $nuevaRutaFoto = $fotoActual;
        $cambioFoto = false;

        if ($request->boolean('eliminar_foto')) {
            if ($fotoActual && !str_starts_with($fotoActual, 'http') && Storage::disk('public')->exists($fotoActual)) {
                Storage::disk('public')->delete($fotoActual);
            }
            $nuevaRutaFoto = null;
            $cambioFoto = true;
        }

        if ($request->hasFile('foto')) {
            if ($fotoActual && !str_starts_with($fotoActual, 'http') && Storage::disk('public')->exists($fotoActual)) {
                Storage::disk('public')->delete($fotoActual);
            }
            $nuevaRutaFoto = $request->file('foto')->store('perfiles', 'public');
            $cambioFoto = true;
        }

        // Asignación segura verificando columnas en PostgreSQL
        $columnasTabla = Schema::getColumnListing('users');

        if ($cambioFoto && in_array('foto_perfil', $columnasTabla, true)) {
            $datosActualizar['foto_perfil'] = $nuevaRutaFoto;
        }

        foreach (['sobre_mi', 'servicios_ofrecidos', 'experiencia_profesional'] as $campoTexto) {
            if (in_array($campoTexto, $columnasTabla, true) && array_key_exists($campoTexto, $validated)) {
                $datosActualizar[$campoTexto] = $validated[$campoTexto];
            }
        }

        $user->fill($datosActualizar);
        $user->updated_at = now();
        $user->save();

        return redirect()
            ->route('dashboard.profesionales.editar')
            ->with('success', 'Datos actualizados correctamente en Profesionales.');
    }
}
