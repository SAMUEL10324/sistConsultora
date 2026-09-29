import React from 'react';
import { 
    Award, 
    Briefcase, 
    Calendar, 
    CheckCircle, 
    MessageSquare, 
    Star, 
    TrendingUp,
    Users
} from 'lucide-react';

export default function ResumenMetricasEspecialista({ especialista }) {
    const metricas = [
        {
            label: 'Antigüedad en SEJ',
            valor: '9 años',
            sub: 'Adscrito desde 2015',
            icon: Calendar,
            color: 'text-blue-600 bg-blue-50'
        },
        {
            label: 'Casos Documentados',
            valor: (especialista.casosExito?.length || 0).toString(),
            sub: 'Intervenciones activas',
            icon: Briefcase,
            color: 'text-emerald-600 bg-emerald-50'
        },
        {
            label: 'Consultas Recibidas',
            valor: '142',
            sub: 'Últimos 12 meses',
            icon: MessageSquare,
            color: 'text-indigo-600 bg-indigo-50'
        },
        {
            label: 'Valoración Profesional',
            valor: especialista.rating || '4.9/5.0',
            sub: 'Excelente reputación',
            icon: Star,
            color: 'text-amber-500 bg-amber-50'
        }
    ];

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    Métricas del Especialista (RF-14.8)
                </h4>
                <span className="text-[10px] text-slate-400 font-semibold bg-slate-100 px-2 py-0.5 rounded">
                    Sincronizado
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {metricas.map((m, idx) => {
                    const Icono = m.icon;
                    return (
                        <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                            <div className="flex items-center justify-between mb-1.5">
                                <span className="text-[11px] font-semibold text-slate-500">
                                    {m.label}
                                </span>
                                <div className={`p-1.5 rounded-lg ${m.color}`}>
                                    <Icono className="w-3.5 h-3.5" />
                                </div>
                            </div>
                            <div className="text-lg font-extrabold text-slate-900 leading-none mb-0.5">
                                {m.valor}
                            </div>
                            <span className="text-[10px] text-slate-400 font-medium">
                                {m.sub}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
