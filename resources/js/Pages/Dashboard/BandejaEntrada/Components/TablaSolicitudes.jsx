import React from 'react';
import { 
    Calendar, 
    User, 
    Sparkles, 
    Check, 
    Eye, 
    CheckCircle2, 
    Clock, 
    Phone,
    MoreHorizontal
} from 'lucide-react';

export default function TablaSolicitudes({ 
    solicitudes = [], 
    onMarcarRevisada = () => {}, 
    onConvertir = () => {}, 
    onVerDetalle = () => {},
    onEliminar = () => {}
}) {
    const getPrioridadBadge = (prioridad) => {
        const p = (prioridad || '').toUpperCase();
        if (p === 'ALTA') {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Alta
                </span>
            );
        }
        if (p === 'BAJA') {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Baja
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Media
            </span>
        );
    };

    const getEstadoBadge = (estado) => {
        switch (estado) {
            case 'nuevas':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                        <Clock className="w-3 h-3 text-blue-500" />
                        Nueva Solicitud
                    </span>
                );
            case 'en_revision':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">
                        <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                        En Revisión
                    </span>
                );
            case 'convertidas':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Convertida
                    </span>
                );
            default:
                return <span className="text-xs text-gray-500">{estado}</span>;
        }
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                            <th className="py-3.5 px-4">ID</th>
                            <th className="py-3.5 px-4">Solicitante</th>
                            <th className="py-3.5 px-4">CUIT</th>
                            <th className="py-3.5 px-4">Servicio Requerido</th>
                            <th className="py-3.5 px-4">Fecha</th>
                            <th className="py-3.5 px-4">Prioridad</th>
                            <th className="py-3.5 px-4">Estado</th>
                            <th className="py-3.5 px-4 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {solicitudes.length > 0 ? (
                            solicitudes.map((item) => (
                                <tr 
                                    key={item.id}
                                    className="hover:bg-slate-50/80 transition-colors group"
                                >
                                    {/* ID */}
                                    <td className="py-3.5 px-4 font-mono text-xs font-semibold text-gray-500">
                                        {item.codigo || `SOL-${item.id}`}
                                    </td>

                                    {/* Solicitante */}
                                    <td className="py-3.5 px-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-700 shrink-0">
                                                {item.nombre ? item.nombre.charAt(0) : 'S'}
                                            </div>
                                            <div>
                                                <button
                                                    type="button"
                                                    onClick={() => onVerDetalle(item)}
                                                    className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors text-left"
                                                >
                                                    {item.nombre}
                                                </button>
                                                <p className="text-xs text-gray-400 font-normal">
                                                    {item.email || 'Sin correo registrado'}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* CUIT */}
                                    <td className="py-3.5 px-4 text-xs font-medium text-gray-600 font-mono">
                                        {item.cuit}
                                    </td>

                                    {/* Servicio */}
                                    <td className="py-3.5 px-4 text-xs font-semibold text-gray-800">
                                        {item.servicio}
                                    </td>

                                    {/* Fecha */}
                                    <td className="py-3.5 px-4 text-xs text-gray-500 whitespace-nowrap">
                                        {item.fecha}
                                    </td>

                                    {/* Prioridad */}
                                    <td className="py-3.5 px-4">
                                        {getPrioridadBadge(item.prioridad)}
                                    </td>

                                    {/* Estado */}
                                    <td className="py-3.5 px-4">
                                        {getEstadoBadge(item.estado)}
                                    </td>

                                    {/* Acciones */}
                                    <td className="py-3.5 px-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {item.estado === 'nuevas' && (
                                                <button
                                                    type="button"
                                                    onClick={() => onMarcarRevisada(item.id)}
                                                    className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-semibold flex items-center gap-1 transition-colors"
                                                    title="Mover a En Revisión"
                                                >
                                                    <Check className="w-3.5 h-3.5" />
                                                    <span>Revisar</span>
                                                </button>
                                            )}

                                            {item.estado !== 'convertidas' && (
                                                <button
                                                    type="button"
                                                    onClick={() => onConvertir(item)}
                                                    className="px-3 py-1.5 rounded-lg bg-[#d49b28] hover:bg-[#bd871f] text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs transition-colors"
                                                    title="Convertir a cliente"
                                                >
                                                    <Sparkles className="w-3.5 h-3.5" />
                                                    <span>Convertir</span>
                                                </button>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => onVerDetalle(item)}
                                                className="p-1.5 rounded-lg border border-gray-200 text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors"
                                                title="Ver detalle de la solicitud"
                                            >
                                                <Eye className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="py-12 text-center text-sm text-gray-500 font-medium">
                                    No se encontraron solicitudes que coincidan con la búsqueda.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Footer de la Tabla con totales */}
            <div className="px-6 py-3 bg-gray-50/60 border-t border-gray-200 flex items-center justify-between text-xs text-gray-500">
                <span>Mostrando <strong className="text-gray-900 font-semibold">{solicitudes.length}</strong> solicitudes</span>
                <span>SEJ Consultora • Módulo RF-5</span>
            </div>
        </div>
    );
}
