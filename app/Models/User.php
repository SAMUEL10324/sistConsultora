<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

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
        'estado',
        'require_password_change',
        'area_id',
        'sede_id'
    ];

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
}
