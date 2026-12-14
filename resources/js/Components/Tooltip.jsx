import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle, Info } from 'lucide-react';

const GAP = 10;
const VIEWPORT_PADDING = 10;

/**
 * Tooltip reutilizable corporativo de SEJ Consultora.
 * - Renderiza vía React Portal en document.body con z-[9999] para no cortarse en tablas/modales con overflow-hidden.
 * - Soporta hover (mouse), focus (teclado) y botones/elementos disabled.
 * - Ajusta automáticamente la posición dentro del viewport para evitar desbordes.
 */
export default function Tooltip({
    text,
    position = 'top',
    children,
    className = '',
    maxWidth = 'max-w-[260px]',
    delay = 100,
}) {
    const [visible, setVisible] = useState(false);
    const [coords, setCoords] = useState(null);
    const [resolvedPosition, setResolvedPosition] = useState(position);

    const triggerRef = useRef(null);
    const tooltipRef = useRef(null);
    const timerRef = useRef(null);
    const tooltipId = useId();

    const isChildDisabled = Boolean(
        React.isValidElement(children) &&
            (children.props?.disabled || children.props?.['aria-disabled'])
    );

    const clearTimer = useCallback(() => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    const showTooltip = useCallback(
        (immediate = false) => {
            if (!text) return;
            clearTimer();
            if (immediate || delay <= 0) {
                setVisible(true);
            } else {
                timerRef.current = setTimeout(() => {
                    setVisible(true);
                }, delay);
            }
        },
        [text, delay, clearTimer]
    );

    const hideTooltip = useCallback(() => {
        clearTimer();
        setVisible(false);
    }, [clearTimer]);

    useEffect(() => {
        return () => clearTimer();
    }, [clearTimer]);

    const calcularPosicion = useCallback(() => {
        const triggerEl = triggerRef.current;
        const tooltipEl = tooltipRef.current;
        if (!triggerEl || !tooltipEl) return;

        const tRect = triggerEl.getBoundingClientRect();
        const tipRect = tooltipEl.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;

        let pos = position;

        // Flip automático si no hay espacio suficiente en la dirección solicitada
        if (pos === 'top' && tRect.top - tipRect.height - GAP < VIEWPORT_PADDING) {
            if (tRect.bottom + tipRect.height + GAP <= vh - VIEWPORT_PADDING) {
                pos = 'bottom';
            }
        } else if (pos === 'bottom' && tRect.bottom + tipRect.height + GAP > vh - VIEWPORT_PADDING) {
            if (tRect.top - tipRect.height - GAP >= VIEWPORT_PADDING) {
                pos = 'top';
            }
        } else if (pos === 'left' && tRect.left - tipRect.width - GAP < VIEWPORT_PADDING) {
            if (tRect.right + tipRect.width + GAP <= vw - VIEWPORT_PADDING) {
                pos = 'right';
            }
        } else if (pos === 'right' && tRect.right + tipRect.width + GAP > vw - VIEWPORT_PADDING) {
            if (tRect.left - tipRect.width - GAP >= VIEWPORT_PADDING) {
                pos = 'left';
            }
        }

        let top = 0;
        let left = 0;
        let arrowOffset = 0;

        if (pos === 'top' || pos === 'bottom') {
            top = pos === 'top' ? tRect.top - tipRect.height - GAP : tRect.bottom + GAP;
            const idealLeft = tRect.left + tRect.width / 2 - tipRect.width / 2;
            left = Math.max(
                VIEWPORT_PADDING,
                Math.min(idealLeft, vw - tipRect.width - VIEWPORT_PADDING)
            );
            const triggerCenterX = tRect.left + tRect.width / 2;
            arrowOffset = Math.max(12, Math.min(triggerCenterX - left, tipRect.width - 12));
        } else {
            left = pos === 'left' ? tRect.left - tipRect.width - GAP : tRect.right + GAP;
            const idealTop = tRect.top + tRect.height / 2 - tipRect.height / 2;
            top = Math.max(
                VIEWPORT_PADDING,
                Math.min(idealTop, vh - tipRect.height - VIEWPORT_PADDING)
            );
            const triggerCenterY = tRect.top + tRect.height / 2;
            arrowOffset = Math.max(10, Math.min(triggerCenterY - top, tipRect.height - 10));
        }

        setResolvedPosition(pos);
        setCoords({ top, left, arrowOffset });
    }, [position]);

    useLayoutEffect(() => {
        if (!visible) {
            setCoords(null);
            return;
        }
        calcularPosicion();
    }, [visible, text, calcularPosicion]);

    useEffect(() => {
        if (!visible) return;

        const handleScrollOrResize = () => calcularPosicion();
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') hideTooltip();
        };

        window.addEventListener('scroll', handleScrollOrResize, true);
        window.addEventListener('resize', handleScrollOrResize);
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('scroll', handleScrollOrResize, true);
            window.removeEventListener('resize', handleScrollOrResize);
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [visible, calcularPosicion, hideTooltip]);

    if (!text) {
        return children;
    }

    const getArrowStyle = () => {
        if (!coords) return {};
        if (resolvedPosition === 'top') {
            return { left: `${coords.arrowOffset}px`, bottom: '-4px', transform: 'translateX(-50%) rotate(45deg)' };
        }
        if (resolvedPosition === 'bottom') {
            return { left: `${coords.arrowOffset}px`, top: '-4px', transform: 'translateX(-50%) rotate(45deg)' };
        }
        if (resolvedPosition === 'left') {
            return { top: `${coords.arrowOffset}px`, right: '-4px', transform: 'translateY(-50%) rotate(45deg)' };
        }
        return { top: `${coords.arrowOffset}px`, left: '-4px', transform: 'translateY(-50%) rotate(45deg)' };
    };

    const getArrowBorderClass = () => {
        if (resolvedPosition === 'top') return 'border-r border-b border-[#d4a72c]/30';
        if (resolvedPosition === 'bottom') return 'border-l border-t border-[#d4a72c]/30';
        if (resolvedPosition === 'left') return 'border-r border-t border-[#d4a72c]/30';
        return 'border-l border-b border-[#d4a72c]/30';
    };

    return (
        <>
            <span
                ref={triggerRef}
                className={`inline-flex items-center ${className}`}
                tabIndex={isChildDisabled ? 0 : undefined}
                aria-describedby={visible ? tooltipId : undefined}
                onMouseEnter={() => showTooltip(false)}
                onMouseLeave={hideTooltip}
                onFocus={() => showTooltip(true)}
                onBlur={hideTooltip}
            >
                {children}
            </span>

            {visible &&
                typeof document !== 'undefined' &&
                createPortal(
                    <div
                        ref={tooltipRef}
                        id={tooltipId}
                        role="tooltip"
                        style={
                            coords
                                ? { top: `${coords.top}px`, left: `${coords.left}px`, position: 'fixed' }
                                : { top: '-9999px', left: '-9999px', position: 'fixed', opacity: 0 }
                        }
                        className={`z-[9999] pointer-events-none ${maxWidth} px-3 py-2 rounded-lg bg-[#102f56] text-white text-xs font-normal leading-relaxed shadow-lg shadow-slate-900/25 border border-[#d4a72c]/30 text-left whitespace-normal break-words ${
                            coords ? 'sej-tooltip-enter' : ''
                        }`}
                    >
                        <span className="relative z-10 block">{text}</span>
                        {coords && (
                            <span
                                aria-hidden="true"
                                style={getArrowStyle()}
                                className={`absolute w-2 h-2 bg-[#102f56] ${getArrowBorderClass()}`}
                            />
                        )}
                    </div>,
                    document.body
                )}
        </>
    );
}

/**
 * Ícono compacto de ayuda contextual para ubicar junto a etiquetas de campos o filtros.
 */
export function IconoAyuda({
    text,
    position = 'top',
    variant = 'help',
    className = '',
    sizeClass = 'w-3.5 h-3.5',
}) {
    if (!text) return null;
    const Icono = variant === 'info' ? Info : HelpCircle;

    return (
        <Tooltip text={text} position={position} className={className}>
            <button
                type="button"
                onClick={(e) => e.preventDefault()}
                aria-label="Ayuda sobre este campo"
                className="inline-flex items-center justify-center rounded-full text-slate-400 hover:text-[#102f56] focus:text-[#102f56] focus:outline-none focus:ring-2 focus:ring-[#d4a72c]/40 transition-colors cursor-help align-middle"
            >
                <Icono className={sizeClass} />
            </button>
        </Tooltip>
    );
}

/**
 * Etiqueta de formulario con ícono de ayuda contextual integrado.
 */
export function LabelConAyuda({
    label,
    ayuda,
    htmlFor,
    required = false,
    position = 'top',
    className = 'block text-sm font-medium text-gray-700',
    variant = 'help',
    icon = null,
}) {
    return (
        <div className={`inline-flex items-center gap-1.5 ${className}`}>
            <label htmlFor={htmlFor} className="inline-flex items-center gap-1.5 cursor-pointer">
                {icon}
                <span>{label}</span>
                {required && <span className="text-red-500">*</span>}
            </label>
            <IconoAyuda text={ayuda} position={position} variant={variant} />
        </div>
    );
}
