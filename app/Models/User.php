<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Storage;
use App\Notifications\RestablecerClaveNotification;

class User extends Authenticatable
{
    use HasFactory, Notifiable;

    /**
     * Atributos que se pueden asignar masivamente.
     */
    protected $fillable = [
        'name',
        'apellido',
        'email',
        'password',
        'telefono',
        'matricula',
        'foto_perfil',
        'sobre_mi',
        'servicios_ofrecidos',
        'experiencia_profesional',
        'estado',
        'require_password_change',
        'area_id',
        'sede_id'
    ];

    /**
     * Atributos calculados adjuntos a la serialización del modelo.
     */
    protected $appends = [
        'foto_perfil_url',
    ];

    /**
     * Obtiene la URL pública de la fotografía de perfil si existe.
     */
    public function getFotoPerfilUrlAttribute(): ?string
    {
        if (empty($this->attributes['foto_perfil'])) {
            return null;
        }

        $path = $this->attributes['foto_perfil'];

        if (str_starts_with($path, 'http://') || str_starts_with($path, 'https://') || str_starts_with($path, '/')) {
            return $path;
        }

        return Storage::disk('public')->url($path);
    }

    /**
     * Atributos que deben permanecer ocultos (como la clave).
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Casteos de tipos de datos.
     */
    protected function casts(): array
    {
        return [
            'password' => 'hashed',
            'estado' => 'boolean',
            'require_password_change' => 'boolean',
        ];
    }

    // --- RELACIONES ---

    // Relación Muchos a Muchos: Un usuario puede tener múltiples perfiles
    public function perfiles()
    {
        return $this->belongsToMany(Perfil::class, 'usuario_perfil', 'id_user', 'id_perfil')
            ->withPivot('estado', 'asignado_en');
    }

    public function area()
    {
        return $this->belongsTo(Area::class, 'area_id');
    }

    public function sede()
    {
        return $this->belongsTo(Sede::class, 'sede_id');
    }

    public function perfilProfesional(): HasOne
    {
        return $this->hasOne(PerfilProfesional::class, 'user_id');
    }

    // Verifica si el usuario tiene un permiso específico cruzando perfiles activos
    public function tienePermiso($codigoFuncionalidad, $codigoPermiso = null)
    {
        // Si viene como "seguridad.perfiles.ver"
        if ($codigoPermiso === null) {
            $partes = explode('.', $codigoFuncionalidad);
            if (count($partes) >= 2) {
                $codigoPermiso = array_pop($partes);
                $codigoFuncionalidad = implode('.', $partes);
            }
        }

        if (!$this->estado) {
            return false;
        }

        return $this->perfiles()
            ->where('perfiles.estado', true) // El perfil debe estar activo
            ->wherePivot('estado', true)     // La asignación usuario-perfil debe estar activa
            ->whereHas('perfilPermisos', function ($query) use ($codigoFuncionalidad, $codigoPermiso) {
                $query->where('habilitado', true) // El permiso debe estar habilitado en la matriz
                    ->whereHas('funcionalidad', function ($q) use ($codigoFuncionalidad) {
                        $q->where('codigo', $codigoFuncionalidad);
                    })
                    ->whereHas('permiso', function ($q) use ($codigoPermiso) {
                        $q->where('codigo', $codigoPermiso);
                    });
            })->exists();
    }

    /**
     * Envía la notificación corporativa de restablecimiento de contraseña.
     */
    public function sendPasswordResetNotification($token)
    {
        $this->notify(new RestablecerClaveNotification($token));
    }
}
