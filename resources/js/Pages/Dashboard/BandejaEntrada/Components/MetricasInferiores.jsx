import React from 'react';
import { Mail } from 'lucide-react';

export default function MetricasInferiores({
    consultasTotales = 0
}) {
    return (
        <div className="mt-6 flex">
            {/* Consultas Totales */}
            <div className="bg-white rounded-2xl p-4.5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex items-center gap-4 w-full sm:w-auto sm:min-w-[280px]">
                <div className="w-11 h-11 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                </div>
                <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        CONSULTAS TOTALES
                    </p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mt-0.5">
                        {consultasTotales}
                    </p>
                </div>
            </div>
        </div>
    );
}
