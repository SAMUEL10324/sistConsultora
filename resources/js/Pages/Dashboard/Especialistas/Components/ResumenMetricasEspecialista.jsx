import React from 'react';
import { 
    Briefcase, 
    Calendar, 
    GraduationCap, 
    Tag, 
    CheckCircle2, 
    TrendingUp,
    FileCheck
} from 'lucide-react';

/**
 * Componente: ResumenMetricasEspecialista
 * Presenta el resumen cuantitativo del legajo curricular del especialista,
 * calculado en base a los datos reales registrados en el sistema.
 */
export default function ResumenMetricasEspecialista({ 
    especialista = {}, 
    metricas = {} 
}) {
    // Cálculo de métricas curriculares reales
    const cantidadCasos = Array.isArray(especialista.casosExito) 
        ? especialista.casosExito.length 
        : (Array.isArray(especialista.casos_exito) ? especialista.casos_exito.length : 0);

    const cantidadPosgrados = Array.isArray(especialista.posgrados) 
        ? especialista.posgrados.length 
        : 0;

    const cantidadEtiquetas = Array.isArray(especialista.etiquetas) 
        ? especialista.etiquetas.length 
        : (Array.isArray(especialista.tags) ? especialista.tags.length : 0);

    const experienciaRegistrada = especialista.experiencia || especialista.experience || 'Por definir';

    // Colección de indicadores reales
    const listaMetricas = [
        {
            etiqueta: 'Casos Documentados',
            valor: cantidadCasos.toString(),
            descripcion: cantidadCasos === 1 ? 'Intervención activa' : 'Intervenciones activas',
            Icono: Briefcase,
            claseColor: 'text-emerald-600 bg-emerald-50'
        },
        {
            etiqueta: 'Posgrados Acreditados',
            valor: cantidadPosgrados.toString(),
            descripcion: cantidadPosgrados === 1 ? 'Titulación de posgrado' : 'Titulaciones de posgrado',
            Icono: GraduationCap,
            claseColor: 'text-blue-600 bg-blue-50'
        },
        {
            etiqueta: 'Materias de Especialidad',
            valor: cantidadEtiquetas.toString(),
            descripcion: 'Etiquetas indexadas',
            Icono: Tag,
            claseColor: 'text-indigo-600 bg-indigo-50'
        },
        {
            etiqueta: 'Trayectoria Declarada',
            valor: experienciaRegistrada,
            descripcion: 'Años de ejercicio profesional',
            Icono: Calendar,
            claseColor: 'text-amber-600 bg-amber-50'
        }
    ];

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    <span>Balance Curricular del Especialista</span>
                </h4>
                <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 bg-emerald-50 font-bold px-2 py-0.5 rounded border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    <span>Sincronizado</span>
                </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
                {listaMetricas.map((m, idx) => {
                    const IconoMetrica = m.Icono;
                    return (
                        <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-[11px] font-semibold text-slate-600 leading-tight">
                                    {m.etiqueta}
                                </span>
                                <div className={`p-1.5 rounded-lg ${m.claseColor} shrink-0`}>
                                    <IconoMetrica className="w-3.5 h-3.5" />
                                </div>
                            </div>
                            <div>
                                <div className="text-lg font-extrabold text-slate-900 leading-none mb-1">
                                    {m.valor}
                                </div>
                                <span className="text-[10px] text-slate-400 font-medium block">
                                    {m.descripcion}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
