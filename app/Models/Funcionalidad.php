<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Funcionalidad extends Model
{
    protected $table = 'funcionalidad';
    protected $primaryKey = 'id_funcionalidad';
    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'codigo',
        'descripcion',
        'estado'
    ];

    public function permisos()
    {
        return $this->belongsToMany(Permiso::class, 'funcionalidad_permiso', 'id_funcionalidad', 'id_permiso');
    }

    public function modulos()
    {
        return $this->belongsToMany(Modulo::class, 'modulo_funcionalidad', 'id_funcionalidad', 'id_modulo');
    }
}