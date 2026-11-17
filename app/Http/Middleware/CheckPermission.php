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
        if (!$request->user() || !$request->user()->tienePermiso($funcionalidad, $permiso)) {
            abort(403, 'Acceso Denegado. No tienes permisos para realizar esta acción.');
        }

        return $next($request);
    }
}
