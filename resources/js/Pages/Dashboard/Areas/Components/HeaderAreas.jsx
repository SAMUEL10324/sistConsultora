import React from 'react';
import { Plus, Building2, Users, Briefcase } from 'lucide-react';

export default function HeaderAreas({ onOpenModal, totalAreas = 0, totalStaff = 0, totalServices = 0 }) {
    return (
        <div className="mb-6">
            {/* Encabezado y Acción */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Gestión de Áreas</h1>
                    <p className="text-slate-500 mt-1 text-sm md:text-base">
                        Administración de departamentos y categorización de servicios técnicos de consultoría.
                    </p>
                </div>
                <button
                    onClick={onOpenModal}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2.5 px-5 rounded-xl shadow-sm transition-colors text-sm shrink-0"
                >
                    <Plus className="w-4 h-4" />
                    Registrar Nueva Área
                </button>
            </div>

            {/* Tarjetas de Métricas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Departamentos */}
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-[11px] font-bold tracking-wider uppercase mb-1">
                            TOTAL DEPARTAMENTOS
                        </p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-slate-900 tracking-tight">
                                {totalAreas}
                            </span>
                            <span className="text-sm font-semibold text-slate-500">
                                Áreas registradas
                            </span>
                        </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center text-blue-600 shrink-0">
                        <Building2 className="w-6 h-6" />
                    </div>
                </div>

                {/* Staff Especializado */}
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-[11px] font-bold tracking-wider uppercase mb-1">
                            STAFF ESPECIALIZADO
                        </p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-slate-900 tracking-tight">
                                {totalStaff}
                            </span>
                            <span className="text-sm font-semibold text-slate-500">
                                Profesionales
                            </span>
                        </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center text-blue-600 shrink-0">
                        <Users className="w-6 h-6" />
                    </div>
                </div>

                {/* Servicios Activos */}
                <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-slate-400 text-[11px] font-bold tracking-wider uppercase mb-1">
                            SERVICIOS ACTIVOS
                        </p>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-black text-slate-900 tracking-tight">
                                {totalServices}
                            </span>
                            <span className="text-sm font-semibold text-slate-500">
                                Categorías activas
                            </span>
                        </div>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-blue-50/80 border border-blue-100/60 flex items-center justify-center text-blue-600 shrink-0">
                        <Briefcase className="w-6 h-6" />
                    </div>
                </div>
            </div>
        </div>
    );
}
