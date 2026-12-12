<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'warning' => fn () => $request->session()->get('warning'),
                'error' => fn () => $request->session()->get('error'),
            ],
            'auth' => [
                'user' => $request->user() ? $request->user()->load(['perfiles', 'area']) : null,
                'permissions' => [
                    'usuarios_ver' => $request->user() ? $request->user()->tienePermiso('usuarios.usuarios.ver') : false,
                    'perfiles_ver' => $request->user() ? $request->user()->tienePermiso('perfiles.perfiles.ver') : false,
                    'modulos_ver' => $request->user() ? $request->user()->tienePermiso('perfiles.modulos.ver') : false,
                    'sedes_ver' => $request->user() ? $request->user()->tienePermiso('sedes.sedes.ver') : false,
                    'admision_ver' => $request->user()
                        ? ($request->user()->tienePermiso('admision.solicitudes.ver')
                            || $request->user()->tienePermiso('admision.bandeja_profesional.ver'))
                        : false,
                    'areas_ver' => $request->user() ? $request->user()->tienePermiso('areas.areas.ver') : false,
                    'profesionales_perfil_ver' => $request->user() ? $request->user()->tienePermiso('profesionales.perfil.ver') : false,
                ],
            ],
        ];
    }
}
