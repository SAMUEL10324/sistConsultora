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

    // Relación: Un perfil tiene muchos usuarios asignados
    public function usuarios()
    {
        return $this->hasMany(User::class, 'perfil_id');
    }

    // Relación Muchos a Muchos: Un perfil tiene muchas funcionalidades (permisos)
    public function funcionalidades()
    {
        return $this->belongsToMany(Funcionalidad::class, 'perfil_funcionalidad', 'perfil_id', 'funcionalidad_id');
    }
}
