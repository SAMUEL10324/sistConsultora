import React, { useEffect, useState } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, Mail, Send, AlertCircle, User, FileText } from 'lucide-react';

export default function ModalEnviarCorreo({
    solicitud,
    isOpen,
    onClose,
    onEnviar,
}) {
    const [asunto, setAsunto] = useState('');
    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');
    const [enviando, setEnviando] = useState(false);

    useEffect(() => {
        if (isOpen && solicitud) {
            const nombreSolicitante = solicitud.nombre || 'Solicitante';
            setAsunto(`Respuesta a la consulta de ${nombreSolicitante} - Consultora SEJ`);
            setMensaje('');
            setError('');
            setEnviando(false);
        }
    }, [isOpen, solicitud]);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && !enviando) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, enviando, onClose]);

    if (!isOpen || !solicitud) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!asunto.trim()) {
            setError('Debe indicar el asunto del correo.');
            return;
        }
        if (!mensaje.trim()) {
            setError('Debe redactar un mensaje antes de enviar el correo.');
            return;
        }

        setError('');
        setEnviando(true);

        onEnviar(
            solicitud.id,
            { asunto: asunto.trim(), mensaje: mensaje.trim() },
            (exito, mensajeError = '') => {
                setEnviando(false);
                if (exito) {
                    onClose();
                } else if (mensajeError) {
                    setError(mensajeError);
                }
            }
        );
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

                <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative z-10 my-auto max-h-[90dvh] flex flex-col">
                    {/* Cabecera Corporativa */}
                    <div className="px-4 sm:px-6 py-4 sm:py-5 bg-[#0B192C] border-b border-amber-500/30 flex items-center justify-between gap-3 shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-white leading-tight">
                                    Redactar Correo al Solicitante
                                </h3>
                                <p className="text-xs text-slate-300 mt-0.5">
                                    Respuesta directa para {solicitud.nombre || 'el solicitante'}
                                </p>
                            </div>
                        </div>
                        <Tooltip text="Cerrar ventana sin enviar el correo." position="left">
                            <button
                                type="button"
                                disabled={enviando}
                                onClick={onClose}
                                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40"
                                aria-label="Cerrar modal"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Resumen del Destinatario */}
                    <div className="px-4 sm:px-6 py-3 bg-slate-50 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
                        <div className="flex items-center gap-2 text-slate-700">
                            <User className="w-3.5 h-3.5 text-[#0B192C]" />
                            <span className="font-bold text-slate-900">{solicitud.nombre}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-slate-200 text-slate-700 font-medium">
                            <Mail className="w-3.5 h-3.5 text-[#b5811c]" />
                            <span className="select-all">{solicitud.email || 'Sin correo'}</span>
                        </div>
                    </div>

                    {/* Formulario de Redacción */}
                    <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 overflow-y-auto sleek-scrollbar flex-1 min-h-0">
                        {error && (
                            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                                <AlertCircle className="w-4 h-4 shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Consulta original (referencia colapsable/resumida) */}
                        {solicitud.mensaje && (
                            <div className="p-3 rounded-xl bg-slate-50/80 border border-slate-200/80 space-y-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                                    <FileText className="w-3 h-3" />
                                    Consulta original del solicitante
                                </span>
                                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 whitespace-pre-line">
                                    {solicitud.mensaje}
                                </p>
                            </div>
                        )}

                        {/* Asunto */}
                        <div>
                            <div className="flex items-center gap-1.5 mb-1.5">
                                <label
                                    htmlFor="correo-asunto"
                                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                                >
                                    Asunto <span className="text-red-500">*</span>
                                </label>
                                <IconoAyuda text="Título del correo electrónico que verá el solicitante en su bandeja de entrada (máximo 180 caracteres)." />
                            </div>
                            <input
                                id="correo-asunto"
                                type="text"
                                required
                                maxLength={180}
                                value={asunto}
                                onChange={(e) => setAsunto(e.target.value)}
                                placeholder=""
                                className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-200 rounded-xl text-slate-900 focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B192C] focus:outline-none transition-all"
                            />
                        </div>

                        {/* Cuerpo del Mensaje */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <div className="flex items-center gap-1.5">
                                    <label
                                        htmlFor="correo-mensaje"
                                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                                    >
                                        Mensaje <span className="text-red-500">*</span>
                                    </label>
                                    <IconoAyuda text="Redacte la respuesta formal, documentación solicitada o próximos pasos para coordinar con el solicitante." />
                                </div>
                                <span className="text-[11px] text-slate-400 font-medium">
                                    {mensaje.length} / 4000
                                </span>
                            </div>
                            <textarea
                                id="correo-mensaje"
                                rows={6}
                                required
                                maxLength={4000}
                                value={mensaje}
                                onChange={(e) => setMensaje(e.target.value)}
                                placeholder=""
                                className="w-full px-3.5 py-2.5 text-xs sm:text-sm border border-gray-200 rounded-xl text-slate-900 placeholder-gray-400 leading-relaxed focus:ring-2 focus:ring-blue-500/20 focus:border-[#0B192C] focus:outline-none transition-all"
                            />
                            <p className="text-[11px] text-slate-400 mt-1">
                                El correo se enviará con el formato institucional de Consultora SEJ y su firma profesional.
                            </p>
                        </div>

                        {/* Footer */}
                        <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-2.5">
                            <Tooltip text="Descartar el borrador y cerrar esta ventana." position="top">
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
                                    !solicitud.email
                                        ? 'No es posible enviar: esta solicitud no posee dirección de correo registrada.'
                                        : enviando
                                        ? 'Enviando correo electrónico...'
                                        : `Enviar respuesta formal al correo ${solicitud.email}.`
                                }
                                position="top"
                            >
                                <button
                                    type="submit"
                                    disabled={enviando || !solicitud.email}
                                    className="px-4 py-2.5 text-xs font-bold text-white bg-[#0B192C] hover:bg-slate-800 disabled:opacity-50 rounded-xl shadow-sm border border-amber-400/30 transition-all flex items-center gap-2 cursor-pointer"
                                >
                                    <Send className="w-3.5 h-3.5 text-amber-300" />
                                    <span>{enviando ? 'Enviando correo...' : 'Enviar Correo'}</span>
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                </div>
            </div>
        </ModalPortal>
    );
}
