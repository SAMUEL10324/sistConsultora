import React, { useState, useRef, useEffect } from 'react';
import { 
    LayoutGrid, 
    User, 
    Calendar, 
    Phone, 
    Check, 
    Sparkles, 
    MoreHorizontal, 
    ExternalLink, 
    CheckCircle2, 
    Clock,
    UserCheck,
    Trash2
} from 'lucide-react';

export default function KanbanCard({ 
    solicitud, 
    onMarcarRevisada = () => {}, 
    onConvertir = () => {}, 
    onVerDetalle = () => {},
    onEliminar = () => {}
}) {
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Determinar estilo de prioridad
    const getPrioridadMeta = (prioridad) => {
        const p = (prioridad || '').toUpperCase();
        if (p === 'ALTA') {
            return {
                dotColor: 'bg-red-500',
                textColor: 'text-red-600',
                label: 'ALTA'
            };
        }
        if (p === 'BAJA') {
            return {
                dotColor: 'bg-emerald-500',
                textColor: 'text-emerald-600',
                label: 'BAJA'
            };
        }
        return {
            dotColor: 'bg-amber-500',
            textColor: 'text-amber-600',
            label: 'MEDIA'
        };
    };

    const prioridadMeta = getPrioridadMeta(solicitud.prioridad);

    return (
        <div className="bg-white rounded-xl p-3.5 sm:p-4 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-slate-300 transition-all duration-200 relative group flex flex-col justify-between">
            {/* Cabecera de la Tarjeta */}
            <div>
                <div className="flex items-start justify-between gap-2">
                    <h4 
                        onClick={() => onVerDetalle(solicitud)}
                        className="text-sm font-bold text-slate-900 group-hover:text-blue-600 cursor-pointer transition-colors leading-snug truncate"
                        title={solicitud.nombre}
                    >
                        {solicitud.nombre}
                    </h4>

                    {/* Menú de opciones */}
                    <div className="relative shrink-0" ref={menuRef}>
                        <button
                            type="button"
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="p-1 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                            aria-label="Opciones"
                        >
                            <MoreHorizontal className="w-4 h-4" />
                        </button>

                        {menuOpen && (
                            <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl shadow-xl border border-gray-100 py-1.5 z-20 text-xs font-medium text-gray-700 animate-in fade-in zoom-in-95">
                                <button
                                    type="button"
                                    onClick={() => { setMenuOpen(false); onVerDetalle(solicitud); }}
                                    className="w-full px-3 py-2 text-left hover:bg-gray-50 flex items-center gap-2"
                                >
                                    <ExternalLink className="w-3.5 h-3.5 text-gray-400" />
                                    Ver expediente
                                </button>
                                {solicitud.estado === 'nuevas' && (
                                    <button
                                        type="button"
                                        onClick={() => { setMenuOpen(false); onMarcarRevisada(solicitud.id); }}
                                        className="w-full px-3 py-2 text-left hover:bg-blue-50 text-blue-600 flex items-center gap-2"
                                    >
                                        <Check className="w-3.5 h-3.5" />
                                        Mover a Revisión
                                    </button>
                                )}
                                {solicitud.estado !== 'convertidas' && (
                                    <button
                                        type="button"
                                        onClick={() => { setMenuOpen(false); onConvertir(solicitud); }}
                                        className="w-full px-3 py-2 text-left hover:bg-amber-50 text-amber-700 flex items-center gap-2"
                                    >
                                        <UserCheck className="w-3.5 h-3.5" />
                                        Convertir a cliente
                                    </button>
                                )}
                                <div className="border-t border-gray-100 my-1"></div>
                                <button
                                    type="button"
                                    onClick={() => { setMenuOpen(false); onEliminar(solicitud.id); }}
                                    className="w-full px-3 py-1.5 text-left hover:bg-red-50 text-red-600 flex items-center gap-2"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    Descartar
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Fila de ID y Prioridad (Sin font-mono para tipografía limpia) */}
                <div className="flex items-center gap-1.5 mt-0.5 mb-2.5 text-xs text-slate-400 font-medium">
                    <span>ID: {solicitud.codigo || `SOL-${solicitud.id}`}</span>
                    <span className="text-slate-300">•</span>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${prioridadMeta.textColor}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${prioridadMeta.dotColor}`}></span>
                        {prioridadMeta.label}
                    </span>
                </div>

                {/* Bloque de Información del Prospecto */}
                <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                    <div className="flex items-center gap-2">
                        <LayoutGrid className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">{solicitud.servicio || 'Asesoría General'}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span className="truncate">CUIT: {solicitud.cuit || 'S/D'}</span>
                    </div>

                    <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>Solicitado: {solicitud.fecha}</span>
                    </div>
                </div>
            </div>

            {/* Botones de Acción Rápida Inferiores */}
            <div className="mt-3.5 pt-2.5 flex items-center gap-1.5">
                {/* Botón Marcar Revisada (solo visible en Nuevas Solicitudes) */}
                {solicitud.estado === 'nuevas' && (
                    <button
                        type="button"
                        onClick={() => onMarcarRevisada(solicitud.id)}
                        className="flex-1 py-1.5 px-2 rounded-lg bg-blue-50/90 hover:bg-blue-100 text-blue-700 text-xs font-semibold flex items-center justify-center gap-1 transition-colors whitespace-nowrap"
                        title="Pasar a En Revisión"
                    >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Marcar Revisada</span>
                    </button>
                )}

                {/* Botón de Contacto / Teléfono */}
                <button
                    type="button"
                    onClick={() => onVerDetalle(solicitud)}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-500 hover:text-slate-700 shrink-0 transition-colors"
                    title={`Contactar: ${solicitud.telefono || 'Sin teléfono'}`}
                >
                    <Phone className="w-3.5 h-3.5" />
                </button>

                {/* Botón Convertir en Oro/Ámbar */}
                {solicitud.estado !== 'convertidas' ? (
                    <button
                        type="button"
                        onClick={() => onConvertir(solicitud)}
                        className={`
                            py-1.5 px-2.5 rounded-lg bg-[#d49b28] hover:bg-[#bd871f] text-white text-xs font-semibold flex items-center justify-center gap-1 shadow-xs transition-all whitespace-nowrap
                            ${solicitud.estado === 'en_revision' ? 'flex-1' : ''}
                        `}
                        title="Transformar en cliente de SEJ Consultora"
                    >
                        <Sparkles className="w-3 h-3 text-white/90" />
                        <span>Convertir</span>
                    </button>
                ) : (
                    <div className="flex-1 py-1.5 px-3 bg-emerald-50 border border-emerald-200/80 text-emerald-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>Convertido</span>
                    </div>
                )}
            </div>
        </div>
    );
}
