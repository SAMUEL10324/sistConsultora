<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Perfil extends Model
{
    use HasFactory;

    protected $table = 'perfiles';
    public $timestamps = false; // Como no le pusimos created_at en SQL a esta tabla

    protected $fillable = [
        'nombre',
        'descripcion',
        'estado'
    ];

    // Relación: Un perfil tiene muchos usuarios asignados mediante tabla pivote
    public function usuarios()
    {
        return $this->belongsToMany(User::class, 'usuario_perfil', 'id_perfil', 'id_user')
                    ->withPivot('estado', 'asignado_en');
    }

    // Relación Muchos a Muchos: Un perfil tiene muchos permisos en distintas funcionalidades
    public function perfilPermisos()
    {
        return $this->hasMany(PerfilPermiso::class, 'id_perfil', 'id');
    }
}
