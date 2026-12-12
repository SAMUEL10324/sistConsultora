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
        'activo', // Controla el toggle "Perfil Público: Visible en la web"
    ];

    protected $casts = [
        'experiencia_cronologica' => 'array',
        'activo' => 'boolean',
    ];

    /**
     * Filtra los perfiles visibles en la web pública (toggle encendido,
     * usuario activo en el sistema y con área técnica activa asignada).
     */
    public function scopePublicos($query)
    {
        return $query->where('activo', true)
            ->whereHas('usuario', function ($q) {
                $q->where('estado', true)
                    ->whereNotNull('area_id')
                    ->whereHas('area', function ($areaQ) {
                        $areaQ->where('estado', true);
                    });
            });
    }

    public function scopeActivos($query)
    {
        return $query->where('activo', true);
    }

    public function usuario()
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
