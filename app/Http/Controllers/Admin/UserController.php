<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Mail\ClaveTemporalMail;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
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

        $claveTemporal = Str::random(10);

        $usuario = User::create([
            'name'                    => $request->name,
            'apellido'                => $request->apellido,
            'email'                   => $request->email,
            'password'                => Hash::make($claveTemporal),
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
            foreach ($request->perfiles_id as $pid) {
                $perfilesConEstado[$pid] = ['estado' => true];
            }
            $usuario->perfiles()->sync($perfilesConEstado);
        }

        // Envío de correo con contraseña temporal
        try {
            Mail::to($usuario->email)->send(new ClaveTemporalMail($claveTemporal, $usuario));
            Log::info("Se ha creado el usuario {$usuario->email}. Su contraseña temporal ha sido enviada por correo.");

            return redirect()->back()->with('success', 'Usuario registrado exitosamente. Contraseña enviada por correo.');
        } catch (\Throwable $e) {
            Log::error("Error al enviar correo al usuario {$usuario->email}: " . $e->getMessage());

            return redirect()->back()->with('warning', 'Usuario registrado exitosamente, pero no se pudo enviar el correo. Verifica las credenciales SMTP en el log.');
        }
    }

    /**
     * Activa o desactiva lógicamente al usuario.
     */
    public function cambiarEstado(Request $request, User $usuario)
    {
        if ((int) $request->user()?->id === (int) $usuario->id) {
            $mensaje = 'No puede deshabilitar su propia cuenta mientras se encuentra en sesión.';

            if ($request->expectsJson() && ! $request->header('X-Inertia')) {
                return response()->json([
                    'message' => $mensaje,
                ], 422);
            }

            return redirect()->back()->with('error', $mensaje);
        }

        $usuario->estado = ! $usuario->estado;

        if (! $usuario->estado) {
            $usuario->setRememberToken(null);
        }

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
            'email'         => 'required|string|email|max:255|unique:users,email,' . $usuario->id,
            'celular'       => 'nullable|string|max:50',
            'matricula'     => 'nullable|string|max:50',
            'area_id'       => 'nullable|exists:areas,id',
            'sede_id'       => 'nullable|exists:sedes,id',
            'perfiles_id'   => 'nullable|array',
            'perfiles_id.*' => 'exists:perfiles,id',
        ]);

        $areaAnteriorId = $usuario->area_id;

        $usuario->update([
            'name'      => $request->name,
            'apellido'  => $request->apellido,
            'email'     => $request->email,
            'telefono'  => $request->celular,
            'matricula' => $request->matricula,
            'area_id'   => $request->area_id,
            'sede_id'   => $request->sede_id,
        ]);

        // Si el usuario quedó sin área asignada, desactivar su perfil profesional público automáticamente
        if (
            empty($usuario->area_id)
            && \Illuminate\Support\Facades\Schema::hasTable('perfil_profesional')
            && \Illuminate\Support\Facades\Schema::hasColumn('perfil_profesional', 'activo')
        ) {
            \App\Models\PerfilProfesional::where('user_id', $usuario->id)->update(['activo' => false]);
        }

        // Si el profesional fue desasignado o cambiado de área, liberar derivaciones abiertas del área anterior
        if ($areaAnteriorId && (string) $areaAnteriorId !== (string) $request->area_id && \Illuminate\Support\Facades\Schema::hasTable('solicitudes_contacto')) {
            $areaAnterior = \App\Models\Area::find($areaAnteriorId);
            \App\Models\SolicitudContacto::where('profesional_asignado_id', $usuario->id)
                ->where('estado', '!=', 'convertidas')
                ->where(function ($q) use ($areaAnteriorId, $areaAnterior) {
                    if (\Illuminate\Support\Facades\Schema::hasColumn('solicitudes_contacto', 'area_id')) {
                        $q->where('area_id', $areaAnteriorId);
                        if ($areaAnterior) {
                            $q->orWhere(function ($legacy) use ($areaAnterior) {
                                $legacy->whereNull('area_id')
                                    ->whereRaw('LOWER(TRIM(area)) = ?', [mb_strtolower(trim($areaAnterior->nombre))]);
                            });
                        }
                    } elseif ($areaAnterior) {
                        $q->whereRaw('LOWER(TRIM(area)) = ?', [mb_strtolower(trim($areaAnterior->nombre))]);
                    }
                })
                ->update(['profesional_asignado_id' => null]);
        }

        if ($request->has('perfiles_id')) {
            $perfilesConEstado = [];
            foreach ($request->perfiles_id as $pid) {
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
            foreach ($request->perfiles_id as $pid) {
                $perfilesConEstado[$pid] = ['estado' => true];
            }
        }
        $usuario->perfiles()->sync($perfilesConEstado);

        return redirect()->back()->with('success', 'Perfiles asignados correctamente.');
    }
}
