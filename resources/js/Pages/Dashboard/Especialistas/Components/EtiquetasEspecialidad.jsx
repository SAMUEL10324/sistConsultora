import React, { useState } from 'react';
import { Tag, Plus, X, Sparkles, Info } from 'lucide-react';

// Sugerencias técnicas profesionales y corporativas de la consultora
const SUGERENCIAS_ESPECIALIDADES = [
    "Derecho Societario",
    "Fusiones y Adquisiciones",
    "Blindaje Patrimonial",
    "Arbitraje Comercial",
    "Auditoría Forense",
    "Compliance Penal",
    "Planificación Fiscal",
    "Litigios Comerciales",
    "Derecho Concursal",
    "Peritaje Contable",
    "Holdings y Fideicomisos",
    "Protección de Activos",
    "Contratación Internacional",
    "Prevención de Lavado (PLAFT)",
    "Derecho Laboral Empresarial",
    "Reestructuración de Pasivos"
];

/**
 * Componente: EtiquetasEspecialidad
 * Permite al especialista asociar y administrar las etiquetas de especialización técnica.
 * Estas palabras clave son utilizadas en los filtros de búsqueda del directorio público de la web.
 */
export default function EtiquetasEspecialidad({ 
    tags = [], 
    etiquetas, 
    onChange 
}) {
    const [valorEntrada, setValorEntrada] = useState('');

    // Soportar tanto la prop "tags" como "etiquetas" para compatibilidad
    const listaEtiquetas = Array.isArray(etiquetas) ? etiquetas : (Array.isArray(tags) ? tags : []);

    // Agregar una o varias etiquetas (manejando separación por comas)
    const agregarEtiquetas = (texto) => {
        if (!texto || !texto.trim()) return;

        // Separar por comas en caso de que se pegue una lista
        const fragmentos = texto
            .split(',')
            .map(t => t.trim())
            .filter(t => t.length > 0);

        // Evitar duplicados no distinguiendo mayúsculas/minúsculas
        const nuevasEtiquetas = [...listaEtiquetas];
        fragmentos.forEach(fragmento => {
            const yaExiste = nuevasEtiquetas.some(
                existente => existente.toLowerCase() === fragmento.toLowerCase()
            );
            if (!yaExiste) {
                nuevasEtiquetas.push(fragmento);
            }
        });

        onChange(nuevasEtiquetas);
        setValorEntrada('');
    };

    // Manejar tecla Enter o coma para inserción rápida
    const manejarTeclaPresionada = (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            agregarEtiquetas(valorEntrada);
        }
    };

    // Remover etiqueta por índice
    const manejarEliminarEtiqueta = (indiceAEliminar) => {
        const nuevas = listaEtiquetas.filter((_, idx) => idx !== indiceAEliminar);
        onChange(nuevas);
    };

    // Agregar desde el banco de sugerencias
    const manejarAgregarSugerencia = (sugerencia) => {
        const yaExiste = listaEtiquetas.some(
            t => t.toLowerCase() === sugerencia.toLowerCase()
        );
        if (!yaExiste) {
            onChange([...listaEtiquetas, sugerencia]);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 space-y-5">
            
            {/* Encabezado del bloque */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <Tag className="w-5 h-5 text-blue-600" />
                        <span>Etiquetas de Especialización Técnica</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Asocie materias específicas de práctica para permitir la indexación y filtrado en el directorio público de clientes.
                    </p>
                </div>
                <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    Filtros de Búsqueda
                </span>
            </div>

            {/* Entrada para escribir etiquetas */}
            <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
                    <span>Escriba una o varias etiquetas (separadas por coma o pulsando Enter):</span>
                    <span className="text-xs text-blue-600 font-bold">
                        {listaEtiquetas.length} asignadas
                    </span>
                </label>

                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <input 
                            type="text" 
                            value={valorEntrada}
                            onChange={(e) => setValorEntrada(e.target.value)}
                            onKeyDown={manejarTeclaPresionada}
                            placeholder="Ej. Fusiones y Adquisiciones, Blindaje Patrimonial, Auditoría Forense..."
                            className="w-full text-xs sm:text-sm pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                        {valorEntrada && (
                            <button
                                type="button"
                                onClick={() => setValorEntrada('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                                title="Limpiar campo"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => agregarEtiquetas(valorEntrada)}
                        disabled={!valorEntrada.trim()}
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Agregar</span>
                    </button>
                </div>

                <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Puede ingresar varias etiquetas separadas por comas (ej. "Contratos Comerciales, Sociedades, Fideicomisos").</span>
                </p>
            </div>

            {/* Listado de etiquetas activas */}
            <div>
                <span className="text-xs font-semibold text-slate-600 block mb-2">
                    Etiquetas Activas en su Perfil Profesional:
                </span>

                {listaEtiquetas.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-400">
                        Aún no ha asociado materias de especialización. Escriba en el campo superior o seleccione de las sugerencias directivas.
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {listaEtiquetas.map((etiqueta, idx) => (
                            <span 
                                key={idx}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold group shadow-2xs"
                            >
                                <span>#{etiqueta}</span>
                                <button
                                    type="button"
                                    onClick={() => manejarEliminarEtiqueta(idx)}
                                    className="w-4 h-4 rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-200 hover:text-blue-800 transition cursor-pointer"
                                    title={`Eliminar especialidad ${etiqueta}`}
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Sugerencias Frecuentes Institucionales */}
            <div className="pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Sugerencias de Materias Frecuentes en SEJ Consultora:</span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                    {SUGERENCIAS_ESPECIALIDADES.map((sugerencia, i) => {
                        const yaAsignada = listaEtiquetas.some(
                            t => t.toLowerCase() === sugerencia.toLowerCase()
                        );
                        if (yaAsignada) return null;

                        return (
                            <button
                                key={i}
                                type="button"
                                onClick={() => manejarAgregarSugerencia(sugerencia)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800 transition cursor-pointer"
                            >
                                <Plus className="w-3 h-3 text-slate-400" />
                                <span>{sugerencia}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}
