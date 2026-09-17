<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Funcionalidad extends Model
{
    use HasFactory;

    protected $table = 'funcionalidades';
    public $timestamps = false;

    protected $fillable = [
        'modulo_id',
        'nombre',
        'clave_permiso'
    ];

    public function modulo()
    {
        return $this->belongsTo(Modulo::class, 'modulo_id');
    }

    public function perfiles()
    {
        return $this->belongsToMany(Perfil::class, 'perfil_funcionalidad', 'funcionalidad_id', 'perfil_id');
    }
}