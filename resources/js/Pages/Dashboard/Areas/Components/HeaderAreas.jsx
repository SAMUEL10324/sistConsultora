import React from 'react';
import { Plus, Building2, Users, Briefcase } from 'lucide-react';

export default function HeaderAreas({ onOpenModal, totalAreas = 0, totalStaff = 0, totalServices = 0 }) {
    return (
        <div className="mb-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-800">Gestión de Áreas</h1>
                    <p className="text-slate-500 mt-1 text-sm md:text-base">
                        Administración de departamentos y categorización de servicios técnicos de consultoría.
                    </p>
                </div>
                <button
                    onClick={onOpenModal}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-2.5 px-6 rounded-xl shadow-sm transition-colors"
                >
                    <Plus className="w-5 h-5" />
                    Registrar Nueva Área
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Total Departamentos */}
                <div className="bg-slate-900 text-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-slate-800">
                    <div className="p-3 bg-slate-800 rounded-xl text-amber-500">
                        <Building2 className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase mb-0.5">TOTAL DEPARTAMENTOS</p>
                        <p className="text-2xl font-bold tracking-tight">{totalAreas} Áreas</p>
                    </div>
                </div>

                {/* Staff Especializado */}
                <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-slate-100">
                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl text-slate-600">
                        <Users className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase mb-0.5">STAFF ESPECIALIZADO</p>
                        <p className="text-2xl font-bold text-slate-800 tracking-tight">{totalStaff} Profesionales</p>
                    </div>
                </div>

                {/* Servicios Activos */}
                <div className="bg-white rounded-2xl p-5 flex items-center gap-4 shadow-sm border border-slate-100">
                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-xl text-amber-500">
                        <Briefcase className="w-7 h-7" />
                    </div>
                    <div>
                        <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase mb-0.5">SERVICIOS ACTIVOS</p>
                        <p className="text-2xl font-bold text-slate-800 tracking-tight">{totalServices} Categorías</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
