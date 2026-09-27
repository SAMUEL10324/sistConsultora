import React, { useState } from 'react';
import { 
    GraduationCap, 
    Plus, 
    Edit2, 
    Trash2, 
    X, 
    Check, 
    Award,
    Building2,
    Calendar
} from 'lucide-react';

const TIPOS_POSGRADO = [
    'Doctorado',
    'Maestría / Máster',
    'Especialización',
    'Diplomatura Superior',
    'Certificación Profesional',
    'Posdoctorado'
];

export default function GestionPosgrados({ posgrados = [], onChange }) {
    const [modalAbierto, setModalAbierto] = useState(false);
    const [editandoIdx, setEditandoIdx] = useState(null);

    // Formulario temporal
    const [formPosgrado, setFormPosgrado] = useState({
        titulo: '',
        institucion: '',
        anio: '',
        tipo: 'Especialización'
    });

    const abrirNuevo = () => {
        setEditandoIdx(null);
        setFormPosgrado({
            titulo: '',
            institucion: '',
            anio: new Date().getFullYear().toString(),
            tipo: 'Especialización'
        });
        setModalAbierto(true);
    };

    const abrirEditar = (idx) => {
        setEditandoIdx(idx);
        setFormPosgrado({ ...posgrados[idx] });
        setModalAbierto(true);
    };

    const handleEliminar = (idx) => {
        if (confirm('¿Desea eliminar este registro académico?')) {
            const nuevos = posgrados.filter((_, i) => i !== idx);
            onChange(nuevos);
        }
    };

    const handleGuardar = (e) => {
        e.preventDefault();
        if (!formPosgrado.titulo.trim() || !formPosgrado.institucion.trim()) {
            alert('Por favor complete el título y la institución.');
            return;
        }

        let nuevos;
        if (editandoIdx !== null) {
            nuevos = [...posgrados];
            nuevos[editandoIdx] = { ...formPosgrado, id: formPosgrado.id || Date.now() };
        } else {
            nuevos = [...posgrados, { ...formPosgrado, id: Date.now() }];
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
                        <GraduationCap className="w-5 h-5 text-blue-600" />
                        Posgrados, Maestrías y Certificaciones
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Registre títulos de posgrado y acreditaciones para respaldar su solvencia técnica (RF-14.1).
                    </p>
                </div>
                <button
                    type="button"
                    onClick={abrirNuevo}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-xl text-xs font-bold transition cursor-pointer shadow-2xs"
                >
                    <Plus className="w-4 h-4" />
                    <span>Agregar Posgrado</span>
                </button>
            </div>

            {/* Listado de posgrados */}
            {posgrados.length === 0 ? (
                <div className="p-6 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-500">
                    <GraduationCap className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-600">No hay posgrados registrados aún</p>
                    <p className="text-slate-400 mt-0.5">Haga clic en "+ Agregar Posgrado" para incorporar sus títulos de especialización.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {posgrados.map((item, idx) => (
                        <div 
                            key={item.id || idx}
                            className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-blue-200 hover:shadow-xs transition group relative"
                        >
                            <div className="flex items-center justify-between text-xs mb-1.5">
                                <span className="font-bold text-blue-600 text-[10px] uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                                    {item.tipo || "Posgrado"}
                                </span>
                                <span className="text-slate-400 font-medium text-xs flex items-center gap-1">
                                    <Calendar className="w-3 h-3 text-slate-400" />
                                    {item.anio}
                                </span>
                            </div>

                            <h4 className="font-bold text-slate-800 text-sm leading-snug mb-1">
                                {item.titulo}
                            </h4>

                            <p className="text-xs text-slate-500 flex items-center gap-1.5">
                                <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <span>{item.institucion}</span>
                            </p>

                            {/* Acciones Editar y Eliminar */}
                            <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-end gap-2">
                                <button
                                    type="button"
                                    onClick={() => abrirEditar(idx)}
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                                    title="Editar posgrado"
                                >
                                    <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleEliminar(idx)}
                                    className="p-1.5 rounded-lg text-slate-500 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                                    title="Eliminar posgrado"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal para Crear / Editar Posgrado */}
            {modalAbierto && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-fadeIn">
                        
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                            <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                                <Award className="w-5 h-5 text-blue-600" />
                                {editandoIdx !== null ? 'Editar Posgrado' : 'Nuevo Posgrado o Certificación'}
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
                                    Nivel / Tipo de Formación *
                                </label>
                                <select
                                    value={formPosgrado.tipo}
                                    onChange={(e) => setFormPosgrado({ ...formPosgrado, tipo: e.target.value })}
                                    className="w-full text-xs sm:text-sm px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                                >
                                    {TIPOS_POSGRADO.map((t, i) => (
                                        <option key={i} value={t}>{t}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Título Obtenido o en Curso *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formPosgrado.titulo}
                                    onChange={(e) => setFormPosgrado({ ...formPosgrado, titulo: e.target.value })}
                                    placeholder="Ej. Doctorado en Derecho Económico"
                                    className="w-full text-xs sm:text-sm px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Universidad o Entidad Emisora *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formPosgrado.institucion}
                                    onChange={(e) => setFormPosgrado({ ...formPosgrado, institucion: e.target.value })}
                                    placeholder="Ej. Universidad de Buenos Aires (UBA) / IAE"
                                    className="w-full text-xs sm:text-sm px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Año de Egreso o Estado *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formPosgrado.anio}
                                    onChange={(e) => setFormPosgrado({ ...formPosgrado, anio: e.target.value })}
                                    placeholder="Ej. 2018 o En curso (Fase Tesis)"
                                    className="w-full text-xs sm:text-sm px-3.5 py-2 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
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
                                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition shadow-xs"
                                >
                                    {editandoIdx !== null ? 'Guardar Cambios' : 'Agregar Posgrado'}
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}
