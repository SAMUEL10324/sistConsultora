import React, { useState } from 'react';
import { Settings, Trash2, RotateCcw } from 'lucide-react';
import { router } from '@inertiajs/react';
import Tooltip from '@/Components/Tooltip';
import ModalDeConfirmacion from '@/Components/ModalDeConfirmacion';

export default function TablaModulos({ modules = [], onNew, onEdit }) {
    const [moduloAConfirmar, setModuloAConfirmar] = useState(null);
    const [procesando, setProcesando] = useState(false);

    const handleDisable = (item) => {
        setModuloAConfirmar(item);
    };

    const handleConfirmarDeshabilitar = () => {
        if (!moduloAConfirmar) return;

        setProcesando(true);
        router.delete(route('admin.modulos.deshabilitar', moduloAConfirmar.id), {
            preserveScroll: true,
            onFinish: () => {
                setProcesando(false);
                setModuloAConfirmar(null);
            },
        });
    };

    const getInitials = (nombre) => {
        if (!nombre) return 'MO';
        return nombre.trim().substring(0, 2).toUpperCase();
    };

    return (
        <div className="bg-white rounded-2xl border border-gray-200/90 shadow-xs overflow-hidden mt-4 sm:mt-6">
            {/* Vista Mobile en Tarjetas (< md) */}
            <div className="md:hidden divide-y divide-gray-100">
                {modules.length === 0 ? (
                    <div className="px-4 py-10 text-center text-gray-500 text-sm">
                        No se encontraron módulos registrados o coincidentes con la búsqueda.
                    </div>
                ) : (
                    modules.map((item, index) => {
                        const activo = item.estado === true || item.estado === 1 || item.estado === 'Activo';
                        const initials = getInitials(item.nombre);
                        const cantFunc = item.funcionalidades ? item.funcionalidades.length : 0;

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
                                                {item.nombre}
                                            </div>
                                            <div className="text-xs text-slate-500 mt-0.5">
                                                <span className="font-bold text-[#0052cc]">{cantFunc}</span>{' '}
                                                {cantFunc === 1 ? 'funcionalidad' : 'funcionalidades'}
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

                                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                    {item.descripcion || 'Sin descripción asignada.'}
                                </p>

                                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                                    <button
                                        type="button"
                                        onClick={() => onEdit && onEdit(item)}
                                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs transition cursor-pointer"
                                    >
                                        <Settings className="w-3.5 h-3.5 text-slate-500" />
                                        <span>Configurar</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDisable(item)}
                                        className="p-2 border border-slate-200 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition cursor-pointer"
                                        aria-label="Deshabilitar módulo"
                                    >
                                        <Trash2 className="w-4 h-4" />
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
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-[26%]">
                                MÓDULO
                            </th>
                            <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider w-[38%]">
                                DESCRIPCIÓN
                            </th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[12%]">
                                FUNCIONALIDADES
                            </th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[12%]">
                                ESTADO
                            </th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider w-[12%]">
                                ACCIONES
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {modules.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-gray-500 text-sm">
                                    No se encontraron módulos registrados o coincidentes con la búsqueda.
                                </td>
                            </tr>
                        ) : (
                            modules.map((item, index) => {
                                const activo = item.estado === true || item.estado === 1 || item.estado === 'Activo';
                                const initials = getInitials(item.nombre);
                                const cantFunc = item.funcionalidades ? item.funcionalidades.length : 0;

                                return (
                                    <tr key={item.id || index} className="hover:bg-slate-50/60 transition-colors">
                                        {/* Nombre del Módulo */}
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
                                                        {item.nombre}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Descripción */}
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-slate-500 max-w-md leading-relaxed line-clamp-2">
                                                {item.descripcion || 'Sin descripción asignada.'}
                                            </div>
                                        </td>

                                        {/* Funcionalidades */}
                                        <td className="px-6 py-4 whitespace-nowrap text-center">
                                            <span className="text-base font-bold text-[#0052cc]">
                                                {cantFunc}
                                            </span>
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
                                            <div className="flex items-center justify-center gap-2.5">
                                                <Tooltip text="Editar nombre, descripción y funcionalidades asociadas al módulo." position="top">
                                                    <button
                                                        type="button"
                                                        onClick={() => onEdit && onEdit(item)}
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 shadow-2xs transition cursor-pointer"
                                                    >
                                                        <Settings className="w-3.5 h-3.5 text-slate-500" />
                                                        <span>Configurar</span>
                                                    </button>
                                                </Tooltip>

                                                <Tooltip text="Deshabilitar módulo sin eliminar su historial." position="top">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDisable(item)}
                                                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition cursor-pointer"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </Tooltip>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>

            <ModalDeConfirmacion
                isOpen={Boolean(moduloAConfirmar)}
                onClose={() => setModuloAConfirmar(null)}
                onConfirm={handleConfirmarDeshabilitar}
                procesando={procesando}
                variante="peligro"
                titulo="Deshabilitar módulo"
                mensaje={
                    moduloAConfirmar ? (
                        <>
                            ¿Está seguro de que desea deshabilitar el módulo{' '}
                            <span className="font-semibold text-slate-900">"{moduloAConfirmar.nombre}"</span>?
                        </>
                    ) : ''
                }
                detalle="El módulo dejará de estar activo sin eliminar su historial ni su configuración."
                textoConfirmar="Deshabilitar"
            />
        </div>
    );
}
