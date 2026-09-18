<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\PerfilController;
use App\Http\Controllers\Admin\ModuloController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/nosotros', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/servicios', function () {
    return Inertia::render('Services');
})->name('services');

Route::get('/contacto', function () {
    return Inertia::render('Contact');
})->name('contact');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Admin Routes (Módulo de Seguridad, Perfiles y Permisos)
Route::middleware(['auth'])->prefix('admin')->name('admin.')->group(function () {
    // Usuarios
    Route::get('/usuarios', [UserController::class, 'index'])
        ->middleware('permission:ver_usuarios')
        ->name('usuarios.index');
    Route::post('/usuarios', [UserController::class, 'store'])
        ->middleware('permission:crear_usuario')
        ->name('usuarios.store');
    Route::patch('/usuarios/{user}/toggle-status', [UserController::class, 'toggleStatus'])
        ->middleware('permission:editar_usuario')
        ->name('usuarios.toggle-status');

    // Perfiles
    Route::get('/perfiles', [PerfilController::class, 'index'])
        ->middleware('permission:ver_perfiles')
        ->name('perfiles.index');
    Route::post('/perfiles', [PerfilController::class, 'store'])
        ->middleware('permission:crear_perfil')
        ->name('perfiles.store');
    Route::put('/perfiles/{perfil}', [PerfilController::class, 'update'])
        ->middleware('permission:editar_perfil')
        ->name('perfiles.update');
    Route::delete('/perfiles/{perfil}', [PerfilController::class, 'destroy'])
        ->middleware('permission:eliminar_perfil')
        ->name('perfiles.destroy');

    // Módulos
    Route::get('/modulos', [ModuloController::class, 'index'])
        ->middleware('permission:ver_modulos')
        ->name('modulos.index');
    Route::post('/modulos', [ModuloController::class, 'store'])
        ->middleware('permission:gestionar_modulos')
        ->name('modulos.store');
    Route::put('/modulos/{modulo}', [ModuloController::class, 'update'])
        ->middleware('permission:gestionar_modulos')
        ->name('modulos.update');
});

require __DIR__.'/auth.php';
