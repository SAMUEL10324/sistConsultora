import React, { useState } from 'react';
import { 
    Calendar, 
    User, 
    Sparkles, 
    Check, 
    Eye, 
    CheckCircle2, 
    Clock, 
    Phone, 
    Mail,
    Copy, 
    Building2, 
    UserCheck, 
    Trash2, 
    Briefcase,
    Tag
} from 'lucide-react';
import Tooltip from '@/Components/Tooltip';

export default function TarjetasSolicitudes({
    solicitudes = [],
    permisos = { editar: false, deshabilitar: false, derivar: false, convertir: false },
    bandejaActiva = 'general',
    hayFiltrosActivos = false,
    onMarcarRevisada = () => {},
    onEnviarCorreo = () => {},
    onDerivar = () => {},
    onConvertir = () => {},
    onVerDetalle = () => {},
    onEliminar = () => {}
}) {
    const [cuitCopiado, setCuitCopiado] = useState(null);
    const puedeEditar = Boolean(permisos?.editar);
    const puedeDeshabilitar = Boolean(permisos?.deshabilitar);
    const puedeDerivar = Boolean(permisos?.derivar);
    const puedeConvertir = Boolean(permisos?.convertir);
    const esBandejaPersonal = bandejaActiva === 'personal';
    const esPersonalVacia = esBandejaPersonal && !hayFiltrosActivos;

    const copiarAlPortapapeles = (texto, id) => {
        if (!texto || texto === 'S/D') return;
        navigator.clipboard?.writeText(texto);
        setCuitCopiado(id);
        setTimeout(() => setCuitCopiado(null), 2000);
    };

    const getPrioridadBadge = (prioridad) => {
        const p = (prioridad || '').toUpperCase();
        if (p === 'ALTA') {
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Alta
                </span>
            );
        }
        if (p === 'BAJA') {
            return (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Baja
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Media
            </span>
        );
    };

    const getEstadoBadge = (estado) => {
        switch (estado) {
            case 'nuevas':
                return (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                        <Clock className="w-3 h-3 text-blue-600" />
                        <span>Nueva</span>
                    </span>
                );
            case 'en_revision':
                return (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-pulse"></span>
                        <span>En Revisión</span>
                    </span>
                );
            case 'respondidas':
                return (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                        <Mail className="w-3 h-3 text-teal-600" />
                        <span>Respondida</span>
                    </span>
                );
            case 'convertidas':
                return (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Convertida</span>
                    </span>
                );
            default:
                return (
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-semibold">
                        {estado}
                    </span>
                );
        }
    };

    const getAreaBadge = (area) => {
        const a = (area || '').toLowerCase();
        let colorClases = 'bg-slate-100 text-slate-700 border-slate-200';
        if (a.includes('contable') || a.includes('tributaria')) {
            colorClases = 'bg-blue-50 text-blue-800 border-blue-200';
        } else if (a.includes('jurídica') || a.includes('legal')) {
            colorClases = 'bg-indigo-50 text-indigo-800 border-indigo-200';
        } else if (a.includes('gestoría') || a.includes('habilit')) {
            colorClases = 'bg-teal-50 text-teal-800 border-teal-200';
        } else if (a.includes('auditor')) {
            colorClases = 'bg-cyan-50 text-cyan-800 border-cyan-200';
        }

        return (
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${colorClases}`}>
                {area || 'General'}
            </span>
        );
    };

    if (solicitudes.length === 0) {
        return (
            <div className="bg-white rounded-2xl border border-gray-200/90 p-14 text-center shadow-sm">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-3.5 border ${
                    esPersonalVacia
                        ? 'bg-[#0B192C]/5 text-[#0B192C] border-[#0B192C]/15'
                        : 'bg-slate-100 text-slate-400 border-slate-200'
                }`}>
                    {esPersonalVacia ? <Mail className="w-6 h-6 text-[#b5811c]" /> : <Briefcase className="w-6 h-6" />}
                </div>
                <h4 className="text-sm font-bold text-slate-900 mb-1">
                    {esPersonalVacia
                        ? 'Todavía no recibiste consultas directas'
                        : 'No se encontraron solicitudes'}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
                    {esPersonalVacia
                        ? 'Cuando un visitante te contacte desde tu perfil en Servicios y Profesionales, o cuando te deriven una consulta, aparecerá aquí automáticamente.'
                        : 'No hay registros que coincidan con los criterios de búsqueda y filtros seleccionados. Intente restablecer los filtros.'}
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Grid de Tarjetas */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {solicitudes.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white rounded-2xl border border-gray-200/90 p-4 sm:p-5 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all duration-200 flex flex-col justify-between group"
                    >
                        {/* Cabecera de la Tarjeta */}
                        <div>
                            <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-100">
                                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                                    <span>{item.fecha}</span>
                                </div>
                                <div>
                                    {getPrioridadBadge(item.prioridad)}
                                </div>
                            </div>

                            {/* Información del Cliente */}
                            <div className="pt-3.5 flex items-start gap-3">
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-300 flex items-center justify-center text-xs font-bold text-slate-700 shrink-0 shadow-2xs mt-0.5">
                                    {item.nombre ? item.nombre.charAt(0).toUpperCase() : 'S'}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <button
                                        type="button"
                                        onClick={() => onVerDetalle(item)}
                                        className="font-bold text-sm text-gray-900 group-hover:text-blue-600 transition-colors text-left truncate block w-full leading-tight"
                                        title={item.nombre}
                                    >
                                        {item.nombre}
                                    </button>
                                    <p className="text-xs text-gray-400 font-normal truncate mt-0.5">
                                        {item.email || item.telefono || 'Sin datos de contacto'}
                                    </p>
                                </div>
                            </div>

                            {/* Datos Clave: CUIT, Servicio y Área */}
                            <div className="mt-4 space-y-2 bg-slate-50/70 p-3 rounded-xl border border-slate-100 text-xs">
                                {/* CUIT */}
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-500 font-medium">CUIT/CUIL:</span>
                                    <div className="flex items-center gap-1.5">
                                        <span className="font-mono font-semibold text-gray-800">
                                            {item.cuit || 'S/D'}
                                        </span>
                                        {item.cuit && item.cuit !== 'S/D' && (
                                            <Tooltip text={cuitCopiado === item.id ? 'CUIT/CUIL copiado al portapapeles.' : 'Copiar CUIT/CUIL al portapapeles.'} position="top">
                                                <button
                                                    type="button"
                                                    onClick={() => copiarAlPortapapeles(item.cuit, item.id)}
                                                    className="p-1 text-gray-400 hover:text-blue-600 rounded transition-colors"
                                                >
                                                    <Copy className="w-3 h-3" />
                                                </button>
                                            </Tooltip>
                                        )}
                                    </div>
                                </div>

                                {/* Servicio */}
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-500 font-medium">Servicio:</span>
                                    <span className="font-bold text-gray-800 truncate max-w-[170px]" title={item.servicio}>
                                        {item.servicio}
                                    </span>
                                </div>

                                {/* Área (solo en Bandeja General) */}
                                {!esBandejaPersonal && (
                                    <div className="flex items-center justify-between pt-1 border-t border-gray-200/50">
                                        <span className="text-gray-500 font-medium">Área:</span>
                                        <div>{getAreaBadge(item.area)}</div>
                                    </div>
                                )}

                                {/* Profesional asignado si existe */}
                                <div className="flex items-center justify-between pt-1 border-t border-gray-200/50">
                                    <span className="text-gray-500 font-medium flex items-center gap-1">
                                        <UserCheck className="w-3 h-3 text-gray-400" />
                                        Profesional:
                                    </span>
                                    {item.profesional_asignado ? (
                                        <span className="font-semibold text-blue-700 truncate max-w-[150px]">
                                            {item.profesional_asignado.nombre}
                                        </span>
                                    ) : (
                                        <span className="text-gray-400 italic text-[11px]">
                                            Sin asignar
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Estado de la Solicitud */}
                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                                    Estado:
                                </span>
                                <div>
                                    {getEstadoBadge(item.estado)}
                                </div>
                            </div>
                        </div>

                        {/* Footer de Acciones Rápidas */}
                        <div className="pt-3.5 mt-3.5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                {/* Botón: Marcar Revisada (si es 'nuevas') o Redactar Correo (una vez revisada) */}
                                {puedeEditar && item.estado === 'nuevas' && (
                                    <Tooltip text="Marcar solicitud como revisada para iniciar seguimiento." position="top">
                                        <button
                                            type="button"
                                            onClick={() => onMarcarRevisada(item.id)}
                                            className="px-2 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs font-bold flex items-center gap-1 border border-blue-200 transition-all shadow-2xs"
                                        >
                                            <Check className="w-3.5 h-3.5" />
                                            <span>Revisar</span>
                                        </button>
                                    </Tooltip>
                                )}

                                {puedeEditar && item.estado !== 'nuevas' && item.email && (
                                    <Tooltip text={`Redactar y enviar correo de respuesta a ${item.email}.`} position="top">
                                        <button
                                            type="button"
                                            onClick={() => onEnviarCorreo(item)}
                                            className="px-2 py-1.5 rounded-lg bg-[#0B192C]/5 hover:bg-[#0B192C] text-[#0B192C] hover:text-white text-xs font-bold flex items-center gap-1 border border-[#0B192C]/20 transition-all shadow-2xs cursor-pointer"
                                        >
                                            <Mail className="w-3.5 h-3.5" />
                                            <span>Correo</span>
                                        </button>
                                    </Tooltip>
                                )}

                                {/* Botón: Derivar a Profesional (solo con permiso admision.derivar.derivar) */}
                                {puedeDerivar && (
                                    <Tooltip
                                        text={
                                            item.profesional_asignado
                                                ? `Actualmente derivada a ${item.profesional_asignado.nombre}. Clic para reasignar.`
                                                : 'Derivar esta solicitud a un profesional del staff.'
                                        }
                                        position="top"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => onDerivar(item)}
                                            className={`px-2 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 border transition-all shadow-2xs ${
                                                item.profesional_asignado
                                                    ? 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
                                                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                                            }`}
                                        >
                                            <UserCheck className="w-3.5 h-3.5" />
                                            <span>{item.profesional_asignado ? 'Reasignar' : 'Derivar'}</span>
                                        </button>
                                    </Tooltip>
                                )}

                                {/* Botón Principal: Convertir a Cliente */}
                                {item.estado !== 'convertidas' ? (
                                    puedeConvertir && (
                                        <Tooltip text="Convertir esta solicitud en un cliente formal de la consultora." position="top">
                                            <button
                                                type="button"
                                                onClick={() => onConvertir(item)}
                                                className="px-2.5 py-1.5 rounded-lg bg-[#b5811c] hover:bg-[#996a12] text-white text-xs font-bold flex items-center gap-1 shadow-2xs transition-all"
                                            >
                                                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                                                <span>Convertir</span>
                                            </button>
                                        </Tooltip>
                                    )
                                ) : (
                                    <Tooltip text="Solicitud ya convertida en cliente formal." position="top">
                                        <span className="px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold flex items-center gap-1 cursor-default">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                            <span>Cliente</span>
                                        </span>
                                    </Tooltip>
                                )}
                            </div>

                            <div className="flex items-center gap-1">
                                {/* Botón: Ver Detalle */}
                                <Tooltip text="Ver ficha técnica y detalle completo del expediente." position="top">
                                    <button
                                        type="button"
                                        onClick={() => onVerDetalle(item)}
                                        className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                    >
                                        <Eye className="w-3.5 h-3.5" />
                                    </button>
                                </Tooltip>

                                {/* Botón: Eliminar */}
                                {puedeDeshabilitar && (
                                    <Tooltip text="Descartar y archivar esta solicitud de la bandeja." position="top">
                                        <button
                                            type="button"
                                            onClick={() => onEliminar(item.id)}
                                            className="p-1.5 rounded-lg border border-transparent text-gray-400 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </Tooltip>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pie de Vista de Tarjetas */}
            <div className="px-4 sm:px-6 py-3.5 bg-white rounded-2xl border border-gray-200/90 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-xs text-gray-500 shadow-2xs">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left">
                    <span>Mostrando <strong className="text-gray-900 font-bold">{solicitudes.length}</strong> solicitudes en total</span>
                    <span className="text-gray-300 hidden sm:inline">•</span>
                    <span className="text-slate-600 font-medium">
                        {bandejaActiva === 'personal' ? 'Mis Consultas Asignadas' : 'Bandeja General de Solicitudes'}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-[11px] text-gray-400">SEJ Consultora Integral</span>
                </div>
            </div>
        </div>
    );
}
