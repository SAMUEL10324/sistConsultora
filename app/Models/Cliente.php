<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cliente extends Model
{
    use HasFactory;

    protected $table = 'clientes';

    public $timestamps = false;

    protected $fillable = [
        'razon_social',
        'cuit',
        'regimen_fiscal',
        'estado',
        'motivo_baja',
        'profesional_asignado_id',
        'fecha_alta',
    ];

    protected function casts(): array
    {
        return [
            'fecha_alta' => 'datetime',
        ];
    }

    public function profesionalAsignado()
    {
        return $this->belongsTo(User::class, 'profesional_asignado_id');
    }
}
