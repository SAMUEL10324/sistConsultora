import React, { useState } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip from '@/Components/Tooltip';
import {
    X,
    User,
    Calendar,
    Phone,
    Mail,
    Briefcase,
    Building2,
    UserCheck,
    Check,
    Sparkles,
    FileText,
    Copy,
    Tag,
    Clock,
    CheckCircle2
} from 'lucide-react';

export default function ModalDetalleSolicitud({
    solicitud,
    isOpen,
    permisos = { editar: false, deshabilitar: false, derivar: false, convertir: false },
    onClose,
    onMarcarRevisada,
    onAbrirEnviarCorreo = () => {},
    onAbrirDerivar,
    onConvertir
}) {
    const [cuitCopiado, setCuitCopiado] = useState(false);

    if (!isOpen || !solicitud) return null;

    const puedeEditar = Boolean(permisos?.editar);
    const puedeDerivar = Boolean(permisos?.derivar);
    const puedeConvertir = Boolean(permisos?.convertir);

    const copiarAlPortapapeles = (texto) => {
        if (!texto || texto === 'S/D') return;
        navigator.clipboard?.writeText(texto);
        setCuitCopiado(true);
        setTimeout(() => setCuitCopiado(false), 2000);
    };

    const getBadgePrioridad = (prioridad) => {
        const p = (prioridad || '').toUpperCase();
        if (p === 'ALTA') {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-red-700 border border-red-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Alta
                </span>
            );
        }
        if (p === 'BAJA') {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Baja
                </span>
            );
        }
        return (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                Media
            </span>
        );
    };

    const getBadgeEstado = (estado) => {
        switch (estado) {
            case 'nuevas':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
                        <Clock className="w-3.5 h-3.5 text-blue-500" />
                        Nueva Solicitud
                    </span>
                );
            case 'en_revision':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-purple-50 text-purple-700 border border-purple-200">
                        <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                        En Revisión
                    </span>
                );
            case 'respondidas':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                        <Mail className="w-3.5 h-3.5 text-teal-600" />
                        Respondida
                    </span>
                );
            case 'convertidas':
                return (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Convertida a Cliente
                    </span>
                );
            default:
                return <span className="text-xs text-gray-500">{estado}</span>;
        }
    };

    return (
        <ModalPortal isOpen={isOpen && !!solicitud}>
            <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
                <div className="fixed inset-0" onClick={onClose}></div>
                <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative z-10 my-auto max-h-[90dvh] flex flex-col">

                    {/* Cabecera */}
                    <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 flex items-center justify-between gap-3 bg-slate-50/80 shrink-0">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 text-blue-700 flex items-center justify-center font-bold text-base shadow-xs">
                                {solicitud.nombre ? solicitud.nombre.charAt(0).toUpperCase() : <User className="w-5 h-5" />}
                            </div>
                            <div>
                                <h3 className="text-base font-extrabold text-gray-900 leading-tight">
                                    {solicitud.nombre}
                                </h3>
                                <div className="flex flex-wrap items-center gap-2 mt-1">
                                    <span className="text-xs text-gray-500 flex items-center gap-1.5">
                                        <Calendar className="w-3.5 h-3.5 text-gray-400" />
                                        Ingresada el {solicitud.fecha}
                                    </span>
                                    {solicitud.cuit && solicitud.cuit !== 'S/D' && (
                                        <span className="font-mono text-slate-700 font-semibold bg-slate-100 px-2 py-0.5 rounded text-[11px] border border-slate-200">
                                            CUIT/CUIL: {solicitud.cuit}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                        <Tooltip text="Cerrar detalle del expediente." position="left">
                            <button
                                type="button"
                                onClick={onClose}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Contenido */}
                    <div className="p-4 sm:p-6 space-y-4 flex-1 min-h-0 overflow-y-auto sleek-scrollbar">

                    {/* Tarjetas de estado y prioridad */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-gray-50/80 rounded-xl border border-gray-100 flex flex-col justify-between">
                            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                                Estado Actual
                            </span>
                            <div>
                                {getBadgeEstado(solicitud.estado)}
                            </div>
                        </div>

                        <div className="p-3 bg-gray-50/80 rounded-xl border border-gray-100 flex flex-col justify-between">
                            <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-1.5">
                                Prioridad
                            </span>
                            <div>
                                {getBadgePrioridad(solicitud.prioridad)}
                            </div>
                        </div>
                    </div>

                    {/* Ficha técnica de la solicitud */}
                    <div className="space-y-2.5 bg-slate-50/50 p-4 rounded-xl border border-slate-200/70 text-xs">

                        {/* CUIT / Identificación */}
                        <div className="flex items-center justify-between py-1.5 border-b border-gray-100">
                            <span className="font-semibold text-gray-600 flex items-center gap-2">
                                <User className="w-3.5 h-3.5 text-gray-400" />
                                CUIT / CUIL:
                            </span>
                            <div className="flex items-center gap-1.5">
                                <span className="font-mono font-bold text-gray-900 bg-white px-2 py-0.5 rounded border border-gray-200">
                                    {solicitud.cuit || 'S/D'}
                                </span>
                                {solicitud.cuit && solicitud.cuit !== 'S/D' && (
                                    <Tooltip text={cuitCopiado ? 'CUIT/CUIL copiado al portapapeles.' : 'Copiar CUIT/CUIL al portapapeles.'} position="top">
                                        <button
                                            type="button"
                                            onClick={() => copiarAlPortapapeles(solicitud.cuit)}
                                            className="p-1 text-gray-400 hover:text-blue-600 rounded transition-colors flex items-center gap-1"
                                        >
                                            {cuitCopiado ? (
                                                <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                                                    <Check className="w-3.5 h-3.5 text-emerald-600" /> Copiado
                                                </span>
                                            ) : (
                                                <Copy className="w-3.5 h-3.5" />
                                            )}
                                        </button>
                                    </Tooltip>
                                )}
                            </div>
                        </div>

                        {/* Servicio Solicitado */}
                        <div className="flex items-center justify-between py-1 border-b border-gray-100">
                            <span className="font-semibold text-gray-500 flex items-center gap-2">
                                <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                                Servicio de Interés:
                            </span>
                            <span className="font-bold text-gray-900 text-right">
                                {solicitud.servicio}
                            </span>
                        </div>

                        {/* Área Técnica */}
                        <div className="flex items-center justify-between py-1 border-b border-gray-100">
                            <span className="font-semibold text-gray-500 flex items-center gap-2">
                                <Tag className="w-3.5 h-3.5 text-gray-400" />
                                Área Técnica:
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 font-semibold border border-indigo-100">
                                {solicitud.area || 'Área General'}
                            </span>
                        </div>

                        {/* Profesional Responsable */}
                        <div className="flex items-center justify-between py-1 border-b border-gray-100">
                            <span className="font-semibold text-gray-500 flex items-center gap-2">
                                <UserCheck className="w-3.5 h-3.5 text-gray-400" />
                                Profesional Derivado:
                            </span>
                            {solicitud.profesional_asignado ? (
                                <span className="font-bold text-blue-700 flex items-center gap-1">
                                    <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                                    {solicitud.profesional_asignado.nombre}
                                </span>
                            ) : (
                                <span className="text-gray-400 italic">
                                    Sin profesional asignado
                                </span>
                            )}
                        </div>

                        {/* Correo y Teléfono */}
                        <div className="flex items-center justify-between gap-3 py-1 border-b border-gray-100">
                            <span className="font-semibold text-gray-500 flex items-center gap-2 shrink-0">
                                <Mail className="w-3.5 h-3.5 text-gray-400" />
                                Correo:
                            </span>
                            <span className="text-blue-600 font-medium select-all break-all text-right">
                                {solicitud.email || 'No registrado'}
                            </span>
                        </div>

                        <div className="flex items-center justify-between py-1">
                            <span className="font-semibold text-gray-500 flex items-center gap-2">
                                <Phone className="w-3.5 h-3.5 text-gray-400" />
                                Teléfono:
                            </span>
                            <span className="font-medium text-gray-800 select-all">
                                {solicitud.telefono || 'Sin teléfono'}
                            </span>
                        </div>
                    </div>

                    {/* Detalle o Motivo de la Consulta */}
                    <div>
                        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                            <FileText className="w-3.5 h-3.5 text-gray-400" />
                            Motivo de la Consulta
                        </h4>
                        <div className="p-3.5 bg-gray-50 rounded-xl text-xs text-gray-700 leading-relaxed border border-gray-100 whitespace-pre-line">
                            {solicitud.mensaje || 'Sin observaciones detalladas para esta solicitud.'}
                        </div>
                    </div>

                </div>

                {/* Footer de Acciones Rápidas */}
                <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-gray-50/80 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 shrink-0">
                    <Tooltip text="Cerrar esta ventana." position="top">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
                        >
                            Cerrar
                        </button>
                    </Tooltip>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                        {/* Botón Marcar Revisada (si es 'nuevas') o Enviar Correo (una vez revisada) */}
                        {puedeEditar && solicitud.estado === 'nuevas' && (
                            <Tooltip text="Cambiar estado a 'En Revisión' para iniciar la atención." position="top">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onMarcarRevisada(solicitud.id);
                                        onClose();
                                    }}
                                    className="px-3 py-2 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors flex items-center gap-1.5"
                                >
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Marcar Revisada</span>
                                </button>
                            </Tooltip>
                        )}

                        {puedeEditar && solicitud.estado !== 'nuevas' && solicitud.email && (
                            <Tooltip text={`Redactar y enviar respuesta por correo a ${solicitud.email}.`} position="top">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onClose();
                                        onAbrirEnviarCorreo(solicitud);
                                    }}
                                    className="px-3 py-2 text-xs font-semibold text-white bg-[#0B192C] hover:bg-slate-800 rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer"
                                >
                                    <Mail className="w-3.5 h-3.5 text-amber-300" />
                                    <span>Enviar Correo</span>
                                </button>
                            </Tooltip>
                        )}

                        {/* Botón Derivar a Profesional (solo con permiso admision.derivar.derivar) */}
                        {puedeDerivar && (
                            <Tooltip text="Asignar o reasignar este expediente a un profesional del staff." position="top">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onClose();
                                        onAbrirDerivar(solicitud);
                                    }}
                                    className="px-3 py-2 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-colors flex items-center gap-1.5"
                                >
                                    <UserCheck className="w-3.5 h-3.5" />
                                    <span>Derivar</span>
                                </button>
                            </Tooltip>
                        )}

                        {/* Botón Convertir a Cliente */}
                        {puedeConvertir && solicitud.estado !== 'convertidas' && (
                            <Tooltip text="Dar de alta formalmente al solicitante como cliente de la consultora." position="top">
                                <button
                                    type="button"
                                    onClick={() => {
                                        onConvertir(solicitud);
                                        onClose();
                                    }}
                                    className="px-3.5 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-xl shadow-xs transition-all flex items-center gap-1.5"
                                >
                                    <Sparkles className="w-3.5 h-3.5" />
                                    <span>Convertir a Cliente</span>
                                </button>
                            </Tooltip>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </ModalPortal>
);
}
