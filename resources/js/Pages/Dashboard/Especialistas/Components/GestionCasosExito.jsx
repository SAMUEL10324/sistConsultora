import React, { useState } from 'react';
import { 
    TrendingUp, 
    Plus, 
    Edit2, 
    Trash2, 
    CheckCircle2, 
    X, 
    Briefcase, 
    Building, 
    Award,
    Sparkles
} from 'lucide-react';

export default function GestionCasosExito({ casosExito = [], onChange }) {
    const [modalAbierto, setModalAbierto] = useState(false);
    const [editandoIdx, setEditandoIdx] = useState(null);

    // Formulario temporal
    const [formCaso, setFormCaso] = useState({
        titulo: '',
        cliente: '',
        descripcion: '',
        resultado: ''
    });

    const abrirNuevo = () => {
        setEditandoIdx(null);
        setFormCaso({
            titulo: '',
            cliente: '',
            descripcion: '',
            resultado: ''
        });
        setModalAbierto(true);
    };

    const abrirEditar = (idx) => {
        setEditandoIdx(idx);
        setFormCaso({ ...casosExito[idx] });
        setModalAbierto(true);
    };

    const handleEliminar = (idx) => {
        if (confirm('¿Está seguro de eliminar este caso de éxito?')) {
            const nuevos = casosExito.filter((_, i) => i !== idx);
            onChange(nuevos);
        }
    };

    const handleGuardar = (e) => {
        e.preventDefault();
        if (!formCaso.titulo.trim() || !formCaso.descripcion.trim() || !formCaso.resultado.trim()) {
            alert('Por favor complete los campos requeridos (Título, Descripción y Resultado).');
            return;
        }

        let nuevos;
        if (editandoIdx !== null) {
            nuevos = [...casosExito];
            nuevos[editandoIdx] = { ...formCaso, id: formCaso.id || Date.now() };
        } else {
            nuevos = [...casosExito, { ...formCaso, id: Date.now() }];
        }

        onChange(nuevos);
        setModalAbierto(false);
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 space-y-4">
            
            {/* Header del bloque */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                        Casos de Éxito e Intervenciones Relevantes
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Exponga resoluciones emblemáticas y logros técnicos verificables de su gestión (RF-14.2).
                    </p>
                </div>
                <button
                    type="button"
                    onClick={abrirNuevo}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold transition cursor-pointer shadow-2xs"
                >
                    <Plus className="w-4 h-4" />
                    <span>Nuevo Caso de Éxito</span>
                </button>
            </div>

            {/* Listado de casos */}
            {casosExito.length === 0 ? (
                <div className="p-6 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-500">
                    <TrendingUp className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600">Aún no ha documentado casos de éxito</p>
                    <p className="text-slate-400 mt-0.5">Haga clic en "+ Nuevo Caso de Éxito" para evidenciar su experiencia técnica resolutiva.</p>
                </div>
            ) : (
                <div className="space-y-3.5">
                    {casosExito.map((caso, idx) => (
                        <div 
                            key={caso.id || idx}
                            className="p-4 rounded-xl border border-slate-200 bg-white hover:border-emerald-200 hover:shadow-xs transition relative group"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                                    <span>{caso.titulo}</span>
                                </h4>
                                
                                <div className="flex items-center gap-2">
                                    {caso.cliente && (
                                        <span className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                                            {caso.cliente}
                                        </span>
                                    )}

                                    {/* Acciones */}
                                    <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                                        <button
                                            type="button"
                                            onClick={() => abrirEditar(idx)}
                                            className="p-1 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                                            title="Editar caso"
                                        >
                                            <Edit2 className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleEliminar(idx)}
                                            className="p-1 rounded-md text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                                            title="Eliminar caso"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                                {caso.descripcion}
                            </p>

                            <div className="flex items-start gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50/80 p-2.5 rounded-xl border border-emerald-100">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-bold text-emerald-900">Impacto / Resultado:</span>{' '}
                                    <span>{caso.resultado}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal Crear / Editar Caso de Éxito */}
            {modalAbierto && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-fadeIn">
                        
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                            <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                                <Award className="w-5 h-5 text-emerald-600" />
                                {editandoIdx !== null ? 'Editar Caso de Éxito' : 'Registrar Nuevo Caso de Éxito'}
                            </h4>
                            <button
                                type="button"
                                onClick={() => setModalAbierto(false)}
                                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={handleGuardar} className="space-y-4">
                            
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Título de la Intervención / Caso *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formCaso.titulo}
                                    onChange={(e) => setFormCaso({ ...formCaso, titulo: e.target.value })}
                                    placeholder="Ej. Reestructuración Societaria y Blindaje Grupo Agro-Sur"
                                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Cliente / Sector Industrial
                                </label>
                                <input
                                    type="text"
                                    value={formCaso.cliente}
                                    onChange={(e) => setFormCaso({ ...formCaso, cliente: e.target.value })}
                                    placeholder="Ej. Sector Agroexportador / Multinacional de Energía"
                                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Descripción del Desafío y Tareas Realizadas *
                                </label>
                                <textarea
                                    rows={3}
                                    required
                                    value={formCaso.descripcion}
                                    onChange={(e) => setFormCaso({ ...formCaso, descripcion: e.target.value })}
                                    placeholder="Explique el conflicto o requerimiento abordado, la estrategia legal o contable diseñada y cómo se articuló..."
                                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-emerald-800 mb-1">
                                    Resultado / Impacto Cuantitativo o Cualitativo Alcanzado *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formCaso.resultado}
                                    onChange={(e) => setFormCaso({ ...formCaso, resultado: e.target.value })}
                                    placeholder="Ej. Mitigación del 100% de la contingencia fiscal y ahorro del 28%."
                                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-emerald-300 bg-emerald-50/30 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                                />
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setModalAbierto(false)}
                                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-xs"
                                >
                                    {editandoIdx !== null ? 'Guardar Cambios' : 'Registrar Caso'}
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}
