import React, { useState } from 'react';
import { 
    GraduationCap, 
    Plus, 
    Edit2, 
    Trash2, 
    X, 
    Building2, 
    Calendar,
    Award
} from 'lucide-react';
import { toastExito, toastInfo } from '@/composables/useToast';

// Tipos oficiales de formación académica superior
const TIPOS_POSGRADO = [
    'Doctorado',
    'Maestría / Máster',
    'Especialización',
    'Diplomatura Superior',
    'Certificación Profesional Oficial',
    'Posdoctorado'
];

/**
 * Componente: GestionPosgrados
 * Permite el CRUD completo de la formación académica de posgrado, maestrías
 * y acreditaciones superiores del especialista.
 */
export default function GestionPosgrados({ 
    posgrados = [], 
    onChange 
}) {
    const [modalAbierto, setModalAbierto] = useState(false);
    const [indiceEdicion, setIndiceEdicion] = useState(null);
    const [erroresFormulario, setErroresFormulario] = useState({});

    // Estado temporal del formulario de posgrado
    const [formularioPosgrado, setFormularioPosgrado] = useState({
        tipo: 'Especialización',
        titulo: '',
        institucion: '',
        anio: new Date().getFullYear().toString()
    });

    // Abrir modal para nuevo posgrado
    const abrirModalNuevo = () => {
        setIndiceEdicion(null);
        setErroresFormulario({});
        setFormularioPosgrado({
            tipo: 'Especialización',
            titulo: '',
            institucion: '',
            anio: new Date().getFullYear().toString()
        });
        setModalAbierto(true);
    };

    // Abrir modal para editar un posgrado existente
    const abrirModalEditar = (indice) => {
        setIndiceEdicion(indice);
        setErroresFormulario({});
        const actual = posgrados[indice];
        setFormularioPosgrado({
            id: actual.id,
            tipo: actual.tipo || 'Especialización',
            titulo: actual.titulo || '',
            institucion: actual.institucion || '',
            anio: actual.anio || ''
        });
        setModalAbierto(true);
    };

    // Confirmar y eliminar un posgrado
    const manejarEliminar = (indice) => {
        const itemAEliminar = posgrados[indice];
        const confirmacion = window.confirm(
            `¿Desea eliminar la formación "${itemAEliminar?.titulo || 'seleccionada'}" de su legajo?`
        );
        if (!confirmacion) return;

        const nuevos = posgrados.filter((_, i) => i !== indice);
        onChange(nuevos);
        toastInfo('La titulación de posgrado fue eliminada del borrador.', 'Registro Eliminado');
    };

    // Guardar (crear o actualizar) posgrado en la lista
    const manejarGuardarPosgrado = (e) => {
        e.preventDefault();

        // Validaciones en español
        const errores = {};
        if (!formularioPosgrado.titulo.trim()) {
            errores.titulo = 'El título del posgrado o especialización es obligatorio.';
        }
        if (!formularioPosgrado.institucion.trim()) {
            errores.institucion = 'La institución universitaria emisora es obligatoria.';
        }
        if (!formularioPosgrado.anio.trim()) {
            errores.anio = 'El año o estado de cursada es obligatorio.';
        }

        if (Object.keys(errores).length > 0) {
            setErroresFormulario(errores);
            return;
        }

        let listaActualizada;
        if (indiceEdicion !== null) {
            listaActualizada = [...posgrados];
            listaActualizada[indiceEdicion] = {
                ...formularioPosgrado,
                id: formularioPosgrado.id || Date.now()
            };
            toastExito('Información académica actualizada correctamente.', 'Posgrado Modificado');
        } else {
            listaActualizada = [
                ...posgrados,
                {
                    ...formularioPosgrado,
                    id: Date.now()
                }
            ];
            toastExito('Nuevo posgrado incorporado a su perfil.', 'Posgrado Agregado');
        }

        onChange(listaActualizada);
        setModalAbierto(false);
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs mb-6 space-y-4">
            
            {/* Encabezado de la Sección */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                    <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                        <GraduationCap className="w-5 h-5 text-blue-600" />
                        <span>Posgrados, Maestrías y Certificaciones Superiores</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Acredite sus títulos de posgrado y formación académica superior para consolidar su perfil directivo.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={abrirModalNuevo}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-xl text-xs font-bold transition cursor-pointer shadow-2xs self-start sm:self-auto"
                >
                    <Plus className="w-4 h-4" />
                    <span>Agregar Posgrado</span>
                </button>
            </div>

            {/* Listado de Posgrados */}
            {posgrados.length === 0 ? (
                <div className="p-8 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-500">
                    <GraduationCap className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-700 text-sm">No tiene posgrados registrados aún</p>
                    <p className="text-slate-400 mt-1 max-w-md mx-auto">
                        Incorpore especializaciones, maestrías o certificaciones avaladas para enriquecer su presentación en el directorio.
                    </p>
                    <button
                        type="button"
                        onClick={abrirModalNuevo}
                        className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition cursor-pointer"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Cargar primera titulación</span>
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {posgrados.map((item, idx) => (
                        <div 
                            key={item.id || idx}
                            className="p-4 rounded-xl border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-blue-200 hover:shadow-xs transition relative flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between text-xs mb-1.5">
                                    <span className="font-bold text-blue-700 text-[10px] uppercase tracking-wider bg-blue-100/70 px-2 py-0.5 rounded border border-blue-200">
                                        {item.tipo || "Posgrado"}
                                    </span>
                                    <span className="text-slate-400 font-medium text-xs flex items-center gap-1">
                                        <Calendar className="w-3 h-3 text-slate-400" />
                                        <span>{item.anio}</span>
                                    </span>
                                </div>

                                <h4 className="font-bold text-slate-900 text-sm leading-snug mb-1">
                                    {item.titulo}
                                </h4>

                                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                    <span>{item.institucion}</span>
                                </p>
                            </div>

                            {/* Acciones Editar y Eliminar */}
                            <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-end gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => abrirModalEditar(idx)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                                    title="Editar posgrado"
                                >
                                    <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => manejarEliminar(idx)}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                                    title="Eliminar posgrado"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal CRUD: Crear / Editar Posgrado */}
            {modalAbierto && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 animate-fadeIn">
                        
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                            <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                                <GraduationCap className="w-5 h-5 text-blue-600" />
                                <span>{indiceEdicion !== null ? 'Editar Posgrado o Certificación' : 'Nuevo Posgrado o Certificación'}</span>
                            </h4>
                            <button
                                type="button"
                                onClick={() => setModalAbierto(false)}
                                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={manejarGuardarPosgrado} className="space-y-4">
                            
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Nivel / Categoría de Formación *
                                </label>
                                <select
                                    value={formularioPosgrado.tipo}
                                    onChange={(e) => setFormularioPosgrado({ ...formularioPosgrado, tipo: e.target.value })}
                                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                                >
                                    {TIPOS_POSGRADO.map((tipo, idx) => (
                                        <option key={idx} value={tipo}>{tipo}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Título Obtenido o Denominación Oficial *
                                </label>
                                <input
                                    type="text"
                                    value={formularioPosgrado.titulo}
                                    onChange={(e) => setFormularioPosgrado({ ...formularioPosgrado, titulo: e.target.value })}
                                    placeholder="Ej. Maestría en Derecho Empresario y Tributario"
                                    className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border transition ${
                                        erroresFormulario.titulo ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                                    }`}
                                />
                                {erroresFormulario.titulo && (
                                    <p className="text-[11px] text-red-500 mt-1">{erroresFormulario.titulo}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Universidad o Entidad Emisora *
                                </label>
                                <input
                                    type="text"
                                    value={formularioPosgrado.institucion}
                                    onChange={(e) => setFormularioPosgrado({ ...formularioPosgrado, institucion: e.target.value })}
                                    placeholder="Ej. Universidad de Buenos Aires (UBA) / Universidad Austral"
                                    className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border transition ${
                                        erroresFormulario.institucion ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                                    }`}
                                />
                                {erroresFormulario.institucion && (
                                    <p className="text-[11px] text-red-500 mt-1">{erroresFormulario.institucion}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Año de Egreso o Condición Académica *
                                </label>
                                <input
                                    type="text"
                                    value={formularioPosgrado.anio}
                                    onChange={(e) => setFormularioPosgrado({ ...formularioPosgrado, anio: e.target.value })}
                                    placeholder="Ej. 2021 o En curso (Fase de tesis)"
                                    className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border transition ${
                                        erroresFormulario.anio ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                                    }`}
                                />
                                {erroresFormulario.anio && (
                                    <p className="text-[11px] text-red-500 mt-1">{erroresFormulario.anio}</p>
                                )}
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={() => setModalAbierto(false)}
                                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
                                >
                                    Cancelar
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition shadow-xs cursor-pointer"
                                >
                                    {indiceEdicion !== null ? 'Guardar Cambios' : 'Registrar Posgrado'}
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}
