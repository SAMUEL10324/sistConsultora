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
        'celular',
        'matricula',
        'estado',
        'require_password_change',
        'perfil_id',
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

    public function perfil()
    {
        return $this->belongsTo(Perfil::class, 'perfil_id');
    }

    public function area()
    {
        return $this->belongsTo(Area::class, 'area_id');
    }

    public function sede()
    {
        return $this->belongsTo(Sede::class, 'sede_id');
    }

    // Verifica si el usuario tiene un permiso específico (RF-2.9)
    public function tienePermiso($clave_permiso)
    {
        if (!$this->perfil || !$this->estado) {
            return false;
        }

        return $this->perfil->funcionalidades()->where('clave_permiso', $clave_permiso)->exists();
    }
}
