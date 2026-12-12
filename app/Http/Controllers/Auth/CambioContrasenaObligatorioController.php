<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class CambioContrasenaObligatorioController extends Controller
{
    /**
     * Muestra la pantalla de cambio obligatorio de contraseña.
     */
    public function mostrar(Request $request): Response|RedirectResponse
    {
        if (! $request->user()?->require_password_change) {
            return redirect()->route('dashboard');
        }

        return Inertia::render('Auth/CambiarContrasenaObligatorio');
    }

    /**
     * Actualiza la contraseña temporal por una definitiva y desactiva el bloqueo.
     *
     * @throws ValidationException
     */
    public function actualizar(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'password' => ['required', 'confirmed', Password::defaults()],
        ], [
            'password.required' => 'Debe ingresar una nueva contraseña.',
            'password.confirmed' => 'La confirmación de la nueva contraseña no coincide.',
            'password.min' => 'La nueva contraseña debe tener al menos :min caracteres.',
        ]);

        $usuario = $request->user();

        if (Hash::check($validated['password'], $usuario->password)) {
            throw ValidationException::withMessages([
                'password' => 'La nueva contraseña no puede ser igual a la contraseña temporal actual. Por favor, elija una diferente.',
            ]);
        }

        $usuario->forceFill([
            'password' => Hash::make($validated['password']),
            'require_password_change' => false,
        ])->save();

        return redirect()
            ->route('dashboard')
            ->with('success', 'Contraseña actualizada correctamente. Ya puede operar en el sistema.');
    }
}
