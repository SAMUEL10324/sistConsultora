import React from 'react';
import { Users, ChevronRight, Pencil, Power } from 'lucide-react';
import Tooltip from '@/Components/Tooltip';

export default function TarjetaArea({ area, onOpenCatalogos, onEditArea, onToggleStatus }) {
    const isActivo = area.estado === 'ACTIVO' || area.estado === true;

    return (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between h-full">
            {/* Header Tarjeta */}
            <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight leading-snug">
                        {area.nombre}
                    </h3>
                    <span
                        className={`shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                            isActivo
                                ? 'bg-emerald-50 text-emerald-600 border-emerald-200/60'
                                : 'bg-slate-100 text-slate-500 border-slate-200/60'
                        }`}
                    >
                        <span
                            className={`w-1.5 h-1.5 rounded-full ${
                                isActivo ? 'bg-emerald-500' : 'bg-slate-400'
                            }`}
                        />
                        {isActivo ? 'Activo' : 'Inactivo'}
                    </span>
                </div>

                {/* Contenido / Descripción */}
                <p className="text-sm text-slate-500 font-normal leading-relaxed line-clamp-3 mb-5 sm:mb-6 sm:min-h-[4rem]">
                    {area.descripcion || 'Sin descripción disponible.'}
                </p>
            </div>

            <div>
                {/* Métricas / Stats */}
                <div className="flex items-center text-xs sm:text-sm text-slate-600 font-medium py-3 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>
                            {area.profesionales ?? area.especialistas ?? 0} Profesionales vinculados
                        </span>
                    </div>
                </div>

                {/* Footer de Acciones */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100 mt-auto">
                    <Tooltip text="Gestionar y vincular profesionales asignados a esta área." position="top">
                        <button
                            type="button"
                            onClick={() => onOpenCatalogos(area)}
                            className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold text-sm group/link transition-colors"
                        >
                            <span>Integrar Profesionales</span>
                            <ChevronRight className="w-4 h-4 group-hover/link:translate-x-0.5 transition-transform" />
                        </button>
                    </Tooltip>

                    <div className="flex items-center gap-1 text-slate-400">
                        <Tooltip text="Editar nombre, descripción, ícono o estado del área." position="top">
                            <button
                                type="button"
                                onClick={() => onEditArea(area)}
                                className="p-1.5 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
                            >
                                <Pencil className="w-4 h-4" />
                            </button>
                        </Tooltip>
                        <Tooltip
                            text={
                                isActivo
                                    ? 'Deshabilitar área sin eliminar su historial ni sus registros.'
                                    : 'Reactivar área para habilitarla en nuevas asignaciones.'
                            }
                            position="top"
                        >
                            <button
                                type="button"
                                onClick={() => onToggleStatus(area)}
                                className={`p-1.5 rounded-lg transition-colors ${
                                    isActivo
                                        ? 'hover:text-red-500 hover:bg-red-50'
                                        : 'hover:text-emerald-600 hover:bg-emerald-50'
                                }`}
                            >
                                <Power className="w-4 h-4" />
                            </button>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </div>
    );
}
