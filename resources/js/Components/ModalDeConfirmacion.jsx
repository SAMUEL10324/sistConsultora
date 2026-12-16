import React, { useEffect, useId } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import {
    AlertTriangle,
    CheckCircle2,
    Info,
    Loader2,
    ShieldAlert,
    X,
} from 'lucide-react';

const VARIANTES = {
    peligro: {
        icono: ShieldAlert,
        iconoFondo: 'bg-red-50 text-red-600 ring-1 ring-red-100',
        botonConfirmar:
            'bg-red-600 hover:bg-red-700 text-white focus-visible:ring-red-500 shadow-sm shadow-red-600/15',
    },
    advertencia: {
        icono: AlertTriangle,
        iconoFondo: 'bg-amber-50 text-amber-600 ring-1 ring-amber-100',
        botonConfirmar:
            'bg-[#C9A144] hover:bg-[#B5903D] text-white focus-visible:ring-[#C9A144] shadow-sm shadow-amber-600/15',
    },
    exito: {
        icono: CheckCircle2,
        iconoFondo: 'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100',
        botonConfirmar:
            'bg-emerald-600 hover:bg-emerald-700 text-white focus-visible:ring-emerald-500 shadow-sm shadow-emerald-600/15',
    },
    info: {
        icono: Info,
        iconoFondo: 'bg-blue-50 text-[#0056b3] ring-1 ring-blue-100',
        botonConfirmar:
            'bg-[#0A2342] hover:bg-[#133560] text-white focus-visible:ring-[#0A2342] shadow-sm shadow-slate-900/15',
    },
};

/**
 * ModalDeConfirmacion
 * Mini modal reutilizable para confirmar acciones sensibles o cambios de estado.
 *
 * Props:
 * - isOpen: boolean — controla si el modal está visible.
 * - onClose: () => void — se ejecuta al cancelar o cerrar el modal.
 * - onConfirm: () => void — se ejecuta al confirmar la acción.
 * - titulo: string — título breve del modal.
 * - mensaje: string | ReactNode — pregunta o descripción principal de la acción.
 * - detalle?: string | ReactNode — texto secundario opcional (ej. advertencia o consecuencia).
 * - textoConfirmar?: string — texto del botón de confirmación (por defecto "Confirmar").
 * - textoCancelar?: string — texto del botón de cancelación (por defecto "Cancelar").
 * - textoProcesando?: string — texto del botón mientras procesando=true.
 * - variante?: 'peligro' | 'advertencia' | 'exito' | 'info' — estilo visual del modal.
 * - icono?: React.ComponentType — ícono personalizado (opcional).
 * - procesando?: boolean — deshabilita acciones y muestra indicador de carga.
 */
export default function ModalDeConfirmacion({
    isOpen = false,
    onClose,
    onConfirm,
    titulo = 'Confirmar acción',
    mensaje = '¿Está seguro de que desea continuar con esta acción?',
    detalle = null,
    textoConfirmar = 'Confirmar',
    textoCancelar = 'Cancelar',
    textoProcesando = 'Procesando...',
    variante = 'advertencia',
    icono: IconoPersonalizado = null,
    procesando = false,
}) {
    const tituloId = useId();
    const mensajeId = useId();

    const config = VARIANTES[variante] || VARIANTES.advertencia;
    const Icono = IconoPersonalizado || config.icono;

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event) => {
            if (event.key === 'Escape' && !procesando && onClose) {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, procesando, onClose]);

    if (!isOpen) return null;

    const handleCerrar = () => {
        if (!procesando && onClose) {
            onClose();
        }
    };

    const handleConfirmar = () => {
        if (!procesando && onConfirm) {
            onConfirm();
        }
    };

    return (
        <ModalPortal isOpen={isOpen}>
            <div
                className="fixed inset-0 z-[80] overflow-y-auto"
                role="dialog"
                aria-modal="true"
                aria-labelledby={tituloId}
                aria-describedby={mensajeId}
            >
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-slate-900/55 backdrop-blur-[2px] transition-opacity"
                    onClick={handleCerrar}
                />

                {/* Contenedor centrado */}
                <div className="flex min-h-full items-center justify-center p-4">
                    <div
                        className="relative w-full max-w-md transform overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-left shadow-2xl animate-fade-in-up"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Botón cerrar superior */}
                        <button
                            type="button"
                            onClick={handleCerrar}
                            disabled={procesando}
                            aria-label="Cerrar confirmación"
                            className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <X className="h-4 w-4" />
                        </button>

                        {/* Cuerpo compacto */}
                        <div className="px-6 pt-6 pb-5">
                            <div className="flex items-start gap-4">
                                <div
                                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${config.iconoFondo}`}
                                >
                                    <Icono className="h-5 w-5" aria-hidden="true" />
                                </div>

                                <div className="min-w-0 flex-1 pr-6">
                                    <h3
                                        id={tituloId}
                                        className="text-base font-bold text-slate-900 tracking-tight leading-snug"
                                    >
                                        {titulo}
                                    </h3>
                                    <p
                                        id={mensajeId}
                                        className="mt-1.5 text-sm text-slate-600 leading-relaxed"
                                    >
                                        {mensaje}
                                    </p>
                                    {detalle && (
                                        <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                                            {detalle}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Pie de acciones */}
                        <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 bg-slate-50/80 px-6 py-3.5">
                            <button
                                type="button"
                                onClick={handleCerrar}
                                disabled={procesando}
                                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-2xs transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {textoCancelar}
                            </button>

                            <button
                                type="button"
                                onClick={handleConfirmar}
                                disabled={procesando}
                                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-70 ${config.botonConfirmar}`}
                            >
                                {procesando && (
                                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                                )}
                                <span>{procesando ? textoProcesando : textoConfirmar}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
}
