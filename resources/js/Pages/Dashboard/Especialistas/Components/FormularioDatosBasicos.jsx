import React, { useRef } from 'react';
import { 
    User, 
    Briefcase, 
    MapPin, 
    Globe, 
    Award, 
    Camera, 
    Info, 
    Sparkles, 
    Trash2, 
    Upload
} from 'lucide-react';

// Opciones predeterminadas de sedes institucionales en caso de no provenir de la base de datos
const SEDES_POR_DEFECTO = [
    "Sede Central - Ciudad de Buenos Aires",
    "Sede Córdoba Centro",
    "Sede Santa Fe - Rosario",
    "Sede Mendoza Cuyo",
    "Sede Neuquén Patagonia",
    "Sede Salta Noroeste"
];

// Opciones predeterminadas de áreas técnicas de consultoría
const AREAS_POR_DEFECTO = [
    "Seguridad Jurídica",
    "Auditoría Económica",
    "Consultoría Estratégica",
    "Compliance y Ética Corporativa",
    "Gestión Tributaria y Fiscal"
];

/**
 * Componente: FormularioDatosBasicos
 * Permite al especialista autogestionar su información personal, credenciales
 * profesionales, foto de perfil y biografía pública curricular.
 */
export default function FormularioDatosBasicos({ 
    datos = {}, 
    onChange, 
    sedes = [], 
    areas = [],
    errores = {} 
}) {
    const inputArchivoFotoRef = useRef(null);

    // Normalizar sedes y áreas disponibles
    const listaSedes = (sedes && sedes.length > 0) 
        ? sedes.map(s => (typeof s === 'string' ? s : (s.nombre || s.name)))
        : SEDES_POR_DEFECTO;

    const listaAreas = (areas && areas.length > 0) 
        ? areas.map(a => (typeof a === 'string' ? a : (a.nombre || a.name)))
        : AREAS_POR_DEFECTO;

    // Actualizador de un campo individual
    const manejarCambio = (campo, valor) => {
        onChange({ ...datos, [campo]: valor });
    };

    // Manejo de carga de archivo de foto de perfil
    const manejarSeleccionFoto = (evento) => {
        const archivo = evento.target.files && evento.target.files[0];
        if (!archivo) return;

        // Validar tipo de imagen
        if (!archivo.type.startsWith('image/')) {
            alert('Por favor seleccione un archivo de imagen válido (JPG, PNG o WEBP).');
            return;
        }

        // Crear URL temporal para previsualización inmediata en el navegador
        const urlVistaPrevia = URL.createObjectURL(archivo);

        onChange({
            ...datos,
            fotoPerfil: urlVistaPrevia,
            fotoArchivo: archivo
        });
    };

    // Quitar foto de perfil actual
    const manejarQuitarFoto = () => {
        onChange({
            ...datos,
            fotoPerfil: '',
            fotoArchivo: null
        });
        if (inputArchivoFotoRef.current) {
            inputArchivoFotoRef.current.value = '';
        }
    };

    // Imagen efectiva a mostrar o avatar genérico con iniciales
    const fotoActual = datos.fotoPerfil || datos.image || '';
    const nombreMostrar = datos.nombre || datos.name || '';
    const iniciales = nombreMostrar
        ? nombreMostrar.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('').toUpperCase()
        : 'EP';

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 space-y-6">
            
            {/* Encabezado de la Sección */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-600" />
                        <span>Información Profesional y Credenciales</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Defina sus credenciales oficiales, cargo institucional, años de ejercicio y síntesis curricular visible en el directorio.
                    </p>
                </div>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    Autogestión Curricular
                </span>
            </div>

            {/* Fila 1: Fotografía de Perfil y Datos de Identificación */}
            <div className="flex flex-col sm:flex-row items-start gap-6 pt-1">
                
                {/* Gestión de Foto de Perfil */}
                <div className="flex flex-col items-center shrink-0">
                    <div className="relative group">
                        {fotoActual ? (
                            <img 
                                src={fotoActual} 
                                alt={nombreMostrar || 'Foto de especialista'} 
                                className="w-28 h-28 rounded-2xl object-cover border-4 border-slate-50 shadow-md ring-1 ring-slate-200"
                            />
                        ) : (
                            <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-blue-700 to-slate-800 text-white flex items-center justify-center text-xl font-bold shadow-md ring-1 ring-slate-200">
                                {iniciales}
                            </div>
                        )}

                        {/* Botón flotante para activar el selector de archivo */}
                        <button
                            type="button"
                            onClick={() => inputArchivoFotoRef.current?.click()}
                            className="absolute bottom-1 right-1 p-2 rounded-xl bg-slate-900/85 hover:bg-slate-900 text-white shadow-md transition cursor-pointer"
                            title="Subir o cambiar fotografía de perfil"
                        >
                            <Camera className="w-4 h-4" />
                        </button>

                        {/* Input de archivo oculto */}
                        <input 
                            ref={inputArchivoFotoRef}
                            type="file" 
                            accept="image/jpeg,image/png,image/webp" 
                            onChange={manejarSeleccionFoto}
                            className="hidden"
                        />
                    </div>

                    <span className="text-[11px] font-medium text-slate-500 mt-2">
                        Foto Curricular
                    </span>

                    <div className="flex items-center gap-1.5 mt-2">
                        <button
                            type="button"
                            onClick={() => inputArchivoFotoRef.current?.click()}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                        >
                            <Upload className="w-3 h-3" />
                            <span>Subir foto</span>
                        </button>

                        {fotoActual && (
                            <>
                                <span className="text-slate-300">•</span>
                                <button
                                    type="button"
                                    onClick={manejarQuitarFoto}
                                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-800 hover:underline cursor-pointer"
                                    title="Quitar foto"
                                >
                                    <Trash2 className="w-3 h-3" />
                                    <span>Quitar</span>
                                </button>
                            </>
                        )}
                    </div>
                </div>

                {/* Campos: Nombre, Cargo, Años de Trayectoria y Matrícula */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                    
                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Nombre y Título Profesional *
                        </label>
                        <input 
                            type="text" 
                            value={datos.nombre || datos.name || ''} 
                            onChange={(e) => manejarCambio('nombre', e.target.value)}
                            placeholder="Ej. Dr. Ricardo Alarcón de la Vega"
                            className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border transition ${
                                errores.nombre ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                            }`}
                        />
                        {errores.nombre && (
                            <p className="text-[11px] text-red-500 mt-1">{errores.nombre}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Cargo Institucional en SEJ Consultora *
                        </label>
                        <input 
                            type="text" 
                            value={datos.cargo || datos.role || ''} 
                            onChange={(e) => manejarCambio('cargo', e.target.value)}
                            placeholder="Ej. Socio Senior - Seguridad Económica"
                            className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border transition ${
                                errores.cargo ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                            }`}
                        />
                        {errores.cargo && (
                            <p className="text-[11px] text-red-500 mt-1">{errores.cargo}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center justify-between">
                            <span className="flex items-center gap-1.5">
                                <Briefcase className="w-3.5 h-3.5 text-blue-600" />
                                Años de Ejercicio Profesional *
                            </span>
                        </label>
                        <input 
                            type="text" 
                            value={datos.experiencia || datos.experience || ''} 
                            onChange={(e) => manejarCambio('experiencia', e.target.value)}
                            placeholder="Ej. 22 años de trayectoria profesional"
                            className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition font-medium"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-slate-500" />
                            Matrícula / Registro Colegiado Oficial *
                        </label>
                        <input 
                            type="text" 
                            value={datos.matricula || ''} 
                            onChange={(e) => manejarCambio('matricula', e.target.value)}
                            placeholder="Ej. CPACF T° 88 F° 412 / CPCE T° XLV F° 128"
                            className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition"
                        />
                    </div>

                </div>

            </div>

            {/* Fila 2: Sede de Adscripción, Área Técnica e Idiomas */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        Sede de Adscripción *
                    </label>
                    <select 
                        value={datos.sede || listaSedes[0]} 
                        onChange={(e) => manejarCambio('sede', e.target.value)}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition bg-white"
                    >
                        {listaSedes.map((sedeOpcion, indice) => (
                            <option key={indice} value={sedeOpcion}>
                                {sedeOpcion}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                        Área Técnica de Especialización *
                    </label>
                    <select 
                        value={datos.area || listaAreas[0]} 
                        onChange={(e) => manejarCambio('area', e.target.value)}
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition bg-white"
                    >
                        {listaAreas.map((areaOpcion, indice) => (
                            <option key={indice} value={areaOpcion}>
                                {areaOpcion}
                            </option>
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
                        onChange={(e) => manejarCambio('idiomas', e.target.value)}
                        placeholder="Ej. Español, Inglés, Portugués"
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

            </div>

            {/* Fila 3: Lema Profesional y Resumen de Trayectoria (Bio pública) */}
            <div className="space-y-4 pt-2 border-t border-slate-100">
                
                <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Titular o Síntesis de Enfoque Profesional
                    </label>
                    <input 
                        type="text" 
                        value={datos.lemaProfesional || datos.sobreTitulo || ''} 
                        onChange={(e) => {
                            manejarCambio('lemaProfesional', e.target.value);
                            manejarCambio('sobreTitulo', e.target.value);
                        }}
                        placeholder="Ej. Asesoramiento jurídico estratégico centrado en la protección patrimonial y resolución de contingencias."
                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <div>
                    <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-semibold text-slate-700">
                            Resumen de Trayectoria y Práctica Profesional (Biografía pública) *
                        </label>
                        <span className="text-[11px] text-slate-400">
                            {((datos.biografia || datos.sobreTexto || '').length)} caracteres
                        </span>
                    </div>
                    <textarea 
                        rows={4}
                        value={datos.biografia || datos.sobreTexto || ''} 
                        onChange={(e) => {
                            manejarCambio('biografia', e.target.value);
                            manejarCambio('sobreTexto', e.target.value);
                        }}
                        placeholder="Describa su enfoque profesional, principales áreas de práctica, sectores industriales asesorados y visión estratégica..."
                        className={`w-full text-xs sm:text-sm p-3.5 rounded-xl border transition leading-relaxed ${
                            errores.biografia ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                        }`}
                    />
                    <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-1">
                        <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                        <span>Este contenido constituye el texto principal visible para los clientes que consulten su perfil en el directorio web.</span>
                    </p>
                </div>

            </div>

        </div>
    );
}
