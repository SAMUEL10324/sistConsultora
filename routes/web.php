<?php

use App\Http\Controllers\Admin\ModuloController;
use App\Http\Controllers\Admin\PerfilController;
use App\Http\Controllers\Api\ChatBotController;
use App\Http\Controllers\Dashboard\Solicitudes\SolicitudController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Dashboard\Sedes\SedesController;
use App\Http\Controllers\Dashboard\Areas\AreaController;
use App\Models\Area;
use App\Models\PerfilProfesional;
use App\Models\Sede;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use App\Http\Controllers\Dashboard\Profesionales\PerfilProfesionalController;
use App\Http\Controllers\Dashboard\Profesionales\ProfesionalesController;

$obtenerProfesionalesPublicosActivos = function (): array {
    try {
        $query = PerfilProfesional::with(['usuario.area', 'usuario.sede'])
            ->whereHas('usuario', function ($q) {
                $q->where('estado', true)
                    ->whereNotNull('area_id')
                    ->whereHas('area', function ($areaQ) {
                        $areaQ->where('estado', true);
                    });
            });

        if (Schema::hasTable('perfil_profesional') && Schema::hasColumn('perfil_profesional', 'activo')) {
            $query->where('activo', true);
        }

        return $query->get()
            ->map(function (PerfilProfesional $perfil) {
                $usuario = $perfil->usuario;
                $fotoUrl = $perfil->foto_url;

                if ($fotoUrl && !str_starts_with($fotoUrl, 'http://') && !str_starts_with($fotoUrl, 'https://') && !str_starts_with($fotoUrl, '/')) {
                    $fotoUrl = '/storage/' . $fotoUrl;
                }

                $areaNombre = $usuario?->area?->nombre ?: 'Consultoría Jurídica y Económica';
                $serviciosLista = collect(explode("\n", (string) $perfil->servicios_ofrecidos))
                    ->map(fn ($linea) => trim(preg_replace('/^[•\-*]\s*/u', '', $linea)))
                    ->filter()
                    ->values()
                    ->all();

                $experiencias = is_array($perfil->experiencia_cronologica)
                    ? array_values(array_filter($perfil->experiencia_cronologica, function ($item) {
                        if (!is_array($item)) {
                            return !empty(trim((string) $item));
                        }
                        return !empty(trim((string) ($item['cargo'] ?? '')))
                            || !empty(trim((string) ($item['institucion'] ?? '')))
                            || !empty(trim((string) ($item['periodo'] ?? '')))
                            || !empty(trim((string) ($item['detalle'] ?? '')));
                    }))
                    : [];

                return [
                    'id'                      => $perfil->id,
                    'user_id'                 => $perfil->user_id,
                    'name'                    => trim(($usuario?->name ?? '') . ' ' . ($usuario?->apellido ?? '')),
                    'nombre'                  => $usuario?->name ?? '',
                    'apellido'                => $usuario?->apellido ?? '',
                    'role'                    => $usuario?->area?->nombre ? 'Profesional • ' . $usuario->area->nombre : 'Profesional SEJ Consultora',
                    'area'                    => $areaNombre,
                    'category'                => $areaNombre,
                    'sede'                    => $usuario?->sede?->nombre ?: 'Sede Institucional SEJ',
                    'image'                   => $fotoUrl ?: null,
                    'descripcion'             => $perfil->descripcion ?? '',
                    'shortBio'                => $perfil->descripcion ?: 'Sin información cargada aún',
                    'tags'                    => array_slice($serviciosLista, 0, 3),
                    'servicios_lista'         => $serviciosLista,
                    'servicios_ofrecidos'     => $perfil->servicios_ofrecidos ?? '',
                    'experiencia_cronologica' => $experiencias,
                    'telefono'                => $usuario?->telefono ?? '',
                    'email'                   => $usuario?->email ?? '',
                    'matricula'               => $usuario?->matricula ?? '',
                    'destacado'               => true,
                    'activo'                  => (bool) ($perfil->activo ?? true),
                ];
            })
            ->values()
            ->all();
    } catch (\Throwable $e) {
        return [];
    }
};

$obtenerCategoriasAreasPublicas = function (): array {
    try {
        return Area::where('estado', true)
            ->orderBy('nombre')
            ->pluck('nombre')
            ->filter()
            ->values()
            ->all();
    } catch (\Throwable $e) {
        return [];
    }
};

// --- RUTAS PÚBLICAS (LANDING PAGE) ---
Route::get('/', function () use ($obtenerProfesionalesPublicosActivos) {
    $profesionales = $obtenerProfesionalesPublicosActivos();
    $areasPublicas = [];

    try {
        $areasPublicas = Area::where('estado', true)
            ->orderBy('id')
            ->get()
            ->map(function (Area $area) {
                return [
                    'id'          => $area->id,
                    'nombre'      => $area->nombre,
                    'descripcion' => $area->descripcion,
                    'icono'       => $area->icono ?? null,
                ];
            })
            ->values()
            ->all();
    } catch (\Throwable $e) {
        $areasPublicas = [];
    }

    $obtenerSedesPublicas = function () {
        return Sede::with(['director:id,name,apellido,estado'])
            ->where('estado', true)
            ->orderBy('id', 'asc')
            ->get()
            ->map(function (Sede $sede) {
                $directorActivo = $sede->director && $sede->director->estado ? $sede->director : null;
                $directorNombre = $directorActivo
                    ? (trim($directorActivo->name . ' ' . ($directorActivo->apellido ?? '')) ?: null)
                    : null;

                $datos = $sede->toArray();
                $datos['director'] = $directorNombre;
                $datos['director_nombre'] = $directorNombre;
                return $datos;
            });
    };

    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
        'sedes' => $obtenerSedesPublicas(),
        'areas' => $areasPublicas,
        'profesionales' => $profesionales,
        'profesionalesPublicos' => $profesionales,
    ]);
});

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');
Route::get('/politica-de-privacidad', function () {
    return Inertia::render('PoliticaPrivacidad');
})->name('politica.privacidad');
Route::get('/terminos-legales', function () {
    return Inertia::render('TerminosLegales');
})->name('terminos.legales');
Route::get('/codigo-etico', function () {
    return Inertia::render('CodigoEtico');
})->name('codigo.etico');
$obtenerProfesionalContacto = function (Request $request): ?array {
    $profesionalId = $request->query('profesional_id');
    if (! $profesionalId || ! is_numeric($profesionalId)) {
        return null;
    }

    try {
        $usuarioQuery = User::with(['area', 'sede'])
            ->where('id', (int) $profesionalId)
            ->where('estado', true)
            ->whereNotNull('area_id')
            ->whereHas('area', function ($q) {
                $q->where('estado', true);
            });

        if (Schema::hasTable('perfil_profesional') && Schema::hasColumn('perfil_profesional', 'activo')) {
            $usuarioQuery->whereHas('perfilProfesional', function ($q) {
                $q->where('activo', true);
            });
        }

        $usuario = $usuarioQuery->first();

        if (! $usuario) {
            return null;
        }

        return [
            'id'     => $usuario->id,
            'nombre' => trim($usuario->name . ' ' . ($usuario->apellido ?? '')),
            'area'   => $usuario->area?->nombre ?: null,
            'sede'   => $usuario->sede?->nombre ?: null,
        ];
    } catch (\Throwable $e) {
        return null;
    }
};

$obtenerSedesPublicasContacto = function () {
    return Sede::with(['director:id,name,apellido,estado'])
        ->where('estado', true)
        ->orderBy('id', 'asc')
        ->get()
        ->map(function (Sede $sede) {
            $directorActivo = $sede->director && $sede->director->estado ? $sede->director : null;
            $directorNombre = $directorActivo
                ? (trim($directorActivo->name . ' ' . ($directorActivo->apellido ?? '')) ?: null)
                : null;

            $datos = $sede->toArray();
            $datos['director'] = $directorNombre;
            $datos['director_nombre'] = $directorNombre;
            return $datos;
        });
};

Route::get('/contact', function (Request $request) use ($obtenerProfesionalContacto, $obtenerSedesPublicasContacto) {
    $sedes = $obtenerSedesPublicasContacto();
    $areas = Area::where('estado', true)->orderBy('nombre')->get();
    return Inertia::render('Contact', [
        'sedes' => $sedes,
        'areas' => $areas,
        'profesionalSeleccionado' => $obtenerProfesionalContacto($request),
    ]);
})->name('contact');
Route::get('/services', function () use ($obtenerProfesionalesPublicosActivos, $obtenerCategoriasAreasPublicas) {
    $profesionales = $obtenerProfesionalesPublicosActivos();
    return Inertia::render('Services', [
        'profesionales' => $profesionales,
        'profesionalesPublicos' => $profesionales,
        'areasDisponibles' => $obtenerCategoriasAreasPublicas(),
    ]);
})->name('services');
Route::get('/nosotros', function () {
    return Inertia::render('About');
});
Route::get('/servicios', function () use ($obtenerProfesionalesPublicosActivos, $obtenerCategoriasAreasPublicas) {
    $profesionales = $obtenerProfesionalesPublicosActivos();
    return Inertia::render('Services', [
        'profesionales' => $profesionales,
        'profesionalesPublicos' => $profesionales,
        'areasDisponibles' => $obtenerCategoriasAreasPublicas(),
    ]);
});

Route::get('/contacto', function (Request $request) use ($obtenerProfesionalContacto, $obtenerSedesPublicasContacto) {
    $sedes = $obtenerSedesPublicasContacto();
    $areas = Area::where('estado', true)->orderBy('nombre')->get();
    return Inertia::render('Contact', [
        'sedes' => $sedes,
        'areas' => $areas,
        'profesionalSeleccionado' => $obtenerProfesionalContacto($request),
    ]);
});
Route::post('/contacto', [SolicitudController::class, 'crearPublica'])->name('contacto.enviar');
Route::post('/asistente-chat', [ChatBotController::class, 'ask'])->name('chatbot.ask');

// --- PANEL ADMINISTRATIVO ---
// Redirección post-login inteligente según permisos del usuario
Route::get('/dashboard', function () {
    $user = auth()->user();

    if ($user instanceof \App\Models\User) {
        // 1. Si es Administrador / tiene permiso de ver usuarios
        if ($user->tienePermiso('usuarios.usuarios.ver')) {
            session()->reflash();
            return redirect()->route('admin.usuarios.ver');
        }

        // 2. Si tiene permiso para ver la Bandeja General o Mi Bandeja Asignada (Admisión)
        if ($user->tienePermiso('admision.solicitudes.ver') || $user->tienePermiso('admision.bandeja_profesional.ver')) {
            session()->reflash();
            return redirect()->route('admision.ver');
        }

        // 3. Otros módulos operativos
        if ($user->tienePermiso('sedes.sedes.ver')) {
            session()->reflash();
            return redirect()->route('dashboard.sedes.ver');
        }

        if ($user->tienePermiso('areas.areas.ver')) {
            session()->reflash();
            return redirect()->route('dashboard.areas.ver');
        }

        if ($user->tienePermiso('perfiles.perfiles.ver')) {
            session()->reflash();
            return redirect()->route('admin.perfiles.ver');
        }

        if ($user->tienePermiso('profesionales.perfil.ver')) {
            session()->reflash();
            return redirect()->route('dashboard.profesionales.perfil.inicio');
        }
    }

    // 4. Vista general del Dashboard
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified', 'forzar.cambio.contrasena'])->name('dashboard');

// Bandeja de Solicitud (RF-5 / Admisión)
Route::middleware(['auth', 'verified', 'forzar.cambio.contrasena'])->prefix('dashboard/admision')->name('admision.')->group(function () {
    Route::get('/', [SolicitudController::class, 'ver'])
        ->middleware('permission:admision.solicitudes.ver|admision.bandeja_profesional.ver')
        ->name('ver');

    Route::post('/', [SolicitudController::class, 'crear'])
        ->middleware('permission:admision.solicitudes.editar')
        ->name('crear');

    Route::patch('/{solicitud}/estado', [SolicitudController::class, 'cambiarEstado'])
        ->middleware('permission:admision.solicitudes.editar|admision.bandeja_profesional.editar')
        ->name('cambiar_estado');

    Route::post('/{solicitud}/correo', [SolicitudController::class, 'enviarCorreo'])
        ->middleware('permission:admision.solicitudes.editar|admision.bandeja_profesional.editar')
        ->name('enviar_correo');

    Route::post('/{solicitud}/derivar', [SolicitudController::class, 'derivar'])
        ->middleware('permission:admision.solicitudes.editar|admision.bandeja_profesional.editar')
        ->name('derivar');

    Route::post('/{solicitud}/convertir', [SolicitudController::class, 'convertir'])
        ->middleware('permission:admision.transformar.convertir')
        ->name('convertir');

    Route::delete('/{solicitud}', [SolicitudController::class, 'deshabilitar'])
        ->middleware('permission:admision.solicitudes.deshabilitar|admision.bandeja_profesional.deshabilitar')
        ->name('deshabilitar');
});


// Rutas de Perfil (Breeze)
Route::middleware(['auth', 'forzar.cambio.contrasena'])->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Grupo de Rutas Administrativas
Route::middleware(['auth', 'verified', 'forzar.cambio.contrasena'])->prefix('admin')->name('admin.')->group(function () {

    // --------------------------------------------------------
    // Seguridad: Perfiles, Módulos y Permisos
    // --------------------------------------------------------
    Route::prefix('seguridad')->group(function () {

        // --- Perfiles ---
        Route::get('/perfiles', [PerfilController::class, 'ver'])
            ->middleware('permission:perfiles.perfiles.ver')
            ->name('perfiles.ver');
        Route::post('/perfiles', [PerfilController::class, 'crear'])
            ->middleware('permission:perfiles.perfiles.crear')
            ->name('perfiles.crear');
        Route::put('/perfiles/{perfil}', [PerfilController::class, 'editar'])
            ->middleware('permission:perfiles.perfiles.editar')
            ->name('perfiles.editar');
        Route::delete('/perfiles/{perfil}', [PerfilController::class, 'deshabilitar'])
            ->middleware('permission:perfiles.perfiles.deshabilitar')
            ->name('perfiles.deshabilitar');
        Route::patch('/perfiles/{perfil}/reactivar', [PerfilController::class, 'reactivar'])
            ->middleware('permission:perfiles.perfiles.deshabilitar')
            ->name('perfiles.reactivar');

        // --- Gestión de Permisos ---
        Route::get('/perfiles/{perfil}/permisos', [PerfilController::class, 'obtenerPermisos'])
            ->middleware('permission:perfiles.configurar_permisos.ver')
            ->name('perfiles.permisos');
        Route::put('/perfiles/{perfil}/permisos', [PerfilController::class, 'guardarPermisos'])
            ->middleware('permission:perfiles.configurar_permisos.editar')
            ->name('perfiles.permisos.update');

        // --- Módulos ---
        Route::get('/modulos', [ModuloController::class, 'ver'])
            ->middleware('permission:perfiles.modulos.ver')
            ->name('modulos.ver');
        Route::post('/modulos', [ModuloController::class, 'crear'])
            ->middleware('permission:perfiles.modulos.crear')
            ->name('modulos.crear');
        Route::put('/modulos/{modulo}', [ModuloController::class, 'editar'])
            ->middleware('permission:perfiles.modulos.editar')
            ->name('modulos.editar');
        Route::delete('/modulos/{modulo}', [ModuloController::class, 'deshabilitar'])
            ->middleware('permission:perfiles.modulos.deshabilitar')
            ->name('modulos.deshabilitar');
    });

    // --------------------------------------------------------
    // Gestión de Usuarios
    // --------------------------------------------------------
    Route::prefix('usuarios')->group(function () {
        Route::get('/', [UserController::class, 'ver'])
            ->middleware('permission:usuarios.usuarios.ver')
            ->name('usuarios.ver');
        Route::post('/', [UserController::class, 'crear'])
            ->middleware('permission:usuarios.usuarios.crear')
            ->name('usuarios.crear');
        Route::put('/{usuario}', [UserController::class, 'editar'])
            ->middleware('permission:usuarios.usuarios.editar')
            ->name('usuarios.editar');
        Route::match(['put', 'patch'], '/{usuario}/estado', [UserController::class, 'cambiarEstado'])
            ->middleware('permission:usuarios.usuarios.editar')
            ->name('usuarios.cambiar_estado');

        // --- Asignar Perfiles ---
        Route::put('/{usuario}/perfiles', [UserController::class, 'asignarPerfiles'])
            ->middleware('permission:perfiles.asignar_usuarios.editar')
            ->name('usuarios.perfiles.actualizar');
    });
});

// Grupo de Rutas del Dashboard (Módulos Operativos)
Route::middleware(['auth', 'verified', 'forzar.cambio.contrasena'])->prefix('dashboard')->name('dashboard.')->group(function () {
    // --------------------------------------------------------
    // Gestión de Sedes Provinciales
    // --------------------------------------------------------
    Route::prefix('sedes')->group(function () {
        Route::get('/', [SedesController::class, 'ver'])
            ->middleware('permission:sedes.sedes.ver')
            ->name('sedes.ver');

        Route::post('/', [SedesController::class, 'crear'])
            ->middleware('permission:sedes.sedes.crear')
            ->name('sedes.crear');

        Route::put('/{sede}', [SedesController::class, 'editar'])
            ->middleware('permission:sedes.sedes.editar')
            ->name('sedes.editar');

        Route::delete('/{sede}', [SedesController::class, 'deshabilitar'])
            ->middleware('permission:sedes.sedes.deshabilitar')
            ->name('sedes.deshabilitar');

        Route::patch('/{sede}/activar', [SedesController::class, 'activar'])
            ->middleware('permission:sedes.sedes.activar')
            ->name('sedes.activar');

        // --- Vincular Profesionales ---
        Route::post('/{sede}/asociar', [SedesController::class, 'asociar'])
            ->middleware('permission:sedes.vincular.asociar')
            ->name('sedes.asociar');
    });

    // --------------------------------------------------------
    // Gestión de Áreas Técnicas
    // --------------------------------------------------------
    Route::prefix('areas')->group(function () {
        Route::get('/', [AreaController::class, 'ver'])
            ->middleware('permission:areas.areas.ver')
            ->name('areas.ver');

        Route::post('/', [AreaController::class, 'crear'])
            ->middleware('permission:areas.areas.crear')
            ->name('areas.crear');

        Route::put('/{area}', [AreaController::class, 'editar'])
            ->middleware('permission:areas.areas.editar')
            ->name('areas.editar');

        Route::delete('/{area}', [AreaController::class, 'deshabilitar'])
            ->middleware('permission:areas.areas.deshabilitar')
            ->name('areas.deshabilitar');

        Route::patch('/{area}/activar', [AreaController::class, 'activar'])
            ->middleware('permission:areas.areas.activar')
            ->name('areas.activar');

        // --- Vincular Catálogos ---
        Route::post('/{area}/asociar', [AreaController::class, 'asociar'])
            ->middleware('permission:areas.integracion.asociar')
            ->name('areas.asociar');
    });

    // --------------------------------------------------------
    // Profesionales (Autogestión RF-14) y Perfil Profesional (RF-13.1)
    // --------------------------------------------------------
    Route::prefix('profesionales')->group(function () {
        Route::get('/', [ProfesionalesController::class, 'editar'])
            ->name('profesionales.editar');

        Route::match(['post', 'put', 'patch'], '/', [ProfesionalesController::class, 'actualizar'])
            ->name('profesionales.actualizar');

        Route::get('/perfil', [PerfilProfesionalController::class, 'inicio'])
            ->middleware('permission:profesionales.perfil.ver')
            ->name('profesionales.perfil.inicio');

        Route::match(['post', 'put', 'patch'], '/perfil', [PerfilProfesionalController::class, 'actualizar'])
            ->middleware('permission:profesionales.perfil.editar')
            ->name('profesionales.perfil.actualizar');
    });
});


require __DIR__ . '/auth.php';
