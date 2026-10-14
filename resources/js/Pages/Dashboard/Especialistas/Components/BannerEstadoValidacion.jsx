import React from 'react';
import { 
    Clock, 
    CheckCircle2, 
    AlertCircle, 
    Eye, 
    Send, 
    Save, 
    RotateCcw,
    AlertTriangle,
    FileText
} from 'lucide-react';

/**
 * Componente: BannerEstadoValidacion
 * Muestra el estado oficial de validación curricular del especialista y provee
 * acciones para enviar cambios a revisión del titular, guardar borrador
 * y previsualizar la ficha pública.
 */
export default function BannerEstadoValidacion({
    estadoAprobacion = 'aprobado', // 'aprobado' | 'pendiente' | 'borrador' | 'observado'
    tieneCambiosSinGuardar = false,
    fechaUltimaRevision = null,
    observacionesTitular = null,
    estaGuardando = false,
    onGuardarBorrador,
    onSolicitarAprobacion,
    onAbrirVistaPrevia,
    onDescartarCambios
}) {
    // Definición visual de cada estado institucional
    const configuracionEstados = {
        aprobado: {
            claseDistintivo: 'bg-emerald-100 text-emerald-800 border-emerald-300',
            Icono: CheckCircle2,
            claseIcono: 'text-emerald-600',
            titulo: 'Publicado y Validado por el Titular',
            descripcion: 'Su currículum profesional está certificado por la dirección y visible para el público en el directorio institucional.',
            fondoBanner: 'bg-emerald-50/70 border-emerald-200'
        },
        pendiente: {
            claseDistintivo: 'bg-amber-100 text-amber-800 border-amber-300',
            Icono: Clock,
            claseIcono: 'text-amber-600',
            titulo: 'En Revisión por el Titular',
            descripcion: 'Sus modificaciones curriculares fueron enviadas a la dirección titular. Mientras se validan, la web pública continúa mostrando la última versión aprobada.',
            fondoBanner: 'bg-amber-50/80 border-amber-200'
        },
        borrador: {
            claseDistintivo: 'bg-blue-100 text-blue-800 border-blue-300',
            Icono: FileText,
            claseIcono: 'text-blue-600',
            titulo: 'Modificaciones Locales en Edición',
            descripcion: 'Tiene cambios curriculares pendientes de envío. Recuerde solicitar aprobación para que sus datos sean validados y publicados.',
            fondoBanner: 'bg-blue-50/70 border-blue-200'
        },
        observado: {
            claseDistintivo: 'bg-rose-100 text-rose-800 border-rose-300',
            Icono: AlertTriangle,
            claseIcono: 'text-rose-600',
            titulo: 'Observaciones Registradas por el Titular',
            descripcion: 'El titular ha registrado comentarios sobre su postulación curricular. Por favor revise y ajuste la información antes de volver a enviar.',
            fondoBanner: 'bg-rose-50/80 border-rose-200'
        }
    };

    // Si hay modificaciones sin guardar en el cliente, se prioriza el aviso de borrador
    const estadoEfectivo = tieneCambiosSinGuardar 
        ? 'borrador' 
        : (configuracionEstados[estadoAprobacion] ? estadoAprobacion : 'aprobado');

    const config = configuracionEstados[estadoEfectivo];
    const IconoEstado = config.Icono;

    return (
        <div className={`p-5 rounded-2xl border ${config.fondoBanner} shadow-xs transition-all duration-300 mb-6`}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                
                {/* Indicador de Estado y Mensaje Explicativo */}
                <div className="flex items-start sm:items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-white shadow-xs border border-slate-200 shrink-0">
                        <IconoEstado className={`w-6 h-6 ${config.claseIcono}`} />
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${config.claseDistintivo}`}>
                                <IconoEstado className="w-3.5 h-3.5" />
                                {config.titulo}
                            </span>

                            {fechaUltimaRevision && (
                                <span className="text-xs text-slate-500 font-medium">
                                    • Última actualización: {fechaUltimaRevision}
                                </span>
                            )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                            {config.descripcion}
                        </p>

                        {/* Mensaje de observaciones del titular si existen */}
                        {observacionesTitular && estadoAprobacion === 'observado' && (
                            <div className="mt-2 p-2.5 rounded-lg bg-white/90 border border-rose-200 text-xs text-rose-800">
                                <strong>Observación directiva:</strong> {observacionesTitular}
                            </div>
                        )}
                    </div>
                </div>

                {/* Acciones Reales del Especialista */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    
                    {/* Botón Revertir Cambios si hay modificaciones locales */}
                    {tieneCambiosSinGuardar && onDescartarCambios && (
                        <button
                            type="button"
                            onClick={onDescartarCambios}
                            disabled={estaGuardando}
                            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition shadow-2xs cursor-pointer disabled:opacity-50"
                            title="Descartar las modificaciones realizadas y volver a la versión original"
                        >
                            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
                            <span>Descartar</span>
                        </button>
                    )}

                    {/* Botón Vista Previa Pública */}
                    <button
                        type="button"
                        onClick={onAbrirVistaPrevia}
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:border-slate-400 transition shadow-2xs cursor-pointer"
                        title="Ver cómo los visitantes visualizan su ficha en el directorio público"
                    >
                        <Eye className="w-4 h-4 text-slate-500" />
                        <span>Vista Previa</span>
                    </button>

                    {/* Botón Guardar Borrador */}
                    {onGuardarBorrador && (
                        <button
                            type="button"
                            onClick={onGuardarBorrador}
                            disabled={estaGuardando || !tieneCambiosSinGuardar}
                            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-xl transition shadow-2xs cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Guardar los cambios como borrador local sin remitir al titular aún"
                        >
                            <Save className="w-4 h-4 text-slate-500" />
                            <span>Guardar Borrador</span>
                        </button>
                    )}

                    {/* Botón Enviar para Aprobación */}
                    <button
                        type="button"
                        onClick={onSolicitarAprobacion}
                        disabled={estaGuardando}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition shadow-sm shadow-blue-500/20 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                        title="Enviar formalmente las modificaciones curriculares al Titular de la consultora"
                    >
                        <Send className="w-4 h-4" />
                        <span>{estaGuardando ? 'Enviando...' : 'Enviar para Aprobación'}</span>
                    </button>
                </div>

            </div>
        </div>
    );
}
