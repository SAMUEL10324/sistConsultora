import React, { useState } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, UserCheck, Briefcase, User, FileText, AlertCircle, Sparkles } from 'lucide-react';

export default function ModalDerivarProfesional({
    solicitud,
    profesionales = [],
    isOpen,
    onClose,
    onDerivar
}) {
    const [profesionalId, setProfesionalId] = useState(solicitud?.profesional_asignado_id || (profesionales[0]?.id || ''));
    const [observacion, setObservacion] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    React.useEffect(() => {
        if (solicitud) {
            setProfesionalId(solicitud.profesional_asignado_id || (profesionales[0]?.id || ''));
            setObservacion('');
            setError('');
        }
    }, [solicitud, isOpen]);

    if (!isOpen || !solicitud) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!profesionalId) {
            setError('Debe seleccionar un profesional del staff');
            return;
        }

        setError('');
        setEnviando(true);

        onDerivar(solicitud.id, profesionalId, observacion, () => {
            setEnviando(false);
            onClose();
        });
    };

    const profesionalSeleccionado = profesionales.find(p => String(p.id) === String(profesionalId));

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                <div className="fixed inset-0" onClick={onClose}></div>
                <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative z-10 my-auto">
                    {/* Cabecera */}
                    <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-blue-50/80 to-indigo-50/50">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                                <UserCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-gray-900 leading-tight">
                                    Derivar Solicitud a Profesional
                                </h3>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    Asigne un profesional responsable para el expediente {solicitud.codigo || `SOL-${solicitud.id}`}
                                </p>
                            </div>
                        </div>
                        <Tooltip text="Cerrar ventana sin derivar la solicitud." position="left">
                            <button
                                type="button"
                                onClick={onClose}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Resumen del prospecto */}
                    <div className="px-6 py-3.5 bg-slate-50 border-b border-gray-100 text-xs text-gray-600 flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="font-semibold text-gray-800">Solicitante:</span> {solicitud.nombre}
                        </div>
                        <div>
                            <span className="font-semibold text-gray-800">Área:</span> {solicitud.area || 'General'}
                        </div>
                        <div>
                            <span className="font-semibold text-gray-800">Servicio:</span> {solicitud.servicio}
                        </div>
                    </div>

                    {/* Formulario */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-4">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        <div>
                            <div className="flex items-center gap-1.5 mb-2">
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                    Seleccionar Profesional Responsable *
                                </label>
                                <IconoAyuda text="Elija el profesional que asumirá el seguimiento de esta consulta. Se destacan quienes pertenecen a la misma área técnica." />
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
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${esSeleccionado ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 border border-slate-200'
                                                        }`}>
                                                        {prof.nombre.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2">
                                                            <p className="font-bold text-gray-900 leading-tight">
                                                                {prof.nombre}
                                                            </p>
                                                            {esDeMismaArea && (
                                                                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.2 rounded border border-emerald-200">
                                                                    Área Correspondiente
                                                                </span>
                                                            )}
                                                        </div>
                                                        <p className="text-[11px] text-gray-500 flex items-center gap-1.5 mt-0.5">
                                                            <span>{prof.email}</span>
                                                            {prof.area_nombre && (
                                                                <span className="text-slate-600 bg-slate-100 px-1.5 py-0.2 rounded text-[10px] font-medium border border-slate-200">
                                                                    {prof.area_nombre}
                                                                </span>
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                                {esSeleccionado && (
                                                    <span className="text-xs font-semibold text-blue-600 bg-blue-100/60 px-2 py-0.5 rounded-md">
                                                        Asignado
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

                        <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <label htmlFor="derivar_observacion" className="block text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
                                    <FileText className="w-3.5 h-3.5 text-gray-400" />
                                    Nota u Observación de Derivación (Opcional)
                                </label>
                                <IconoAyuda text="Agregue indicaciones internas, nivel de urgencia o contexto relevante para el profesional asignado." />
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
                                    onClick={onClose}
                                    className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
                                >
                                    Cancelar
                                </button>
                            </Tooltip>
                            <Tooltip
                                text={
                                    profesionales.length === 0
                                        ? 'No es posible derivar: no hay profesionales activos disponibles.'
                                        : enviando
                                        ? 'Registrando derivación...'
                                        : 'Confirmar y asignar esta solicitud al profesional seleccionado.'
                                }
                                position="top"
                            >
                                <button
                                    type="submit"
                                    disabled={enviando || profesionales.length === 0}
                                    className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-xl shadow-sm transition-all flex items-center gap-2"
                                >
                                    <UserCheck className="w-4 h-4" />
                                    <span>{enviando ? 'Derivando...' : 'Confirmar Derivación'}</span>
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                </div>
            </div>
        </ModalPortal>
    );
}
