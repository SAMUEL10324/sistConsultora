import React, { useState } from 'react';
import { Tag, Plus, X, Sparkles, Filter, Info } from 'lucide-react';

const SUGERENCIAS_TAGS = [
    "Derecho Mercantil",
    "Fusiones y Adquisiciones",
    "Blindaje Patrimonial",
    "Arbitraje Comercial",
    "Auditoría Forense",
    "Compliance Penal",
    "Planificación Fiscal",
    "Litigios Societarios",
    "Derecho Concursal",
    "Peritaje Contable",
    "Holdings y Fideicomisos",
    "Protección de Activos",
    "Contratación Internacional",
    "Prevención de Lavado (PLAFT)"
];

export default function EtiquetasEspecialidad({ tags = [], onChange }) {
    const [inputValue, setInputValue] = useState('');

    // Agregar una o varias etiquetas (manejando separación por comas)
    const agregarEtiquetas = (texto) => {
        if (!texto || !texto.trim()) return;

        // Separar por comas
        const partes = texto
            .split(',')
            .map(t => t.trim())
            .filter(t => t.length > 0);

        // Evitar duplicados
        const nuevosTags = [...tags];
        partes.forEach(p => {
            if (!nuevosTags.some(existente => existente.toLowerCase() === p.toLowerCase())) {
                nuevosTags.push(p);
            }
        });

        onChange(nuevosTags);
        setInputValue('');
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            agregarEtiquetas(inputValue);
        }
    };

    const handleRemoveTag = (indexToRemove) => {
        const nuevos = tags.filter((_, idx) => idx !== indexToRemove);
        onChange(nuevos);
    };

    const handleAgregarSugerencia = (sug) => {
        if (!tags.some(t => t.toLowerCase() === sug.toLowerCase())) {
            onChange([...tags, sug]);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 space-y-5">
            
            {/* Header del bloque */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <Tag className="w-5 h-5 text-blue-600" />
                        Etiquetas de Especialización Técnica (Filtros Web)
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Asocie palabras clave para que los clientes encuentren su perfil al filtrar en la landing page (RF-14.3).
                    </p>
                </div>
                <span className="text-[11px] font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-full">
                    RF-14.3
                </span>
            </div>

            {/* Input para agregar etiquetas */}
            <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
                    <span>Escriba una o varias etiquetas (separadas por comas o presionando Enter):</span>
                    <span className="text-xs text-blue-600 font-bold">{tags.length} asignadas</span>
                </label>

                <div className="flex gap-2">
                    <div className="relative flex-1">
                        <input 
                            type="text" 
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Ej. Blindaje Patrimonial, Fusiones y Adquisiciones, Auditoría Forense..."
                            className="w-full text-xs sm:text-sm pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        />
                        {inputValue && (
                            <button
                                type="button"
                                onClick={() => setInputValue('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => agregarEtiquetas(inputValue)}
                        disabled={!inputValue.trim()}
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Agregar</span>
                    </button>
                </div>

                <p className="text-[11px] text-slate-400 mt-1.5 flex items-center gap-1">
                    <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    Puede pegar texto con múltiples etiquetas separadas por comas (ej: "Derecho Civil, Contratos, Auditoría").
                </p>
            </div>

            {/* Listado de etiquetas activas */}
            <div>
                <span className="text-xs font-semibold text-slate-600 block mb-2">
                    Etiquetas Activas en su Perfil:
                </span>

                {tags.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-400">
                        Aún no ha agregado etiquetas de especialidad técnica. Escriba arriba o seleccione de las sugerencias.
                    </div>
                ) : (
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag, idx) => (
                            <span 
                                key={idx}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-200 text-xs font-semibold group shadow-2xs"
                            >
                                <span>#{tag}</span>
                                <button
                                    type="button"
                                    onClick={() => handleRemoveTag(idx)}
                                    className="w-4 h-4 rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-200 hover:text-blue-800 transition cursor-pointer"
                                    title={`Eliminar ${tag}`}
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Sugerencias Rápidas */}
            <div className="pt-2 border-t border-slate-100">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Sugerencias Frecuentes de la Consultora:
                </span>
                <div className="flex flex-wrap gap-1.5">
                    {SUGERENCIAS_TAGS.map((sug, i) => {
                        const yaAsignada = tags.some(t => t.toLowerCase() === sug.toLowerCase());
                        if (yaAsignada) return null;

                        return (
                            <button
                                key={i}
                                type="button"
                                onClick={() => handleAgregarSugerencia(sug)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800 transition cursor-pointer"
                            >
                                <Plus className="w-3 h-3 text-slate-400" />
                                {sug}
                            </button>
                        );
                    })}
                </div>
            </div>

        </div>
    );
}
