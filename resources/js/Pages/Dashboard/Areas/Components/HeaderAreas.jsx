import React from 'react';
import { Plus, Building2, Users } from 'lucide-react';
import Tooltip from '@/Components/Tooltip';

export default function HeaderAreas({ onOpenModal, totalAreas = 0, totalStaff = 0 }) {
    return (
        <div className="mb-6">
            {/* Encabezado y Acción */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 sm:mb-6 gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Gestión de Áreas</h1>
                    <p className="text-slate-500 mt-1 text-xs sm:text-sm md:text-base">
                        Administración de departamentos y asignación de profesionales.
                    </p>
                </div>
                <Tooltip
                    text="Abrir formulario para registrar un nuevo departamento técnico en la consultora."
                    position="bottom"
                    className="w-full sm:w-auto shrink-0"
                >
                    <button
                        onClick={onOpenModal}
                        className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 px-5 rounded-xl shadow-sm transition-colors text-sm shrink-0"
                    >
                        <Plus className="w-4 h-4" />
                        Registrar Nueva Área
                    </button>
                </Tooltip>
            </div>

            {/* Tarjetas de Métricas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {/* Total Departamentos */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm flex items-center justify-between gap-3">
                    <div>
                        <p className="text-slate-400 text-[11px] font-bold tracking-wider uppercase mb-1">
                            TOTAL DEPARTAMENTOS
                        </p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                                {totalAreas}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-slate-500">
                                Áreas registradas
                            </span>
                        </div>
                    </div>
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center text-blue-600 shrink-0">
                        <Building2 className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                </div>

                {/* Staff Especializado */}
                <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-sm flex items-center justify-between gap-3">
                    <div>
                        <p className="text-slate-400 text-[11px] font-bold tracking-wider uppercase mb-1">
                            STAFF ESPECIALIZADO
                        </p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                                {totalStaff}
                            </span>
                            <span className="text-xs sm:text-sm font-semibold text-slate-500">
                                Profesionales
                            </span>
                        </div>
                    </div>
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center text-blue-600 shrink-0">
                        <Users className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                </div>
            </div>
        </div>
    );
}
