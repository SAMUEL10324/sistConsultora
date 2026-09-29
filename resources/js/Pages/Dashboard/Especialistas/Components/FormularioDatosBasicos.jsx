import React, { useState } from 'react';
import { 
    User, 
    Briefcase, 
    MapPin, 
    Calendar, 
    Globe, 
    Award, 
    Camera, 
    HelpCircle,
    Info,
    Sparkles
} from 'lucide-react';

const AVATARES_PREDETERMINADOS = [
    "https://images.unsplash.com/photo-1560250097-0b93528c311a?fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1580489944761-15a19d654956?fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?fit=crop&w=400&h=400&q=80",
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?fit=crop&w=400&h=400&q=80"
];

const SEDES_DISPONIBLES = [
    "Sede Central - Ciudad de Buenos Aires",
    "Sede Córdoba Centro",
    "Sede Santa Fe - Rosario",
    "Sede Mendoza Cuyo",
    "Sede Neuquén Patagonia",
    "Sede Salta Noroeste"
];

const AREAS_DISPONIBLES = [
    "Seguridad Jurídica",
    "Auditoría Económica",
    "Consultoría Estratégica",
    "Compliance y Ética",
    "Gestión Tributaria y Fiscal"
];

export default function FormularioDatosBasicos({ datos, onChange }) {
    const [mostrarSelectorAvatar, setMostrarSelectorAvatar] = useState(false);

    const handleChange = (campo, valor) => {
        onChange({ ...datos, [campo]: valor });
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 space-y-6">
            
            {/* Header del bloque */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-600" />
                        Información Profesional y Años de Práctica
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Defina sus credenciales institucionales, años de experiencia y resumen de trayectoria visible.
                    </p>
                </div>
                <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                    RF-14.1
                </span>
            </div>

            {/* Fila 1: Avatar y Datos de Identificación */}
            <div className="flex flex-col sm:flex-row items-start gap-6 pt-1">
                
                {/* Avatar con botón de cambio */}
                <div className="flex flex-col items-center shrink-0">
                    <div className="relative group">
                        <img 
                            src={datos.image || AVATARES_PREDETERMINADOS[0]} 
                            alt={datos.name} 
                            className="w-28 h-28 rounded-2xl object-cover border-4 border-slate-50 shadow-md ring-1 ring-slate-200"
                        />
                        <button
                            type="button"
                            onClick={() => setMostrarSelectorAvatar(!mostrarSelectorAvatar)}
                            className="absolute bottom-1 right-1 p-2 rounded-xl bg-slate-900/80 hover:bg-slate-900 text-white shadow-md transition cursor-pointer"
                            title="Cambiar foto de perfil"
                        >
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>
                    <span className="text-[11px] font-medium text-slate-500 mt-2">Foto de Perfil</span>

                    {/* Popover selector de avatar */}
                    {mostrarSelectorAvatar && (
                        <div className="mt-3 p-3 bg-white rounded-xl shadow-lg border border-slate-200 z-20 w-64 animate-fadeIn">
                            <p className="text-[11px] font-semibold text-slate-700 mb-2">Seleccione una foto de muestra:</p>
                            <div className="grid grid-cols-3 gap-2">
                                {AVATARES_PREDETERMINADOS.map((img, i) => (
                                    <img 
                                        key={i} 
                                        src={img} 
                                        alt="Avatar" 
                                        onClick={() => {
                                            handleChange('image', img);
                                            setMostrarSelectorAvatar(false);
                                        }}
                                        className={`w-14 h-14 rounded-lg object-cover cursor-pointer hover:opacity-80 transition border-2 ${
                                            datos.image === img ? 'border-blue-600 ring-2 ring-blue-200' : 'border-transparent'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Campos de Nombre, Cargo y Matrícula */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Nombre y Título Profesional *
                        </label>
                        <input 
                            type="text" 
                            value={datos.name || ''} 
                            onChange={(e) => handleChange('name', e.target.value)}
                            placeholder="Ej. Dr. Ricardo Alarcón de la Vega"
                            className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Cargo Institucional en SEJ *
                        </label>
                        <input 
                            type="text" 
                            value={datos.role || ''} 
                            onChange={(e) => handleChange('role', e.target.value)}
                            placeholder="Ej. Socio Senior - Seguridad Económica"
                            className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                            <span className="flex items-center gap-1.5">
                                <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                                Años de Carrera / Práctica Profesional *
                            </span>
                            <span className="text-[10px] text-slate-400 font-normal">Editable</span>
                        </label>
                        <input 
                            type="text" 
                            value={datos.experience || ''} 
                            onChange={(e) => handleChange('experience', e.target.value)}
                            placeholder="Ej. 22+ años o 15 años de trayectoria"
                            className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition font-medium"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-slate-500" />
                            Matrícula / Registro Colegiado
                        </label>
                        <input 
                            type="text" 
                            value={datos.matricula || ''} 
                            onChange={(e) => handleChange('matricula', e.target.value)}
                            placeholder="Ej. CPCE T° XLV F° 128 / CPACF T° 88 F° 412"
                            className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                    </div>

                </div>

            </div>

            {/* Fila 2: Sede, Área e Idiomas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        Sede de Adscripción *
                    </label>
                    <select 
                        value={datos.sede || SEDES_DISPONIBLES[0]} 
                        onChange={(e) => handleChange('sede', e.target.value)}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition bg-white"
                    >
                        {SEDES_DISPONIBLES.map((s, i) => (
                            <option key={i} value={s}>{s}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        Área Técnica Principal
                    </label>
                    <select 
                        value={datos.area || AREAS_DISPONIBLES[0]} 
                        onChange={(e) => handleChange('area', e.target.value)}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition bg-white"
                    >
                        {AREAS_DISPONIBLES.map((a, i) => (
                            <option key={i} value={a}>{a}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5 text-slate-500" />
                        Idiomas Profesionales
                    </label>
                    <input 
                        type="text" 
                        value={datos.idiomas || ''} 
                        onChange={(e) => handleChange('idiomas', e.target.value)}
                        placeholder="Ej. Español, Inglés, Portugués"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                </div>

            </div>

            {/* Fila 3: Titular de Trayectoria y Resumen Ejecutivo */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
                
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Titular o Lema Profesional
                    </label>
                    <input 
                        type="text" 
                        value={datos.sobreTitulo || ''} 
                        onChange={(e) => handleChange('sobreTitulo', e.target.value)}
                        placeholder="Ej. Liderazgo jurídico centrado en la excelencia y la seguridad patrimonial."
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    />
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-semibold text-slate-700">
                            Resumen de Trayectoria y Práctica Profesional (Bio pública) *
                        </label>
                        <span className="text-[11px] text-slate-400">
                            {(datos.sobreTexto || '').length} caracteres
                        </span>
                    </div>
                    <textarea 
                        rows={4}
                        value={datos.sobreTexto || ''} 
                        onChange={(e) => handleChange('sobreTexto', e.target.value)}
                        placeholder="Describa su enfoque profesional, intervenciones más destacadas, especialización y visión técnica..."
                        className="w-full text-xs sm:text-sm p-3.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition leading-relaxed"
                    />
                    <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                        <Info className="w-3.5 h-3.5 text-blue-500" />
                        Este resumen es el texto principal que leerán los clientes potenciales al consultar su ficha en la landing page.
                    </p>
                </div>

            </div>

        </div>
    );
}
