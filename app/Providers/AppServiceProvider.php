<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\Response;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);

        $this->configurarLimitadoresAutenticacion();
    }

    /**
     * Registra los limitadores de intentos (Rate Limiting) del módulo de autenticación.
     */
    private function configurarLimitadoresAutenticacion(): void
    {
        RateLimiter::for('auth-login', function (Request $request): array {
            $correo = Str::transliterate(Str::lower((string) $request->input('email', '')));
            $ip = (string) $request->ip();

            $respuesta = fn (Request $peticion, array $cabeceras): Response => $this->construirRespuestaLimiteExcedido(
                $peticion,
                $cabeceras,
                'Ha superado el límite de intentos de inicio de sesión permitidos. Por motivos de seguridad, aguarde :tiempo antes de intentarlo nuevamente.'
            );

            return [
                Limit::perMinute(5)
                    ->by($correo.'|'.$ip)
                    ->response($respuesta),
                Limit::perMinute(15)
                    ->by('ip:'.$ip)
                    ->response($respuesta),
            ];
        });

        RateLimiter::for('auth-recuperar-contrasena', function (Request $request): array {
            $correo = Str::transliterate(Str::lower((string) $request->input('email', '')));
            $ip = (string) $request->ip();

            $respuesta = fn (Request $peticion, array $cabeceras): Response => $this->construirRespuestaLimiteExcedido(
                $peticion,
                $cabeceras,
                'Ha superado el límite de solicitudes de recuperación de contraseña. Por favor, aguarde :tiempo antes de intentarlo nuevamente.'
            );

            return [
                Limit::perMinutes(10, 3)
                    ->by('correo:'.$correo)
                    ->response($respuesta),
                Limit::perMinutes(10, 3)
                    ->by('ip:'.$ip)
                    ->response($respuesta),
            ];
        });

        RateLimiter::for('auth-restablecer-contrasena', function (Request $request): Limit {
            $ip = (string) $request->ip();

            return Limit::perMinutes(10, 5)
                ->by('ip:'.$ip)
                ->response(fn (Request $peticion, array $cabeceras): Response => $this->construirRespuestaLimiteExcedido(
                    $peticion,
                    $cabeceras,
                    'Ha superado el límite de intentos de restablecimiento de contraseña. Por favor, aguarde :tiempo antes de intentarlo nuevamente.'
                ));
        });

        RateLimiter::for('auth-cambio-contrasena-obligatorio', function (Request $request): Limit {
            $identificador = $request->user()?->getAuthIdentifier() ?: (string) $request->ip();

            return Limit::perMinute(5)
                ->by('usuario:'.$identificador)
                ->response(fn (Request $peticion, array $cabeceras): Response => $this->construirRespuestaLimiteExcedido(
                    $peticion,
                    $cabeceras,
                    'Demasiados intentos realizados al actualizar su contraseña. Por favor, aguarde :tiempo antes de intentarlo nuevamente.'
                ));
        });
    }

    /**
     * Genera una respuesta controlada para bloqueos por exceso de intentos compatible con Inertia y APIs JSON.
     *
     * @param  array<string, mixed>  $cabeceras
     */
    private function construirRespuestaLimiteExcedido(Request $request, array $cabeceras, string $plantillaMensaje): Response
    {
        $segundos = max(1, (int) ($cabeceras['Retry-After'] ?? $cabeceras['retry-after'] ?? 60));
        $tiempoEspera = $this->formatearTiempoEspera($segundos);
        $mensaje = str_replace(':tiempo', $tiempoEspera, $plantillaMensaje);

        if ($request->expectsJson() && ! $request->header('X-Inertia')) {
            return response()->json([
                'message' => $mensaje,
            ], Response::HTTP_TOO_MANY_REQUESTS, $cabeceras);
        }

        $codigoRedireccion = in_array($request->method(), ['PUT', 'PATCH', 'DELETE'], true)
            ? Response::HTTP_SEE_OTHER
            : Response::HTTP_FOUND;

        return back($codigoRedireccion)
            ->withInput($request->except(['password', 'password_confirmation', 'current_password']))
            ->withErrors([
                'throttle' => $mensaje,
            ]);
    }

    /**
     * Formatea el tiempo restante de bloqueo en español formal (segundos o minutos).
     */
    private function formatearTiempoEspera(int $segundos): string
    {
        if ($segundos < 60) {
            return $segundos === 1 ? '1 segundo' : "{$segundos} segundos";
        }

        $minutos = (int) ceil($segundos / 60);

        return $minutos === 1 ? '1 minuto' : "{$minutos} minutos";
    }
}
