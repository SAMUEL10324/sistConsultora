import React from 'react';
import { 
    Sliders, 
    Eye, 
    EyeOff, 
    Briefcase, 
    TrendingUp, 
    GraduationCap, 
    BarChart3, 
    Clock, 
    Shield, 
    Info 
} from 'lucide-react';

export default function PanelTogglesVisibilidad({ visibilidad = {}, onChange }) {
    
    const handleToggle = (key) => {
        onChange({
            ...visibilidad,
            [key]: !visibilidad[key]
        });
    };

    const opciones = [
        {
            key: 'mostrarExperiencia',
            label: 'Mostrar Años de Trayectoria',
            sublabel: 'Exhibe los años acumulados de carrera profesional en su ficha.',
            icon: Briefcase,
            activo: visibilidad.mostrarExperiencia !== false
        },
        {
            key: 'mostrarCasosExito',
            label: 'Mostrar Casos de Éxito',
            sublabel: 'Permite a los visitantes ver sus intervenciones y logros destacados.',
            icon: TrendingUp,
            activo: visibilidad.mostrarCasosExito !== false
        },
        {
            key: 'mostrarPosgrados',
            label: 'Mostrar Posgrados y Certificaciones',
            sublabel: 'Destaca sus títulos de posgrado y formación académica superior.',
            icon: GraduationCap,
            activo: visibilidad.mostrarPosgrados !== false
        },
        {
            key: 'mostrarMetricas',
            label: 'Mostrar Estadísticas de Desempeño',
            sublabel: 'Presenta los contadores de casos ganados, empresas asesoradas, etc.',
            icon: BarChart3,
            activo: visibilidad.mostrarMetricas !== false
        },
        {
            key: 'mostrarDisponibilidad',
            label: 'Mostrar Disponibilidad en Vivo',
            sublabel: 'Indica si está "Activo ahora" y el tiempo de respuesta estimado.',
            icon: Clock,
            activo: visibilidad.mostrarDisponibilidad !== false
        }
    ];

    const activarTodos = () => {
        onChange({
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        });
    };

    const modoPrivacidad = () => {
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
            
            {/* Header del bloque */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <Sliders className="w-5 h-5 text-indigo-600" />
                        Privacidad y Control de Visibilidad Pública
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Active o pause la exhibición de cada bloque de información en tiempo real para la web pública.
                    </p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                    <button
                        type="button"
                        onClick={activarTodos}
                        className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 underline cursor-pointer"
                    >
                        Mostrar Todo
                    </button>
                    <span className="text-slate-300">•</span>
                    <button
                        type="button"
                        onClick={modoPrivacidad}
                        className="text-[11px] font-semibold text-slate-500 hover:text-slate-700 underline cursor-pointer"
                    >
                        Perfil Reservado
                    </button>
                </div>
            </div>

            {/* Lista de Interruptores (Toggles) */}
            <div className="space-y-3.5">
                {opciones.map((opc) => {
                    const Icono = opc.icon;
                    return (
                        <div 
                            key={opc.key}
                            className={`p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between gap-4 ${
                                opc.activo 
                                    ? 'bg-slate-50/70 border-slate-200/90' 
                                    : 'bg-white border-slate-200/50 opacity-75'
                            }`}
                        >
                            <div className="flex items-start gap-3">
                                <div className={`p-2 rounded-lg shrink-0 mt-0.5 ${
                                    opc.activo ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-100 text-slate-400'
                                }`}>
                                    <Icono className="w-4 h-4" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs sm:text-sm font-bold text-slate-800">
                                            {opc.label}
                                        </span>
                                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                            opc.activo 
                                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                                        }`}>
                                            {opc.activo ? 'Visible' : 'Oculto'}
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 mt-0.5">
                                        {opc.sublabel}
                                    </p>
                                </div>
                            </div>

                            {/* Switch interactivo */}
                            <button
                                type="button"
                                role="switch"
                                aria-checked={opc.activo}
                                onClick={() => handleToggle(opc.key)}
                                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 ${
                                    opc.activo ? 'bg-indigo-600' : 'bg-slate-300'
                                }`}
                            >
                                <span
                                    aria-hidden="true"
                                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                                        opc.activo ? 'translate-x-5' : 'translate-x-0'
                                    }`}
                                />
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* Aviso informativo */}
            <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-100 flex items-start gap-2 text-xs text-indigo-900">
                <Info className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                <span>
                    <strong>Efecto en tiempo real:</strong> Los cambios en estos interruptores se reflejarán inmediatamente en la Vista Previa y, una vez aprobados por el Titular, en el modal de la landing pública.
                </span>
            </div>

        </div>
    );
}
