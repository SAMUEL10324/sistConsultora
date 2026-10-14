import React from 'react';
import { 
    Sliders, 
    Briefcase, 
    TrendingUp, 
    GraduationCap, 
    BarChart3, 
    Clock, 
    Info 
} from 'lucide-react';

/**
 * Componente: PanelTogglesVisibilidad
 * Permite al especialista configurar la visibilidad pública de cada bloque de su currículum.
 * Estas preferencias determinan qué secciones se mostrarán en su ficha del directorio web.
 */
export default function PanelTogglesVisibilidad({ 
    visibilidad = {}, 
    onChange 
}) {
    // Alternar el estado de un interruptor individual
    const manejarAlternar = (clave) => {
        onChange({
            ...visibilidad,
            [clave]: !visibilidad[clave]
        });
    };

    // Definición de las opciones de visibilidad pública
    const opciones = [
        {
            clave: 'mostrarExperiencia',
            etiqueta: 'Años de Trayectoria Profesional',
            descripcion: 'Exhibe los años acumulados de ejercicio en su presentación de ficha.',
            Icono: Briefcase,
            activo: visibilidad.mostrarExperiencia !== false
        },
        {
            clave: 'mostrarCasosExito',
            etiqueta: 'Casos de Éxito e Intervenciones',
            descripcion: 'Permite a los visitantes consultar sus resoluciones y logros profesionales.',
            Icono: TrendingUp,
            activo: visibilidad.mostrarCasosExito !== false
        },
        {
            clave: 'mostrarPosgrados',
            etiqueta: 'Posgrados y Certificaciones',
            descripcion: 'Destaca sus títulos de posgrado y acreditaciones académicas superiores.',
            Icono: GraduationCap,
            activo: visibilidad.mostrarPosgrados !== false
        },
        {
            clave: 'mostrarMetricas',
            etiqueta: 'Estadísticas de Desempeño',
            descripcion: 'Muestra indicadores profesionales y volumen de asesoramientos.',
            Icono: BarChart3,
            activo: visibilidad.mostrarMetricas !== false
        },
        {
            clave: 'mostrarDisponibilidad',
            etiqueta: 'Disponibilidad de Atención',
            descripcion: 'Informa sobre los tiempos habituales de respuesta para nuevas derivaciones.',
            Icono: Clock,
            activo: visibilidad.mostrarDisponibilidad !== false
        }
    ];

    // Presets rápidos
    const activarTodos = () => {
        onChange({
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        });
    };

    const aplicarPerfilReservado = () => {
        onChange({
            mostrarExperiencia: true,
            mostrarCasosExito: false,
            mostrarPosgrados: true,
            mostrarMetricas: false,
            mostrarDisponibilidad: false
        });
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 space-y-5">
            
            {/* Encabezado del bloque */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <Sliders className="w-5 h-5 text-indigo-600" />
                        <span>Visibilidad en el Directorio Público</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Defina qué módulos curriculares serán visibles en la web institucional.
                    </p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                    <button
                        type="button"
                        onClick={activarTodos}
                        className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 underline cursor-pointer"
                    >
                        Activar Todo
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                        type="button"
                        onClick={aplicarPerfilReservado}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-700 underline cursor-pointer"
                    >
                        Perfil Reservado
                    </button>
                </div>
            </div>

            {/* Listado de Interruptores */}
            <div className="space-y-3">
                {opciones.map((opc) => {
                    const IconoOpcion = opc.Icono;
                    return (
                        <div 
                            key={opc.clave}
                            className={`p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                                opc.activo 
                                    ? 'bg-slate-50/80 border-slate-200/90' 
                                    : 'bg-white border-slate-200/50 opacity-75'
                            }`}
                        >
                            <div className="flex items-start gap-3">
                                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                                    opc.activo ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'
                                }`}>
                                    <IconoOpcion className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs sm:text-sm font-bold text-slate-800">
                                            {opc.etiqueta}
                                        </span>
                                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                            opc.activo 
                                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                                        }`}>
                                            {opc.activo ? 'Público' : 'Oculto'}
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 mt-0.5">
                                        {opc.descripcion}
                                    </p>
                                </div>
                            </div>

                            {/* Interruptor Interactivo */}
                            <button
                                type="button"
                                role="switch"
                                aria-checked={opc.activo}
                                onClick={() => manejarAlternar(opc.clave)}
                                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
                                    opc.activo ? 'bg-indigo-600' : 'bg-slate-300'
                                }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                                        opc.activo ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Aviso Informativo */}
            <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-100 flex items-start gap-2 text-xs text-indigo-900">
                <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>
                    <strong>Efecto en el directorio:</strong> Estos ajustes se aplicarán a su ficha pública una vez aprobadas las modificaciones por la dirección titular.
                </span>
            </div>

        </div>
    );
}
