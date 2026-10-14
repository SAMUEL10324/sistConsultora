import React, { useState } from 'react';
import { 
    TrendingUp, 
    Plus, 
    Edit2, 
    Trash2, 
    CheckCircle2, 
    X, 
    Briefcase, 
    Sparkles,
    Calendar,
    Building2,
    Shield
} from 'lucide-react';
import { toastExito, toastInfo } from '@/composables/useToast';

/**
 * Componente: GestionCasosExito
 * Permite el CRUD completo de casos de éxito, resoluciones e intervenciones
 * profesionales destacadas del especialista para respaldar su solvencia en el directorio.
 */
export default function GestionCasosExito({ 
    casosExito = [], 
    onChange 
}) {
    const [modalAbierto, setModalAbierto] = useState(false);
    const [indiceEdicion, setIndiceEdicion] = useState(null);
    const [erroresFormulario, setErroresFormulario] = useState({});

    // Estado del formulario de caso
    const [formularioCaso, setFormularioCaso] = useState({
        titulo: '',
        cliente: '',
        descripcion: '',
        resultado: '',
        anio: new Date().getFullYear().toString()
    });

    // Abrir modal para crear nuevo caso
    const abrirModalNuevo = () => {
        setIndiceEdicion(null);
        setErroresFormulario({});
        setFormularioCaso({
            titulo: '',
            cliente: '',
            descripcion: '',
            resultado: '',
            anio: new Date().getFullYear().toString()
        });
        setModalAbierto(true);
    };

    // Abrir modal para editar un caso existente
    const abrirModalEditar = (indice) => {
        setIndiceEdicion(indice);
        setErroresFormulario({});
        const casoActual = casosExito[indice];
        setFormularioCaso({
            id: casoActual.id,
            titulo: casoActual.titulo || '',
            cliente: casoActual.cliente || '',
            descripcion: casoActual.descripcion || '',
            resultado: casoActual.resultado || '',
            anio: casoActual.anio || new Date().getFullYear().toString()
        });
        setModalAbierto(true);
    };

    // Confirmar y eliminar caso de éxito
    const manejarEliminar = (indice) => {
        const casoAEliminar = casosExito[indice];
        const confirmacion = window.confirm(
            `¿Confirma que desea eliminar el caso de éxito "${casoAEliminar?.titulo || 'seleccionado'}"?`
        );
        if (!confirmacion) return;

        const nuevosCasos = casosExito.filter((_, i) => i !== indice);
        onChange(nuevosCasos);
        toastInfo('El caso de éxito fue removido del borrador.', 'Registro Eliminado');
    };

    // Guardar (crear o actualizar) caso en la lista
    const manejarGuardarCaso = (e) => {
        e.preventDefault();

        // Validaciones en español
        const errores = {};
        if (!formularioCaso.titulo.trim()) {
            errores.titulo = 'El título del caso o intervención es obligatorio.';
        }
        if (!formularioCaso.descripcion.trim()) {
            errores.descripcion = 'La descripción de la estrategia o tarea es obligatoria.';
        }
        if (!formularioCaso.resultado.trim()) {
            errores.resultado = 'El resultado o impacto obtenido es obligatorio.';
        }

        if (Object.keys(errores).length > 0) {
            setErroresFormulario(errores);
            return;
        }

        let listaActualizada;
        if (indiceEdicion !== null) {
            listaActualizada = [...casosExito];
            listaActualizada[indiceEdicion] = {
                ...formularioCaso,
                id: formularioCaso.id || Date.now()
            };
            toastExito('Caso de éxito actualizado correctamente.', 'Cambio Registrado');
        } else {
            listaActualizada = [
                ...casosExito,
                {
                    ...formularioCaso,
                    id: Date.now()
                }
            ];
            toastExito('Nuevo caso de éxito incorporado a su perfil.', 'Caso Registrado');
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
                        <TrendingUp className="w-5 h-5 text-emerald-600" />
                        <span>Casos de Éxito e Intervenciones Relevantes</span>
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Exponga actuaciones emblemáticas y resultados concretos que respalden su solvencia profesional ante los clientes.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={abrirModalNuevo}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold transition cursor-pointer shadow-2xs self-start sm:self-auto"
                >
                    <Plus className="w-4 h-4" />
                    <span>Nuevo Caso de Éxito</span>
                </button>
            </div>

            {/* Listado de Casos de Éxito */}
            {casosExito.length === 0 ? (
                <div className="p-8 rounded-xl bg-slate-50 border border-dashed border-slate-200 text-center text-xs text-slate-500">
                    <TrendingUp className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-700 text-sm">No registra casos de éxito aún</p>
                    <p className="text-slate-400 mt-1 max-w-md mx-auto">
                        Documente sus actuaciones más representativas para evidenciar la efectividad de sus intervenciones ante empresas e instituciones.
                    </p>
                    <button
                        type="button"
                        onClick={abrirModalNuevo}
                        className="mt-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition cursor-pointer"
                    >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Comenzar a registrar</span>
                    </button>
                </div>
            ) : (
                <div className="space-y-3.5">
                    {casosExito.map((caso, idx) => (
                        <div 
                            key={caso.id || idx}
                            className="p-4 rounded-xl border border-slate-200 bg-white hover:border-emerald-200 hover:shadow-xs transition"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                                <div className="space-y-1">
                                    <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                                        <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                                        <span>{caso.titulo}</span>
                                    </h4>
                                    
                                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                                        {caso.cliente && (
                                            <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-100 flex items-center gap-1">
                                                <Building2 className="w-3 h-3" />
                                                <span>{caso.cliente}</span>
                                            </span>
                                        )}
                                        {caso.anio && (
                                            <span className="text-slate-400 flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                <span>Año {caso.anio}</span>
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Botones de Acción (Editar / Eliminar) */}
                                <div className="flex items-center gap-1 shrink-0 self-end sm:self-start">
                                    <button
                                        type="button"
                                        onClick={() => abrirModalEditar(idx)}
                                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                                        title="Editar este caso"
                                    >
                                        <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => manejarEliminar(idx)}
                                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition cursor-pointer"
                                        title="Eliminar este caso"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed mb-3">
                                {caso.descripcion}
                            </p>

                            <div className="flex items-start gap-2 text-xs font-semibold text-emerald-800 bg-emerald-50/80 p-2.5 rounded-xl border border-emerald-100">
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                <div>
                                    <span className="font-bold text-emerald-900">Impacto / Resultado Acreditado:</span>{' '}
                                    <span className="font-normal text-emerald-950">{caso.resultado}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal CRUD: Crear / Editar Caso de Éxito */}
            {modalAbierto && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 animate-fadeIn">
                        
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
                            <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-emerald-600" />
                                <span>{indiceEdicion !== null ? 'Editar Caso de Éxito' : 'Registrar Nuevo Caso de Éxito'}</span>
                            </h4>
                            <button
                                type="button"
                                onClick={() => setModalAbierto(false)}
                                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <form onSubmit={manejarGuardarCaso} className="space-y-4">
                            
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Título de la Intervención / Caso *
                                </label>
                                <input
                                    type="text"
                                    value={formularioCaso.titulo}
                                    onChange={(e) => setFormularioCaso({ ...formularioCaso, titulo: e.target.value })}
                                    placeholder="Ej. Reestructuración Societaria y Blindaje de Activos Grupo Agro-Sur"
                                    className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border transition ${
                                        erroresFormulario.titulo ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                                    }`}
                                />
                                {erroresFormulario.titulo && (
                                    <p className="text-[11px] text-red-500 mt-1">{erroresFormulario.titulo}</p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Cliente o Sector Industrial
                                    </label>
                                    <input
                                        type="text"
                                        value={formularioCaso.cliente}
                                        onChange={(e) => setFormularioCaso({ ...formularioCaso, cliente: e.target.value })}
                                        placeholder="Ej. Sector Agroexportador / Multinacional de Energía"
                                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                                        Año de la Intervención
                                    </label>
                                    <input
                                        type="text"
                                        value={formularioCaso.anio}
                                        onChange={(e) => setFormularioCaso({ ...formularioCaso, anio: e.target.value })}
                                        placeholder="Ej. 2024"
                                        className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 mb-1">
                                    Descripción del Conflicto y Tareas Realizadas *
                                </label>
                                <textarea
                                    rows={3}
                                    value={formularioCaso.descripcion}
                                    onChange={(e) => setFormularioCaso({ ...formularioCaso, descripcion: e.target.value })}
                                    placeholder="Detalle el requerimiento abordado, la estrategia jurídica o económica diseñada y las fases de implementación..."
                                    className={`w-full text-xs sm:text-sm p-3 rounded-xl border transition leading-relaxed ${
                                        erroresFormulario.descripcion ? 'border-red-400 focus:ring-red-400' : 'border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500'
                                    }`}
                                />
                                {erroresFormulario.descripcion && (
                                    <p className="text-[11px] text-red-500 mt-1">{erroresFormulario.descripcion}</p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-emerald-900 mb-1">
                                    Resultado / Impacto Cuantitativo o Cualitativo Logrado *
                                </label>
                                <input
                                    type="text"
                                    value={formularioCaso.resultado}
                                    onChange={(e) => setFormularioCaso({ ...formularioCaso, resultado: e.target.value })}
                                    placeholder="Ej. Mitigación del 100% de la contingencia fiscal y ahorro operativo del 28%."
                                    className={`w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border bg-emerald-50/30 transition ${
                                        erroresFormulario.resultado ? 'border-red-400 focus:ring-red-400' : 'border-emerald-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500'
                                    }`}
                                />
                                {erroresFormulario.resultado && (
                                    <p className="text-[11px] text-red-500 mt-1">{erroresFormulario.resultado}</p>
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
                                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition shadow-xs cursor-pointer"
                                >
                                    {indiceEdicion !== null ? 'Guardar Modificaciones' : 'Registrar Caso'}
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            )}

        </div>
    );
}
