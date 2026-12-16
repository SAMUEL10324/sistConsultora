<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class VerificarUsuarioActivo
{
    public const MENSAJE_CUENTA_DESHABILITADA = 'Su cuenta ha sido deshabilitada. Comuníquese con el administrador del sistema.';

    /**
     * Expulsa de forma inmediata a los usuarios autenticados cuya cuenta fue deshabilitada.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        if ($request->routeIs('logout')) {
            return $next($request);
        }

        $usuario = $request->user();

        if (! $usuario || $usuario->estado) {
            return $next($request);
        }

        if ($usuario->getRememberToken() !== null) {
            $usuario->setRememberToken(null);
            $usuario->save();
        }

        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        if ($request->expectsJson() && ! $request->header('X-Inertia')) {
            return response()->json([
                'message' => self::MENSAJE_CUENTA_DESHABILITADA,
            ], Response::HTTP_FORBIDDEN);
        }

        $codigoRedireccion = in_array($request->method(), ['PUT', 'PATCH', 'DELETE'], true)
            ? Response::HTTP_SEE_OTHER
            : Response::HTTP_FOUND;

        return redirect()
            ->route('login', [], $codigoRedireccion)
            ->with('error', self::MENSAJE_CUENTA_DESHABILITADA)
            ->withErrors([
                'cuenta' => self::MENSAJE_CUENTA_DESHABILITADA,
            ]);
    }
}
