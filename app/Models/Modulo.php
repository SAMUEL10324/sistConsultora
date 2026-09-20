<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Modulo extends Model
{
    use HasFactory;

    protected $table = 'modulos';
    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'descripcion',
        'estado'
    ];

    // Relación: Un módulo tiene varias funcionalidades/acciones
    public function funcionalidades()
    {
        return $this->belongsToMany(Funcionalidad::class, 'modulo_funcionalidad', 'id_modulo', 'id_funcionalidad');
    }
}