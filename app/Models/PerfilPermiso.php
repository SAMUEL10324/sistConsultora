<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PerfilPermiso extends Model
{
    protected $table = 'perfil_permiso';
    protected $primaryKey = 'id_perfil_permiso';
    public $timestamps = false;

    protected $fillable = [
        'id_perfil',
        'id_modulo',
        'id_funcionalidad',
        'id_permiso',
        'habilitado'
    ];

    public function perfil()
    {
        // El tercer parámetro es 'id' porque en tu tabla perfiles la PK es 'id'
        return $this->belongsTo(Perfil::class, 'id_perfil', 'id');
    }

    public function funcionalidad()
    {
        // El tercer parámetro es 'id' porque en tu tabla funcionalidades la PK es 'id'
        return $this->belongsTo(Funcionalidad::class, 'id_funcionalidad', 'id_funcionalidad');
    }

    public function permiso()
    {
        // Nota: Asegúrate de que en tu tabla 'permiso', la PK sea 'id_permiso'
        // Si tu tabla permiso también usa 'id' como PK, cambia el tercer parámetro a 'id'.
        return $this->belongsTo(Permiso::class, 'id_permiso', 'id_permiso');
    }
}
