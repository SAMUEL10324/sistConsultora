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
        'email',
        'director_id'
    ];

    // Relación: Una sede tiene muchos profesionales asignados
    public function usuarios()
    {
        return $this->hasMany(User::class, 'sede_id');
    }

    // Relación: Director asignado a la sede
    public function director()
    {
        return $this->belongsTo(User::class, 'director_id');
    }
}