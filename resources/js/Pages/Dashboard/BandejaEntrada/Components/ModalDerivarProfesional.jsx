import React, { useEffect, useState } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, UserCheck, Layers, FileText, AlertCircle, Users } from 'lucide-react';

export default function ModalDerivarProfesional({
    solicitud,
    profesionales = [],
    areas = [],
    isOpen,
    onClose,
    onDerivar
}) {
    const [tipoDestino, setTipoDestino] = useState('profesional'); // 'profesional' | 'area'
    const [profesionalId, setProfesionalId] = useState('');
    const [areaId, setAreaId] = useState('');
    const [observacion, setObservacion] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        if (isOpen && solicitud) {
            setTipoDestino('profesional');
            setProfesionalId(solicitud.profesional_asignado_id || (profesionales[0]?.id || ''));
            setAreaId(solicitud.area_id || (areas[0]?.id || ''));
            setObservacion('');
            setError('');
            setEnviando(false);
        }
    }, [solicitud, isOpen, profesionales, areas]);

    if (!isOpen || !solicitud) return null;

    const sinOpciones = tipoDestino === 'profesional'
        ? profesionales.length === 0
        : areas.length === 0;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (tipoDestino === 'profesional' && !profesionalId) {
            setError('Debe seleccionar un profesional del staff.');
            return;
        }
        if (tipoDestino === 'area' && !areaId) {
            setError('Debe seleccionar el área técnica de destino.');
            return;
        }

        setError('');
        setEnviando(true);

        const payload = {
            tipo_destino: tipoDestino,
            profesional_id: tipoDestino === 'profesional' ? profesionalId : null,
            area_id: tipoDestino === 'area' ? areaId : null,
            observacion: observacion.trim() || null,
        };

        onDerivar(solicitud.id, payload, (exito, mensajeError = '') => {
            setEnviando(false);
            if (exito) {
                onClose();
            } else if (mensajeError) {
                setError(mensajeError);
            }
        });
    };

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
                <div
                    className="fixed inset-0"
                    onClick={() => {
                        if (!enviando) onClose();
                    }}
                />
                <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative z-10 my-auto max-h-[90dvh] flex flex-col">
                    {/* Cabecera */}
                    <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 flex items-center justify-between gap-3 bg-gradient-to-r from-blue-50/80 to-indigo-50/50 shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-amber-300 flex items-center justify-center shadow-md shadow-slate-900/15">
                                {tipoDestino === 'area' ? (
                                    <Layers className="w-5 h-5" />
                                ) : (
                                    <UserCheck className="w-5 h-5" />
                                )}
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-gray-900 leading-tight">
                                    Derivar Solicitud
                                </h3>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Elegí si enviarla a la bandeja personal de un profesional o a la bandeja general de un área
                                </p>
                            </div>
                        </div>
                        <Tooltip text="Cerrar ventana sin derivar la solicitud." position="left">
                            <button
                                type="button"
                                disabled={enviando}
                                onClick={onClose}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer disabled:opacity-40"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Resumen del prospecto */}
                    <div className="px-4 sm:px-6 py-3 bg-slate-50 border-b border-gray-100 text-xs text-gray-600 flex flex-wrap items-center justify-between gap-2 shrink-0">
                        <div>
                            <span className="font-semibold text-gray-800">Solicitante:</span> {solicitud.nombre}
                        </div>
                        <div>
                            <span className="font-semibold text-gray-800">Área actual:</span> {solicitud.area || 'General'}
                        </div>
                    </div>

                    {/* Formulario */}
                    <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto sleek-scrollbar flex-1 min-h-0">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Selector de tipo de destino: Bandeja Personal vs Bandeja General de Área */}
                        <div>
                            <div className="flex items-center gap-1.5 mb-2">
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                    Destino de la derivación
                                </label>
                                <IconoAyuda text="Al derivar a un profesional la consulta pasa de forma privada a su pestaña Mis Consultas. Al derivar a un área pasa a la Bandeja General de esa especialidad." />
                            </div>
                            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-xl border border-slate-200/80">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTipoDestino('profesional');
                                        setError('');
                                    }}
                                    className={`py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                        tipoDestino === 'profesional'
                                            ? 'bg-[#0B192C] text-white shadow-sm'
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                                    }`}
                                >
                                    <UserCheck className={`w-4 h-4 ${tipoDestino === 'profesional' ? 'text-amber-300' : 'text-slate-400'}`} />
                                    <span>A un Profesional</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTipoDestino('area');
                                        setError('');
                                    }}
                                    className={`py-2.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                        tipoDestino === 'area'
                                            ? 'bg-[#0B192C] text-white shadow-sm'
                                            : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                                    }`}
                                >
                                    <Layers className={`w-4 h-4 ${tipoDestino === 'area' ? 'text-amber-300' : 'text-slate-400'}`} />
                                    <span>A un Área</span>
                                </button>
                            </div>
                        </div>

                        {/* Lista según el tipo de destino */}
                        {tipoDestino === 'profesional' ? (
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-1.5">
                                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                            Seleccionar Profesional Responsable *
                                        </label>
                                        <IconoAyuda text="La consulta aparecerá exclusivamente en la bandeja personal (Mis Consultas) del profesional elegido." />
                                    </div>
                                    <span className="text-[11px] font-medium text-slate-400">
                                        Bandeja personal
                                    </span>
                                </div>

                                {profesionales.length > 0 ? (
                                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                                        {profesionales.map((prof) => {
                                            const esSeleccionado = String(profesionalId) === String(prof.id);
                                            const esDeMismaArea = solicitud?.area && prof.area_nombre &&
                                                solicitud.area.toLowerCase().trim() === prof.area_nombre.toLowerCase().trim();

                                            return (
                                                <div
                                                    key={prof.id}
                                                    onClick={() => setProfesionalId(prof.id)}
                                                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between ${esSeleccionado
                                                        ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20 shadow-xs'
                                                        : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${esSeleccionado ? 'bg-[#0B192C] text-amber-300' : 'bg-slate-100 text-slate-700 border border-slate-200'
                                                            }`}>
                                                            {prof.nombre.charAt(0)}
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-2 flex-wrap">
                                                                <p className="font-bold text-gray-900 leading-tight truncate">
                                                                    {prof.nombre}
                                                                </p>
                                                                {esDeMismaArea && (
                                                                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded border border-emerald-200">
                                                                        Área Correspondiente
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-[11px] text-gray-500 flex items-center gap-1.5 mt-0.5 flex-wrap">
                                                                <span className="truncate">{prof.email}</span>
                                                                {prof.area_nombre && (
                                                                    <span className="text-slate-600 bg-slate-100 px-1.5 py-0.2 rounded text-[10px] font-medium border border-slate-200">
                                                                        {prof.area_nombre}
                                                                    </span>
                                                                )}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    {esSeleccionado && (
                                                        <span className="text-xs font-semibold text-blue-600 bg-blue-100/60 px-2 py-0.5 rounded-md shrink-0 ml-2">
                                                            Seleccionado
                                                        </span>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
                                        No se encontraron profesionales activos en el sistema.
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                    <div className="flex items-center gap-1.5">
                                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                            Seleccionar Área Técnica *
                                        </label>
                                        <IconoAyuda text="La consulta se liberará de la bandeja personal y pasará a la Bandeja General del área elegida para que sus profesionales la atiendan." />
                                    </div>
                                    <span className="text-[11px] font-medium text-slate-400">
                                        Bandeja general
                                    </span>
                                </div>

                                {areas.length > 0 ? (
                                    <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                                        {areas.map((areaItem) => {
                                            const esSeleccionada = String(areaId) === String(areaItem.id);
                                            const esAreaActual = solicitud?.area &&
                                                solicitud.area.toLowerCase().trim() === areaItem.nombre.toLowerCase().trim();

                                            return (
                                                <div
                                                    key={areaItem.id}
                                                    onClick={() => setAreaId(areaItem.id)}
                                                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-center justify-between ${esSeleccionada
                                                        ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20 shadow-xs'
                                                        : 'bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${esSeleccionada ? 'bg-[#0B192C] text-amber-300' : 'bg-slate-100 text-slate-600 border border-slate-200'
                                                            }`}>
                                                            <Layers className="w-4 h-4" />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <div className="flex items-center gap-2 flex-wrap">
                                                                <p className="font-bold text-gray-900 leading-tight truncate">
                                                                    {areaItem.nombre}
                                                                </p>
                                                                {esAreaActual && (
                                                                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                                                                        Área actual
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                                                                <Users className="w-3 h-3 text-gray-400" />
                                                                <span>
                                                                    {areaItem.profesionales_count === 1
                                                                        ? '1 profesional activo'
                                                                        : `${areaItem.profesionales_count ?? 0} profesionales activos`}
                                                                </span>
                                                            </p>
                                                        </div>
                                                    </div>
                                                    {esSeleccionada && (
                                                        <span className="text-xs font-semibold text-blue-600 bg-blue-100/60 px-2 py-0.5 rounded-md shrink-0 ml-2">
                                                            Seleccionada
                                                        </span>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
                                        No se encontraron áreas técnicas activas en el sistema.
                                    </div>
                                )}
                            </div>
                        )}

                        <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <label htmlFor="derivar_observacion" className="block text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                                    <FileText className="w-3.5 h-3.5 text-gray-400" />
                                    Nota u Observación de Derivación (Opcional)
                                </label>
                                <IconoAyuda text="Agregue indicaciones internas, nivel de urgencia o contexto relevante para el destino seleccionado." />
                            </div>
                            <textarea
                                id="derivar_observacion"
                                rows={3}
                                value={observacion}
                                onChange={(e) => setObservacion(e.target.value)}
                                placeholder=""
                                className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 focus:outline-none placeholder-gray-400"
                            />
                        </div>

                        {/* Footer */}
                        <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5">
                            <Tooltip text="Descartar cambios y cerrar esta ventana." position="top">
                                <button
                                    type="button"
                                    disabled={enviando}
                                    onClick={onClose}
                                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer disabled:opacity-40"
                                >
                                    Cancelar
                                </button>
                            </Tooltip>
                            <Tooltip
                                text={
                                    sinOpciones
                                        ? 'No hay destinos activos disponibles para derivar.'
                                        : enviando
                                        ? 'Registrando derivación...'
                                        : tipoDestino === 'area'
                                        ? 'Enviar esta solicitud a la Bandeja General del área seleccionada.'
                                        : 'Asignar esta solicitud a la bandeja personal del profesional seleccionado.'
                                }
                                position="top"
                            >
                                <button
                                    type="submit"
                                    disabled={enviando || sinOpciones}
                                    className="px-4 py-2 text-xs font-bold text-white bg-[#0B192C] hover:bg-slate-800 disabled:opacity-50 rounded-xl shadow-sm border border-amber-400/30 transition-all flex items-center gap-2 cursor-pointer"
                                >
                                    {tipoDestino === 'area' ? (
                                        <Layers className="w-4 h-4 text-amber-300" />
                                    ) : (
                                        <UserCheck className="w-4 h-4 text-amber-300" />
                                    )}
                                    <span>
                                        {enviando
                                            ? 'Derivando...'
                                            : tipoDestino === 'area'
                                            ? 'Derivar al Área'
                                            : 'Derivar al Profesional'}
                                    </span>
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                </div>
            </div>
        </ModalPortal>
    );
}
