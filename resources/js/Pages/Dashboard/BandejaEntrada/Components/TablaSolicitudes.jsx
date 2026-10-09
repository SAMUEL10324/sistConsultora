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
    Copy,
    Building2,
    MapPin,
    UserCheck,
    Trash2,
    Tag,
    Briefcase,
    ExternalLink
} from 'lucide-react';

export default function TablaSolicitudes({ 
    solicitudes = [], 
    onMarcarRevisada = () => {}, 
    onDerivar = () => {},
    onConvertir = () => {}, 
    onVerDetalle = () => {},
    onEliminar = () => {}
}) {
    const [menuAbiertoId, setMenuAbiertoId] = useState(null);
    const [cuitCopiado, setCuitCopiado] = useState(null);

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
            <div className="overflow-x-auto min-h-[350px]">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/90 border-b border-gray-200 text-[11px] font-extrabold text-gray-500 uppercase tracking-wider">
                            <th className="py-3.5 px-3.5 pl-5">ID</th>
                            <th className="py-3.5 px-3">Fecha</th>
                            <th className="py-3.5 px-4 min-w-[200px]">Cliente / Razón Social</th>
                            <th className="py-3.5 px-3">CUIT/CUIL</th>
                            <th className="py-3.5 px-4 min-w-[160px]">Servicio de Interés</th>
                            <th className="py-3.5 px-3">Área</th>
                            <th className="py-3.5 px-3">Sede</th>
                            <th className="py-3.5 px-3 text-center">Prioridad</th>
                            <th className="py-3.5 px-3 text-center">Estado</th>
                            <th className="py-3.5 px-4 pr-5 text-right min-w-[220px]">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-xs">
                        {solicitudes.length > 0 ? (
                            solicitudes.map((item) => (
                                <tr 
                                    key={item.id}
                                    className="hover:bg-blue-50/30 transition-colors group"
                                >
                                    {/* 1. ID */}
                                    <td className="py-3.5 px-3.5 pl-5 font-mono text-[11px] font-bold text-slate-600 whitespace-nowrap">
                                        <span className="px-2 py-1 rounded-md bg-slate-100 text-slate-800 border border-slate-200/70">
                                            {item.codigo || `SOL-${String(item.id).padStart(4, '0')}`}
                                        </span>
                                    </td>

                                    {/* 2. Fecha de Solicitud */}
                                    <td className="py-3.5 px-3 text-gray-600 whitespace-nowrap font-medium">
                                        <div className="flex items-center gap-1.5 text-[11px]">
                                            <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                            <span>{item.fecha}</span>
                                        </div>
                                    </td>

                                    {/* 3. Cliente / Razón Social */}
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-300/80 flex items-center justify-center text-xs font-bold text-slate-700 shrink-0 shadow-2xs">
                                                {item.nombre ? item.nombre.charAt(0).toUpperCase() : 'S'}
                                            </div>
                                            <div className="min-w-0">
                                                <button
                                                    type="button"
                                                    onClick={() => onVerDetalle(item)}
                                                    className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-left truncate block max-w-[220px]"
                                                    title={item.nombre}
                                                >
                                                    {item.nombre}
                                                </button>
                                                <p className="text-[11px] text-gray-400 font-normal truncate max-w-[220px]">
                                                    {item.email || item.telefono || 'Sin datos adicionales'}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* 4. CUIT / CUIL */}
                                    <td className="py-3.5 px-3 text-gray-700 font-mono whitespace-nowrap">
                                        <div className="flex items-center gap-1.5">
                                            <span className="font-semibold text-[11px]">
                                                {item.cuit || 'S/D'}
                                            </span>
                                            {item.cuit && item.cuit !== 'S/D' && (
                                                <button
                                                    type="button"
                                                    onClick={() => copiarAlPortapapeles(item.cuit, item.id)}
                                                    className="p-1 text-gray-400 hover:text-blue-600 rounded transition-colors"
                                                    title={cuitCopiado === item.id ? '¡Copiado!' : 'Copiar CUIT'}
                                                >
                                                    <Copy className="w-3 h-3" />
                                                </button>
                                            )}
                                        </div>
                                    </td>

                                    {/* 5. Servicio de Interés */}
                                    <td className="py-3.5 px-4 font-semibold text-gray-800">
                                        <div className="flex items-center gap-1.5">
                                            <Briefcase className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                            <span className="truncate max-w-[180px]" title={item.servicio}>
                                                {item.servicio}
                                            </span>
                                        </div>
                                    </td>

                                    {/* 6. Área */}
                                    <td className="py-3.5 px-3">
                                        {getAreaBadge(item.area)}
                                    </td>

                                    {/* 7. Sede */}
                                    <td className="py-3.5 px-3 text-gray-600 whitespace-nowrap">
                                        <div className="flex items-center gap-1 text-[11px]">
                                            <MapPin className="w-3 h-3 text-gray-400 shrink-0" />
                                            <span className="truncate max-w-[120px]" title={item.sede}>
                                                {item.sede ? item.sede.replace('Sede ', '') : 'Central'}
                                            </span>
                                        </div>
                                    </td>

                                    {/* 8. Prioridad */}
                                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                                        {getPrioridadBadge(item.prioridad)}
                                    </td>

                                    {/* 9. Estado Actual */}
                                    <td className="py-3.5 px-3 text-center whitespace-nowrap">
                                        {getEstadoBadge(item.estado)}
                                    </td>

                                    {/* 10. Acciones en Línea */}
                                    <td className="py-3.5 px-4 pr-5 text-right whitespace-nowrap">
                                        <div className="flex items-center justify-end gap-1.5">
                                            
                                            {/* Acción: Marcar como Revisada (si está en 'nuevas') */}
                                            {item.estado === 'nuevas' && (
                                                <button
                                                    type="button"
                                                    onClick={() => onMarcarRevisada(item.id)}
                                                    className="px-2 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-[11px] font-bold flex items-center gap-1 border border-blue-200/80 transition-all shadow-2xs"
                                                    title="Marcar como Revisada"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                    <span className="hidden xl:inline">Revisada</span>
                                                </button>
                                            )}

                                            {/* Acción: Derivar a Profesional */}
                                            <button
                                                type="button"
                                                onClick={() => onDerivar(item)}
                                                className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center gap-1 border transition-all shadow-2xs ${
                                                    item.profesional_asignado
                                                        ? 'bg-indigo-50/70 hover:bg-indigo-100 text-indigo-700 border-indigo-200'
                                                        : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                                                }`}
                                                title={item.profesional_asignado ? `Derivado a ${item.profesional_asignado.nombre}` : 'Derivar a Profesional'}
                                            >
                                                <UserCheck className="w-3.5 h-3.5" />
                                                <span className="hidden xl:inline">
                                                    {item.profesional_asignado ? 'Reasignar' : 'Derivar'}
                                                </span>
                                            </button>

                                            {/* Acción Principal: Convertir a Cliente */}
                                            {item.estado !== 'convertidas' ? (
                                                <button
                                                    type="button"
                                                    onClick={() => onConvertir(item)}
                                                    className="px-2.5 py-1.5 rounded-lg bg-[#b5811c] hover:bg-[#996a12] text-white text-[11px] font-bold flex items-center gap-1.5 shadow-2xs transition-all"
                                                    title="Convertir a Cliente"
                                                >
                                                    <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                                                    <span>Convertir</span>
                                                </button>
                                            ) : (
                                                <span 
                                                    className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold flex items-center gap-1 cursor-default"
                                                    title="Cliente formal dado de alta en SEJ Consultora"
                                                >
                                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                                    <span>Cliente</span>
                                                </span>
                                            )}

                                            {/* Acción: Ver Detalle */}
                                            <button
                                                type="button"
                                                onClick={() => onVerDetalle(item)}
                                                className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                                title="Ver expediente y detalle completo"
                                            >
                                                <Eye className="w-3.5 h-3.5" />
                                            </button>

                                            {/* Acción: Eliminar */}
                                            <button
                                                type="button"
                                                onClick={() => onEliminar(item.id)}
                                                className="p-1.5 rounded-lg border border-transparent text-gray-400 hover:text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors"
                                                title="Descartar solicitud"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="10" className="py-14 text-center">
                                    <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                                        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-3 border border-slate-200">
                                            <Briefcase className="w-6 h-6" />
                                        </div>
                                        <h4 className="text-sm font-bold text-gray-900 mb-1">
                                            No se encontraron solicitudes
                                        </h4>
                                        <p className="text-xs text-gray-500 leading-relaxed text-center">
                                            No hay registros que coincidan con los criterios de búsqueda y filtros seleccionados. Intente restablecer los filtros.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pie de Tabla con Información y Resumen */}
            <div className="px-6 py-3.5 bg-slate-50/80 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                    <span>Mostrando <strong className="text-gray-900 font-bold">{solicitudes.length}</strong> solicitudes en total</span>
                    <span className="text-gray-300">•</span>
                    <span className="text-slate-600 font-medium">Bandeja de Solicitudes</span>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-[11px] text-gray-400">SEJ Consultora Integral</span>
                </div>
            </div>
        </div>
    );
}
