import React from 'react';
import { 
    Clock, 
    CheckCircle2, 
    AlertCircle, 
    Eye, 
    Send, 
    ShieldCheck, 
    Sparkles, 
    CheckCheck,
    RotateCcw
} from 'lucide-react';

export default function BannerEstadoValidacion({
    estadoAprobacion, // 'aprobado' | 'pendiente' | 'borrador'
    tieneCambiosSinGuardar,
    ultimaActualizacion,
    onGuardarYSolicitarAprobacion,
    onSimularAprobacionTitular,
    onAbrirVistaPrevia,
    onRestablecer
}) {
    // Configuración visual según estado
    const configEstado = {
        aprobado: {
            badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
            icon: CheckCircle2,
            iconClass: 'text-emerald-600',
            label: 'Publicado y Validado por el Titular',
            sublabel: 'Sus datos curriculares están activos y visibles en el Directorio Público.',
            bannerBg: 'bg-emerald-50/60 border-emerald-200'
        },
        pendiente: {
            badgeClass: 'bg-amber-100 text-amber-800 border-amber-300 animate-pulse',
            icon: Clock,
            iconClass: 'text-amber-600',
            label: 'Pendiente de Aprobación por el Titular (RF-14.4)',
            sublabel: 'Cambios en revisión directiva. La web pública mantiene visible la versión aprobada anterior.',
            bannerBg: 'bg-amber-50/80 border-amber-200'
        },
        borrador: {
            badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
            icon: AlertCircle,
            iconClass: 'text-blue-600',
            label: 'Modificaciones en Edición / Borrador',
            sublabel: 'Tiene cambios curriculares locales sin enviar al Titular para validación.',
            bannerBg: 'bg-blue-50/60 border-blue-200'
        }
    };

    const estadoActual = tieneCambiosSinGuardar ? 'borrador' : (configEstado[estadoAprobacion] ? estadoAprobacion : 'aprobado');
    const cfg = configEstado[estadoActual];
    const IconoEstado = cfg.icon;

    return (
        <div className={`p-5 rounded-2xl border ${cfg.bannerBg} shadow-xs transition-all duration-300 mb-6`}>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                
                {/* Lado izquierdo: Estado e Info */}
                <div className="flex items-start sm:items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-white shadow-xs border border-slate-200 shrink-0">
                        <IconoEstado className={`w-6 h-6 ${cfg.iconClass}`} />
                    </div>
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${cfg.badgeClass}`}>
                                <IconoEstado className="w-3.5 h-3.5" />
                                {cfg.label}
                            </span>

                            {ultimaActualizacion && (
                                <span className="text-xs text-slate-500 font-medium">
                                    • Última revisión: {ultimaActualizacion}
                                </span>
                            )}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl">
                            {cfg.sublabel}
                        </p>
                    </div>
                </div>

                {/* Lado derecho: Botones de Acción */}
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                    
                    {/* Botón Vista Previa */}
                    <button
                        type="button"
                        onClick={onAbrirVistaPrevia}
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 hover:border-slate-400 transition shadow-2xs cursor-pointer"
                        title="Ver cómo los visitantes ven su ficha en la landing page"
                    >
                        <Eye className="w-4 h-4 text-slate-500" />
                        <span>Vista Previa Pública</span>
                    </button>

                    {/* Botón Guardar y Solicitar Aprobación */}
                    <button
                        type="button"
                        onClick={onGuardarYSolicitarAprobacion}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-xl transition shadow-sm shadow-blue-500/20 cursor-pointer"
                    >
                        <Send className="w-4 h-4" />
                        <span>Solicitar Aprobación</span>
                    </button>

                    {/* Botón Simular Aprobación Directiva (Para testing / demo del flujo) */}
                    <button
                        type="button"
                        onClick={onSimularAprobacionTitular}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-100 hover:bg-emerald-200 border border-emerald-300 rounded-xl transition cursor-pointer"
                        title="Herramienta de simulación para validar el flujo completo de aprobación de inmediato"
                    >
                        <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="hidden sm:inline">Simular Aprobación (Demo)</span>
                        <span className="sm:hidden">Aprobar</span>
                    </button>
                </div>

            </div>
        </div>
    );
}
