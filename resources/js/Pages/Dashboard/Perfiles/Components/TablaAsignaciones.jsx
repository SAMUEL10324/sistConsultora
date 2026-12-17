import React from 'react';
import { Settings, UserCheck } from 'lucide-react';
import Tooltip from '@/Components/Tooltip';

export default function TablaAsignaciones({ users = [], onManage }) {
    const getInitials = (nombre, apellido) => {
        const n = nombre ? nombre.trim()[0] : 'U';
        const a = apellido ? apellido.trim()[0] : '';
        return (n + a).toUpperCase();
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden mt-4 sm:mt-6">
            {/* Vista Mobile en Tarjetas (< md) */}
            <div className="md:hidden divide-y divide-gray-100">
                {users.length === 0 ? (
                    <div className="px-4 py-10 text-center text-gray-500 text-sm">
                        No se encontraron usuarios registrados o coincidentes con la búsqueda.
                    </div>
                ) : (
                    users.map((item, index) => {
                        const activo = item.estado === true || item.estado === 1 || item.estado === 'Activo';
                        const initials = getInitials(item.name, item.apellido);

                        return (
                            <div key={item.id || index} className="p-4 space-y-3 hover:bg-slate-50/50 transition-colors">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div
                                            className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm tracking-wider shrink-0 ${
                                                activo
                                                    ? 'bg-[#0052cc] text-white shadow-xs'
                                                    : 'bg-slate-100 text-slate-500 border border-slate-200'
                                            }`}
                                        >
                                            {initials}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="text-sm font-bold text-slate-900 truncate">
                                                {item.name} {item.apellido || ''}
                                            </div>
                                            <div className="text-xs text-slate-400 font-medium truncate mt-0.5">
                                                {item.email}
                                            </div>
                                        </div>
                                    </div>

                                    <span
                                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase shrink-0 ${
                                            activo
                                                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                                        }`}
                                    >
                                        {activo ? 'ACTIVO' : 'INACTIVO'}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-1.5 items-center">
                                    {item.perfiles && item.perfiles.length > 0 ? (
                                        item.perfiles.map((role) => (
                                            <span
                                                key={role.id}
                                                className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200"
                                            >
                                                {role.nombre}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-xs text-slate-400 italic">
                                            Sin perfil asignado
                                        </span>
                                    )}
                                </div>

                                <div className="pt-2 border-t border-slate-100">
                                    <button
                                        type="button"
                                        onClick={() => onManage && onManage(item)}
                                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs transition cursor-pointer"
                                    >
                                        <Settings className="w-3.5 h-3.5 text-slate-500" />
                                        <span>Asignar Perfiles</span>
                                    </button>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Vista Tablet / Escritorio en Tabla (>= md) */}
            <div className="hidden md:block overflow-x-auto sleek-scrollbar">
                <table className="w-full min-w-[680px] text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50/70 border-b border-gray-100">
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-[30%]">
                                USUARIO
                            </th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-[44%]">
                                PERFILES ASIGNADOS
                            </th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[12%]">
                                ESTADO
                            </th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[14%]">
                                ACCIONES
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="px-6 py-12 text-center text-gray-500 text-sm">
                                    No se encontraron usuarios registrados o coincidentes con la búsqueda.
                                </td>
                            </tr>
                        ) : (
                            users.map((item, index) => {
                                const activo = item.estado === true || item.estado === 1 || item.estado === 'Activo';
                                const initials = getInitials(item.name, item.apellido);

                                return (
                                    <tr key={item.id || index} className="hover:bg-slate-50/60 transition-colors">
                                        {/* Usuario */}
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3.5">
                                                <div
                                                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm tracking-wider shrink-0 transition-colors ${
                                                        activo
                                                            ? 'bg-[#0052cc] text-white shadow-xs'
                                                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                                                    }`}
                                                >
                                                    {initials}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-bold text-slate-900 leading-tight">
                                                        {item.name} {item.apellido || ''}
                                                    </div>
                                                    <div className="text-xs text-slate-400 font-medium mt-0.5">
                                                        {item.email}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Perfiles Asignados */}
                                        <td className="px-6 py-4">
                                            <div className="flex flex-wrap gap-1.5 items-center">
                                                {item.perfiles && item.perfiles.length > 0 ? (
                                                    item.perfiles.map((role) => (
                                                        <span
                                                            key={role.id}
                                                            className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200"
                                                        >
                                                            {role.nombre}
                                                        </span>
                                                    ))
                                                ) : (
                                                    <span className="text-xs text-slate-400 italic">
                                                        Sin perfil asignado
                                                    </span>
                                                )}
                                            </div>
                                        </td>

                                        {/* Estado */}
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <span
                                                className={`inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-bold tracking-wider uppercase ${
                                                    activo
                                                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                                        : 'bg-slate-100 text-slate-500 border border-slate-200'
                                                }`}
                                            >
                                                {activo ? 'ACTIVO' : 'INACTIVO'}
                                            </span>
                                        </td>

                                        {/* Acciones */}
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <Tooltip text="Gestionar y asignar perfiles de acceso para este usuario." position="top">
                                                <button
                                                    type="button"
                                                    onClick={() => onManage && onManage(item)}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs transition cursor-pointer"
                                                >
                                                    <Settings className="w-3.5 h-3.5 text-slate-500" />
                                                    <span>Asignar Perfiles</span>
                                                </button>
                                            </Tooltip>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
