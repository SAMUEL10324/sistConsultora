<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ForzarCambioContrasena
{
    /**
     * Intercepta a los usuarios autenticados que deben cambiar su contraseña temporal.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $usuario = $request->user();

        if ($usuario && $usuario->require_password_change === true) {
            if (! $request->routeIs('password.force.show', 'password.force.update', 'logout')) {
                return redirect()->route('password.force.show');
            }
        }

        return $next($request);
    }
}
