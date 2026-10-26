<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Area extends Model
{
    use HasFactory;

    protected $table = 'areas';
    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'descripcion',
        'estado',
        'icono'
    ];

    // Relación: Un área técnica tiene muchos profesionales
    public function usuarios()
    {
        return $this->hasMany(User::class, 'area_id');
    }
}
