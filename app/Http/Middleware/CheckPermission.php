<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckPermission
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, string $funcionalidad, ?string $permiso = null): Response
    {
        $user = $request->user();
        if (!$user) {
            abort(403, 'Acceso Denegado. No tienes permisos para realizar esta acción.');
        }

        // Soporta múltiples permisos separados por '|' (basta con tener al menos uno)
        if ($permiso === null && str_contains($funcionalidad, '|')) {
            $permisos = array_filter(array_map('trim', explode('|', $funcionalidad)));
            foreach ($permisos as $item) {
                if ($user->tienePermiso($item)) {
                    return $next($request);
                }
            }

            abort(403, 'Acceso Denegado. No tienes permisos para realizar esta acción.');
        }

        if (!$user->tienePermiso($funcionalidad, $permiso)) {
            abort(403, 'Acceso Denegado. No tienes permisos para realizar esta acción.');
        }

        return $next($request);
    }
}
