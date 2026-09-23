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
    public function ver(Request $request)
    {
        $query = User::with(['perfiles', 'sede', 'area']);

        // Filtro por nombre o apellido
        if ($request->filled('search')) {
            $searchTerm = $request->search;
            $query->where(function ($q) use ($searchTerm) {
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

        return Inertia::render('Dashboard/Usuarios/Index', [
            'usuarios' => $usuarios,
            'filters'  => $request->only(['search', 'sede_id', 'area_id']),
            'sedes' => \App\Models\Sede::all(),
            'areas' => \App\Models\Area::all(),
            'perfiles' => \App\Models\Perfil::all()
        ]);
    }

    /**
     * Registra un nuevo usuario con contraseña temporal.
     */
    public function crear(Request $request)
    {
        $request->validate([
            'name'          => 'required|string|max:255',
            'apellido'      => 'required|string|max:255',
            'email'         => 'required|string|email|max:255|unique:users',
            'celular'       => 'nullable|string|max:50',
            'matricula'     => 'nullable|string|max:50',
            'perfiles_id'   => 'nullable|array',
            'perfiles_id.*' => 'exists:perfiles,id',
            'area_id'       => 'nullable|exists:areas,id',
            'sede_id'       => 'nullable|exists:sedes,id',
        ]);

        $temporaryPassword = Str::random(10);

        $user = User::create([
            'name'                    => $request->name,
            'apellido'                => $request->apellido,
            'email'                   => $request->email,
            'password'                => Hash::make($temporaryPassword),
            'telefono'                => $request->celular,
            'matricula'               => $request->matricula,
            'estado'                  => true, // Por defecto activo
            'require_password_change' => true,
            'area_id'                 => $request->area_id,
            'sede_id'                 => $request->sede_id,
        ]);

        // Asignar perfiles iniciales
        if ($request->has('perfiles_id')) {
            // Pasamos 'estado' => true para la tabla pivot usuario_perfil
            $perfilesConEstado = [];
            foreach($request->perfiles_id as $pid) {
                $perfilesConEstado[$pid] = ['estado' => true];
            }
            $user->perfiles()->sync($perfilesConEstado);
        }

        // Simulamos el envío del correo con la contraseña
        Log::info("Se ha creado el usuario {$user->email}. Su contraseña temporal es: {$temporaryPassword}");

        return redirect()->back()->with('success', 'Usuario registrado exitosamente. Contraseña enviada por correo.');
    }

    /**
     * Activa o desactiva lógicamente al usuario.
     */
    public function cambiarEstado(User $usuario)
    {
        $usuario->estado = !$usuario->estado;
        $usuario->save();

        $statusMessage = $usuario->estado ? 'activado' : 'desactivado';
        
        return redirect()->back()->with('success', "El usuario ha sido {$statusMessage} correctamente.");
    }

    /**
     * Actualizar datos básicos de usuario.
     */
    public function editar(Request $request, User $usuario)
    {
        $request->validate([
            'name'          => 'required|string|max:255',
            'apellido'      => 'required|string|max:255',
            'email'         => 'required|string|email|max:255|unique:users,email,'.$usuario->id,
            'celular'       => 'nullable|string|max:50',
            'matricula'     => 'nullable|string|max:50',
            'area_id'       => 'nullable|exists:areas,id',
            'sede_id'       => 'nullable|exists:sedes,id',
            'perfiles_id'   => 'nullable|array',
            'perfiles_id.*' => 'exists:perfiles,id',
        ]);

        $usuario->update([
            'name'      => $request->name,
            'apellido'  => $request->apellido,
            'email'     => $request->email,
            'telefono'  => $request->celular,
            'matricula' => $request->matricula,
            'area_id'   => $request->area_id,
            'sede_id'   => $request->sede_id,
        ]);

        if ($request->has('perfiles_id')) {
            $perfilesConEstado = [];
            foreach($request->perfiles_id as $pid) {
                if (!empty($pid)) {
                    $perfilesConEstado[$pid] = ['estado' => true];
                }
            }
            $usuario->perfiles()->sync($perfilesConEstado);
        }

        return redirect()->back()->with('success', 'Datos de usuario actualizados correctamente.');
    }

    /**
     * Asignar perfiles a un usuario existente
     */
    public function asignarPerfiles(Request $request, User $usuario)
    {
        $request->validate([
            'perfiles_id'   => 'nullable|array',
            'perfiles_id.*' => 'exists:perfiles,id'
        ]);

        $perfilesConEstado = [];
        if ($request->has('perfiles_id') && is_array($request->perfiles_id)) {
            foreach($request->perfiles_id as $pid) {
                $perfilesConEstado[$pid] = ['estado' => true];
            }
        }
        $usuario->perfiles()->sync($perfilesConEstado);

        return redirect()->back()->with('success', 'Perfiles asignados correctamente.');
    }

    /**
     * Muestra el detalle de un usuario
     */
    public function detalle(User $usuario)
    {
        $usuario->load(['perfiles', 'sede', 'area']);
        
        // Aquí podríamos cargar el historial de auditorías, etc.
        // $auditorias = Auditoria::where('user_id', $usuario->id)->get();

        return Inertia::render('Dashboard/Usuarios/Detalle', [
            'usuario' => $usuario,
            // 'auditorias' => $auditorias
        ]);
    }
}
