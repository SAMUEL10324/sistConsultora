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
        'area',
        'area_id',
        'sede',
        'profesional_asignado_id',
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
     * Relación con el área técnica asignada
     */
    public function areaRelacion()
    {
        return $this->belongsTo(Area::class, 'area_id');
    }

    /**
     * Relación con el profesional asignado
     */
    public function profesionalAsignado()
    {
        return $this->belongsTo(User::class, 'profesional_asignado_id');
    }

    /**
     * Transforma el modelo a la estructura esperada por la Tabla Maestra de Gestión
     */
    public function toTablaArray(): array
    {
        return [
            'id' => $this->id,
            'codigo' => $this->codigo,
            'nombre' => $this->nombre_completo,
            'prioridad' => strtoupper($this->prioridad ?? 'MEDIA'),
            'servicio' => $this->servicio_interes ?: 'Asesoría General',
            'area' => $this->area ?: ($this->areaRelacion?->nombre ?: 'Área General'),
            'area_id' => $this->area_id,
            'sede' => $this->sede ?: 'Sede Central (Posadas)',
            'cuit' => $this->cuit_cuil ?: 'S/D',
            'fecha' => $this->fecha_solicitud ? $this->fecha_solicitud->format('d/m/Y') : now()->format('d/m/Y'),
            'fecha_raw' => $this->fecha_solicitud ? $this->fecha_solicitud->format('Y-m-d') : now()->format('Y-m-d'),
            'estado' => $this->estado ?: 'nuevas',
            'email' => $this->correo,
            'telefono' => $this->telefono,
            'mensaje' => $this->motivo_consulta,
            'profesional_asignado_id' => $this->profesional_asignado_id,
            'profesional_asignado' => $this->profesionalAsignado ? [
                'id' => $this->profesionalAsignado->id,
                'nombre' => trim($this->profesionalAsignado->name.' '.($this->profesionalAsignado->apellido ?? '')),
                'email' => $this->profesionalAsignado->email,
                'matricula' => $this->profesionalAsignado->matricula,
            ] : null,
        ];
    }

    /**
     * Compatibilidad hacia atrás
     */
    public function toKanbanArray(): array
    {
        return $this->toTablaArray();
    }
}
