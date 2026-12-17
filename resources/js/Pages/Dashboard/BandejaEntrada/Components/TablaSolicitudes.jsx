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
    MoreHorizontal,
    Building2,
    UserCheck,
    Trash2,
    Tag,
    Briefcase,
    ExternalLink,
    Mail
} from 'lucide-react';
import Tooltip from '@/Components/Tooltip';

export default function TablaSolicitudes({
    solicitudes = [],
    permisos = { editar: false, deshabilitar: false, derivar: false, convertir: false },
    bandejaActiva = 'general',
    hayFiltrosActivos = false,
    onMarcarRevisada = () => { },
    onEnviarCorreo = () => { },
    onDerivar = () => { },
    onConvertir = () => { },
    onVerDetalle = () => { },
    onEliminar = () => { }
}) {
    const [menuAbiertoId, setMenuAbiertoId] = useState(null);
    const puedeEditar = Boolean(permisos?.editar);
    const puedeDeshabilitar = Boolean(permisos?.deshabilitar);
    const puedeDerivar = Boolean(permisos?.derivar);
    const puedeConvertir = Boolean(permisos?.convertir);
    const esBandejaPersonal = bandejaActiva === 'personal';
    const esPersonalVacia = esBandejaPersonal && !hayFiltrosActivos;

    const getPrioridadBadge = (prioridad) => {
        const p = (prioridad || '').toUpperCase();
        if (p === 'ALTA') {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-red-50 text-red-700 border border-red-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Alta
                </span>
            );
        }
        if (p === 'BAJA') {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Baja
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Media
            </span>
        );
    };

    const getEstadoBadge = (estado) => {
        switch (estado) {
            case 'nuevas':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 whitespace-nowrap">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <span>Nueva</span>
                    </span>
                );
            case 'en_revision':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-purple-50 text-purple-700 border border-purple-200 whitespace-nowrap">
                        <span className="w-2 h-2 rounded-full bg-purple-600 animate-pulse"></span>
                        <span>En Revisión</span>
                    </span>
                );
            case 'respondidas':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 whitespace-nowrap">
                        <Mail className="w-3.5 h-3.5 text-teal-600" />
                        <span>Respondida</span>
                    </span>
                );
            case 'convertidas':
                return (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Convertida</span>
                    </span>
                );
            default:
                return (
                    <span className="text-xs px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 font-semibold">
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
            <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${colorClases} whitespace-nowrap`}>
                {area || 'General'}
            </span>
        );
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-sm overflow-hidden">
            <div className="overflow-x-auto sleek-scrollbar min-h-[350px]">
                <table className="w-full min-w-[720px] text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/90 border-b border-gray-200 text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">
                            <th className="py-3.5 px-4 pl-6">Fecha</th>
                            <th className="py-3.5 px-4 min-w-[200px]">Cliente / Razón Social</th>
                            {!esBandejaPersonal && <th className="py-3.5 px-3">Área</th>}
                            <th className="py-3.5 px-3 text-center">Prioridad</th>
                            <th className="py-3.5 px-3 text-center">Estado</th>
                            <th className="py-3.5 px-4 text-center min-w-[220px]">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs">
                        {solicitudes.length > 0 ? (
                            solicitudes.map((item) => (
                                <tr
                                    key={item.id}
                                    className="hover:bg-blue-50/30 transition-colors group"
                                >
                                    {/* Fecha de Solicitud */}
                                    <td className="py-3.5 px-4 pl-6 text-gray-600 whitespace-nowrap font-medium">
                                        <div className="flex items-center gap-1.5 text-[11px]">
                                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                            <span>{item.fecha}</span>
                                        </div>
                                    </td>

                                    {/* Cliente / Razón Social */}
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-300/80 flex items-center justify-center text-xs font-bold text-slate-700 shrink-0 shadow-2xs">
                                                {item.nombre ? item.nombre.charAt(0).toUpperCase() : 'S'}
                                            </div>
                                            <div className="min-w-0">
                                                <Tooltip text="Ver expediente completo de esta solicitud." position="top">
                                                    <button
                                                        type="button"
                                                        onClick={() => onVerDetalle(item)}
                                                        className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-left truncate block max-w-[220px]"
                                                    >
                                                        {item.nombre}
                                                    </button>
                                                </Tooltip>
                                                <p className="text-[11px] text-gray-400 font-normal truncate max-w-[220px]">
                                                    {item.email || item.telefono || 'Sin datos adicionales'}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* 6. Área (solo en Bandeja General) */}
                                    {!esBandejaPersonal && (
                                        <td className="py-3.5 px-3">
                                            {getAreaBadge(item.area)}
                                        </td>
                                    )}

                                    {/* 7. Prioridad */}
                                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                                        {getPrioridadBadge(item.prioridad)}
                                    </td>

                                    {/* 9. Estado Actual */}
                                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                                        {getEstadoBadge(item.estado)}
                                    </td>

                                    {/* 10. Acciones en Línea */}
                                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                                        <div className="flex items-center justify-center gap-1.5">

                                            {/* Acción: Marcar como Revisada (si es 'nuevas') o Redactar Correo (una vez revisada) */}
                                            {puedeEditar && item.estado === 'nuevas' && (
                                                <Tooltip text="Marcar esta solicitud como revisada para iniciar su seguimiento." position="top">
                                                    <button
                                                        type="button"
                                                        onClick={() => onMarcarRevisada(item.id)}
                                                        className="px-2 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold flex items-center gap-1 border border-blue-200/80 transition-all shadow-2xs"
                                                    >
                                                        <Check className="w-3.5 h-3.5" />
                                                        <span className="hidden xl:inline">Revisada</span>
                                                    </button>
                                                </Tooltip>
                                            )}

                                            {puedeEditar && item.estado !== 'nuevas' && item.email && (
                                                <Tooltip text={`Redactar y enviar respuesta por correo a ${item.email}.`} position="top">
                                                    <button
                                                        type="button"
                                                        onClick={() => onEnviarCorreo(item)}
                                                        className="px-2 py-1.5 rounded-lg bg-[#0B192C]/5 hover:bg-[#0B192C] text-[#0B192C] hover:text-white text-[11px] font-bold flex items-center gap-1 border border-[#0B192C]/20 transition-all shadow-2xs cursor-pointer"
                                                    >
                                                        <Mail className="w-3.5 h-3.5" />
                                                        <span className="hidden xl:inline">Correo</span>
                                                    </button>
                                                </Tooltip>
                                            )}

                                            {/* Acción: Derivar a Profesional (solo con permiso admision.derivar.derivar) */}
                                            {puedeDerivar && (
                                                <Tooltip
                                                    text={
                                                        item.profesional_asignado
                                                            ? `Actualmente asignada a ${item.profesional_asignado.nombre}. Clic para reasignar.`
                                                            : 'Derivar esta solicitud a un profesional del staff.'
                                                    }
                                                    position="top"
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => onDerivar(item)}
                                                        className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border transition-all shadow-2xs ${item.profesional_asignado
                                                                ? 'bg-indigo-50/70 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
                                                                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                                                            }`}
                                                    >
                                                        <UserCheck className="w-3.5 h-3.5" />
                                                        <span className="hidden xl:inline">
                                                            {item.profesional_asignado ? 'Reasignar' : 'Derivar'}
                                                        </span>
                                                    </button>
                                                </Tooltip>
                                            )}

                                            {/* Acción Principal: Convertir a Cliente (solo con permiso admision.transformar.convertir) */}
                                            {item.estado !== 'convertidas' ? (
                                                puedeConvertir && (
                                                    <Tooltip text="Convertir esta solicitud en un cliente formal de la consultora." position="top">
                                                        <button
                                                            type="button"
                                                            onClick={() => onConvertir(item)}
                                                            className="px-2.5 py-1.5 rounded-lg bg-[#b5811c] hover:bg-[#996a12] text-white text-[11px] font-bold flex items-center gap-1.5 shadow-2xs transition-all"
                                                        >
                                                            <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                                                            <span>Convertir</span>
                                                        </button>
                                                    </Tooltip>
                                                )
                                            ) : (
                                                <Tooltip text="Solicitud ya convertida en cliente formal de SEJ Consultora." position="top">
                                                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold flex items-center gap-1 cursor-default">
                                                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                                        <span>Cliente</span>
                                                    </span>
                                                </Tooltip>
                                            )}

                                            {/* Acción: Ver Detalle */}
                                            <Tooltip text="Ver ficha técnica y detalle completo del expediente." position="top">
                                                <button
                                                    type="button"
                                                    onClick={() => onVerDetalle(item)}
                                                    className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                                >
                                                    <Eye className="w-3.5 h-3.5" />
                                                </button>
                                            </Tooltip>

                                            {/* Acción: Deshabilitar / Eliminar (solo con permiso deshabilitar) */}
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
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={esBandejaPersonal ? 5 : 6} className="py-16 text-center">
                                    <div className="flex flex-col items-center justify-center max-w-md mx-auto px-4">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-3.5 border ${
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
                                        <p className="text-xs text-slate-500 leading-relaxed text-center">
                                            {esPersonalVacia
                                                ? 'Cuando un visitante te contacte desde tu perfil en Servicios y Profesionales, o cuando te deriven una consulta, aparecerá aquí automáticamente.'
                                                : 'No hay registros que coincidan con los criterios de búsqueda y filtros seleccionados. Intente restablecer los filtros.'}
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pie de Tabla con Información y Resumen */}
            <div className="px-4 sm:px-6 py-3.5 bg-slate-50/80 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-3 text-xs text-gray-500">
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
