<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SolicitudContacto extends Model
{
    use HasFactory;

    protected $table = 'solicitudes_contacto';

    public $timestamps = false;

    protected $fillable = [
        'nombre',
        'apellido',
        'cuit_cuil',
        'telefono',
        'correo',
        'servicio_interes',
        'motivo_consulta',
        'estado',
        'prioridad',
        'fecha_solicitud',
    ];

    protected static function booted(): void
    {
        static::saving(function ($model) {
            if ($model->apellido === null) {
                $model->apellido = '';
            }
        });
    }

    protected function casts(): array
    {
        return [
            'fecha_solicitud' => 'datetime',
        ];
    }

    /**
     * Accesor para el código formateado (ej. SOL-0024)
     */
    public function getCodigoAttribute(): string
    {
        return 'SOL-'.str_pad((string) $this->id, 4, '0', STR_PAD_LEFT);
    }

    /**
     * Nombre completo
     */
    public function getNombreCompletoAttribute(): string
    {
        return trim($this->nombre.' '.($this->apellido ?? ''));
    }

    /**
     * Transforma el modelo a la estructura esperada por el Tablero Kanban y Tabla
     */
    public function toKanbanArray(): array
    {
        return [
            'id' => $this->id,
            'codigo' => $this->codigo,
            'nombre' => $this->nombre_completo,
            'prioridad' => strtoupper($this->prioridad ?? 'MEDIA'),
            'servicio' => $this->servicio_interes ?: 'Asesoría General',
            'cuit' => $this->cuit_cuil ?: 'S/D',
            'fecha' => $this->fecha_solicitud ? $this->fecha_solicitud->format('d/m/Y') : now()->format('d/m/Y'),
            'estado' => $this->estado ?: 'nuevas',
            'email' => $this->correo,
            'telefono' => $this->telefono,
            'mensaje' => $this->motivo_consulta,
        ];
    }
}
