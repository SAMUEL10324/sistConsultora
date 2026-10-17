<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sede extends Model
{
    use HasFactory;

    protected $table = 'sedes';
    public $timestamps = false; // La tabla solo tiene created_at nativo en SQL

    protected $fillable = [
        'nombre',
        'direccion',
        'provincia',
        'pais',
        'latitud',
        'longitud',
        'telefono_contacto',
        'estado',
        'imagen_url',
        'email'
    ];

    // Relación: Una sede tiene muchos especialistas asignados
    public function usuarios()
    {
        return $this->hasMany(User::class, 'sede_id');
    }
}