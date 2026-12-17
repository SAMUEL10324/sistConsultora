import React from 'react';
import { Building2, Users, MapPin, Clock, Plus } from 'lucide-react';
import Tooltip from '@/Components/Tooltip';

export default function HeaderSedes({ metrics, onRegisterClick }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 sm:p-6 md:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6 sm:mb-8">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1e293b] mb-1.5 sm:mb-2 tracking-tight">Sedes Provinciales</h1>
                    <p className="text-slate-500 max-w-2xl text-xs sm:text-[15px] leading-relaxed">
                        Administración centralizada de jurisdicciones físicas, control de recursos humanos y vinculación de profesionales locales.
                    </p>
                </div>
                <Tooltip
                    text="Abrir formulario para registrar una nueva sede provincial y fijar su ubicación."
                    position="bottom"
                    className="w-full sm:w-auto shrink-0"
                >
                    <button
                        onClick={onRegisterClick}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1e293b] text-white text-sm font-semibold rounded-lg hover:bg-[#0f172a] transition-all shadow-sm active:scale-95 whitespace-nowrap"
                    >
                        <Plus className="w-4 h-4" strokeWidth={2.5} />
                        Registrar Nueva Sede
                    </button>
                </Tooltip>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                <MetricCard 
                    icon={<Building2 className="w-5 h-5 text-slate-600" />} 
                    label="TOTAL SEDES" 
                    value={metrics.totalSedes} 
                />
                <MetricCard 
                    icon={<Users className="w-5 h-5 text-emerald-600" />} 
                    label="PROFESIONALES ACTIVOS" 
                    value={metrics.profesionalesActivos ?? metrics.especialistasActivos} 
                />
                <MetricCard 
                    icon={<MapPin className="w-5 h-5 text-amber-500" />} 
                    label="JURISDICCIONES" 
                    value={metrics.jurisdicciones} 
                />
                <MetricCard 
                    icon={<Clock className="w-5 h-5 text-amber-500" />} 
                    label="SEDES EN ESPERA" 
                    value={metrics.sedesEnEspera} 
                />
            </div>
        </div>
    );
}

function MetricCard({ icon, label, value }) {
    return (
        <div className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/80 hover:bg-slate-50 transition-colors">
            <div className="p-3 bg-white rounded-lg shadow-[0_2px_4px_rgba(0,0,0,0.02)] border border-slate-200/60">
                {icon}
            </div>
            <div>
                <p className="text-[11px] font-bold text-slate-500 tracking-wider uppercase mb-1">{label}</p>
                <p className="text-2xl font-black text-slate-800 leading-none">{value}</p>
            </div>
        </div>
    );
}
