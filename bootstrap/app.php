<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Exceptions\ThrottleRequestsException;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            \App\Http\Middleware\HandleInertiaRequests::class,
            \Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets::class,
        ]);

        $middleware->alias([
            'permission' => \App\Http\Middleware\CheckPermission::class,
            'usuario.activo' => \App\Http\Middleware\VerificarUsuarioActivo::class,
            'forzar.cambio.contrasena' => \App\Http\Middleware\ForzarCambioContrasena::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        $exceptions->render(function (ThrottleRequestsException $exception, Request $request) {
            if (! $request->header('X-Inertia')) {
                return null;
            }

            $cabeceras = $exception->getHeaders();
            $segundos = max(1, (int) ($cabeceras['Retry-After'] ?? $cabeceras['retry-after'] ?? 60));

            if ($segundos < 60) {
                $tiempo = $segundos === 1 ? '1 segundo' : "{$segundos} segundos";
            } else {
                $minutos = (int) ceil($segundos / 60);
                $tiempo = $minutos === 1 ? '1 minuto' : "{$minutos} minutos";
            }

            $mensaje = "Ha superado el límite de intentos permitidos. Por favor, aguarde {$tiempo} antes de intentarlo nuevamente.";

            $codigoRedireccion = in_array($request->method(), ['PUT', 'PATCH', 'DELETE'], true)
                ? Response::HTTP_SEE_OTHER
                : Response::HTTP_FOUND;

            return back($codigoRedireccion)
                ->with('error', $mensaje)
                ->withErrors(['throttle' => $mensaje]);
        });
    })->create();
