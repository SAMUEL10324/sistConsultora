import React from 'react';
import { 
    X, 
    User, 
    Calendar, 
    Phone, 
    Mail, 
    LayoutGrid, 
    Check, 
    Sparkles, 
    FileText, 
    ShieldAlert, 
    Clock, 
    CheckCircle2,
    Copy
} from 'lucide-react';

export default function ModalDetalleSolicitud({ 
    solicitud, 
    isOpen, 
    onClose, 
    onMarcarRevisada, 
    onConvertir 
}) {
    if (!isOpen || !solicitud) return null;

    const copiarAlPortapapeles = (texto) => {
        navigator.clipboard?.writeText(texto);
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Cabecera */}
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-slate-50/70">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center font-bold text-sm">
                            {solicitud.codigo || `SOL-${solicitud.id}`}
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-gray-900 leading-tight">
                                {solicitud.nombre}
                            </h3>
                            <p className="text-xs text-gray-500">
                                Solicitado el {solicitud.fecha}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Contenido */}
                <div className="p-6 space-y-5">
                    {/* Tarjetas de estado y prioridad */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                                Estado Actual
                            </span>
                            <span className="text-xs font-bold text-slate-800 capitalize">
                                {solicitud.estado === 'nuevas' && 'Nueva Solicitud'}
                                {solicitud.estado === 'en_revision' && 'En Revisión'}
                                {solicitud.estado === 'convertidas' && 'Convertida a Cliente'}
                            </span>
                        </div>

                        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                            <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block mb-1">
                                Nivel de Prioridad
                            </span>
                            <span className={`text-xs font-bold ${
                                solicitud.prioridad === 'ALTA' ? 'text-red-600' : 
                                solicitud.prioridad === 'BAJA' ? 'text-emerald-600' : 'text-amber-600'
                            }`}>
                                {solicitud.prioridad}
                            </span>
                        </div>
                    </div>

                    {/* Datos fiscales y servicio */}
                    <div className="space-y-3 bg-slate-50/50 p-4 rounded-xl border border-slate-100 text-sm">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-2">
                                <User className="w-4 h-4 text-gray-400" />
                                CUIT / Identificación:
                            </span>
                            <div className="flex items-center gap-1.5">
                                <span className="font-mono font-semibold text-gray-800 text-xs">
                                    {solicitud.cuit}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => copiarAlPortapapeles(solicitud.cuit)}
                                    className="p-1 text-gray-400 hover:text-gray-600 rounded"
                                    title="Copiar CUIT"
                                >
                                    <Copy className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-2">
                                <LayoutGrid className="w-4 h-4 text-gray-400" />
                                Servicio de Interés:
                            </span>
                            <span className="font-semibold text-gray-900 text-xs">
                                {solicitud.servicio}
                            </span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-2">
                                <Mail className="w-4 h-4 text-gray-400" />
                                Correo:
                            </span>
                            <span className="text-xs text-blue-600 font-medium">
                                {solicitud.email || 'No registrado'}
                            </span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-gray-500 flex items-center gap-2">
                                <Phone className="w-4 h-4 text-gray-400" />
                                Teléfono:
                            </span>
                            <span className="text-xs text-gray-700 font-medium">
                                {solicitud.telefono || '+54 11 4500-1234'}
                            </span>
                        </div>
                    </div>

                    {/* Mensaje o consulta */}
                    <div>
                        <h4 className="text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-gray-400" />
                            Detalle de la Consulta
                        </h4>
                        <div className="p-3.5 bg-gray-50 rounded-xl text-xs text-gray-600 leading-relaxed border border-gray-100">
                            {solicitud.mensaje || 'Sin observaciones adicionales registradas para este contacto.'}
                        </div>
                    </div>
                </div>

                {/* Footer de Acciones */}
                <div className="px-6 py-4 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
                    >
                        Cerrar
                    </button>

                    <div className="flex items-center gap-2">
                        {solicitud.estado === 'nuevas' && (
                            <button
                                type="button"
                                onClick={() => {
                                    onMarcarRevisada(solicitud.id);
                                    onClose();
                                }}
                                className="px-3 py-2 text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors flex items-center gap-1.5"
                            >
                                <Check className="w-4 h-4" />
                                Marcar Revisada
                            </button>
                        )}

                        {solicitud.estado !== 'convertidas' && (
                            <button
                                type="button"
                                onClick={() => {
                                    onConvertir(solicitud);
                                    onClose();
                                }}
                                className="px-4 py-2 text-xs font-semibold text-white bg-[#d49b28] hover:bg-[#bd871f] rounded-xl shadow-sm transition-all flex items-center gap-1.5"
                            >
                                <Sparkles className="w-4 h-4" />
                                Convertir a Cliente
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
