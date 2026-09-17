<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Muestra la lista de usuarios con sus relaciones y aplica filtros de búsqueda.
     */
    public function index(Request $request)
    {
        $query = User::with(['perfil', 'sede', 'area']);

        // Filtro por nombre o apellido
        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function ($q) use ($searchTerm) {
                // Se utiliza 'ilike' por compatibilidad con PostgreSQL para búsquedas case-insensitive
                $q->where('name', 'ilike', "%{$searchTerm}%")
                  ->orWhere('apellido', 'ilike', "%{$searchTerm}%");
            });
        }

        // Filtro por sede
        if ($request->filled('sede_id')) {
            $query->where('sede_id', $request->sede_id);
        }

        // Filtro por área
        if ($request->filled('area_id')) {
            $query->where('area_id', $request->area_id);
        }

        $usuarios = $query->orderBy('id', 'desc')->paginate(10)->withQueryString();

        return Inertia::render('Admin/Users/Index', [
            'usuarios' => $usuarios,
            'filters'  => $request->only(['search', 'sede_id', 'area_id'])
        ]);
    }

    /**
     * Registra un nuevo usuario con contraseña temporal.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name'      => 'required|string|max:255',
            'apellido'  => 'required|string|max:255',
            'email'     => 'required|string|email|max:255|unique:users',
            'celular'   => 'nullable|string|max:50',
            'matricula' => 'nullable|string|max:50',
            'perfil_id' => 'required|exists:perfiles,id',
            'area_id'   => 'nullable|exists:areas,id',
            'sede_id'   => 'nullable|exists:sedes,id',
        ]);

        $temporaryPassword = Str::random(10);

        $user = User::create([
            'name'                    => $request->name,
            'apellido'                => $request->apellido,
            'email'                   => $request->email,
            'password'                => Hash::make($temporaryPassword),
            'celular'                 => $request->celular,
            'matricula'               => $request->matricula,
            'estado'                  => true, // Por defecto activo
            'require_password_change' => true,
            'perfil_id'               => $request->perfil_id,
            'area_id'                 => $request->area_id,
            'sede_id'                 => $request->sede_id,
        ]);

        // Simulamos el envío del correo con la contraseña
        Log::info("Se ha creado el usuario {$user->email}. Su contraseña temporal es: {$temporaryPassword}");

        return redirect()->back()->with('success', 'Usuario registrado exitosamente.');
    }

    /**
     * Activa o desactiva lógicamente al usuario.
     */
    public function toggleStatus(User $user)
    {
        $user->estado = !$user->estado;
        $user->save();

        $statusMessage = $user->estado ? 'activado' : 'desactivado';
        
        return redirect()->back()->with('success', "El usuario ha sido {$statusMessage} correctamente.");
    }
}
