import React from 'react';
import { Clock, CheckCircle2, Mail, ArrowRight } from 'lucide-react';

export default function MetricasInferiores({
    tiempoRespuesta = '2.4 horas',
    tasaConversion = '68%',
    consultasTotales = 156,
    proximoHito = 'Revisión Mensual'
}) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {/* 1. Tiempo de Respuesta */}
            <div className="bg-white rounded-2xl p-4.5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                </div>
                <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        TIEMPO DE RESPUESTA
                    </p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mt-0.5">
                        {tiempoRespuesta}
                    </p>
                </div>
            </div>

            {/* 2. Tasa de Conversión */}
            <div className="bg-white rounded-2xl p-4.5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                    <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        TASA DE CONVERSIÓN
                    </p>
                    <p className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight mt-0.5">
                        {tasaConversion}
                    </p>
                </div>
            </div>

            {/* 3. Consultas Totales */}
            <div className="bg-white rounded-2xl p-4.5 border border-gray-100 shadow-[0_2px_8px_rgba(0,0,0,0.03)] flex items-center gap-4">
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

            {/* 4. Tarjeta Próximo Hito (Azul corporativo oscuro) */}
            <div className="bg-[#0B1527] rounded-2xl p-4.5 border border-slate-800 shadow-[0_4px_12px_rgba(11,21,39,0.2)] flex items-center gap-4 text-white">
                <div className="w-11 h-11 rounded-full bg-blue-900/40 border border-blue-700/50 text-blue-400 flex items-center justify-center shrink-0">
                    <ArrowRight className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                    <p className="text-[10px] font-bold text-blue-300 uppercase tracking-wider truncate">
                        PRÓXIMO HITO
                    </p>
                    <p className="text-base sm:text-lg font-bold text-white tracking-tight truncate mt-0.5">
                        {proximoHito}
                    </p>
                </div>
            </div>
        </div>
    );
}
