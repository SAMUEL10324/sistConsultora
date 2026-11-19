<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PerfilProfesional extends Model
{
    use HasFactory;

    protected $table = 'perfil_profesional';

    protected $fillable = [
        'user_id',
        'foto_url',
        'descripcion',
        'servicios_ofrecidos',
        'experiencia_cronologica',
        'activo',
    ];

    protected $casts = [
        'experiencia_cronologica' => 'array',
        'activo' => 'boolean',
    ];

    public function scopeActivos($query)
    {
        return $query->where('activo', true);
    }

    public function usuario()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
