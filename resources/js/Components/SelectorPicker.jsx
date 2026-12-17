import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';

export default function SelectorPicker({
    value = '',
    modelValue,
    options = [],
    label = null,
    placeholder = 'Seleccionar',
    disabled = false,
    clearable = false,
    width = '180px',
    popoverWidth = null,
    className = '',
    triggerClassName = '',
    icon = null,
    error = false,
    id,
    name,
    onChange,
    'onUpdate:modelValue': onUpdateModelValue,
    ...rest
}) {
    const currentValue = modelValue !== undefined ? modelValue : value;
    const [abierto, setAbierto] = useState(false);
    const [popStyle, setPopStyle] = useState({});

    const rootEl = useRef(null);
    const popEl = useRef(null);
    const listEl = useRef(null);

    const normalizar = useCallback((val) => String(val ?? ''), []);

    const normalizedOptions = useMemo(() => {
        return (options || []).map((op) => {
            if (typeof op === 'object' && op !== null && 'value' in op) {
                return {
                    value: op.value,
                    label: op.label ?? String(op.value),
                    disabled: !!op.disabled,
                };
            }
            return {
                value: op,
                label: String(op),
                disabled: false,
            };
        });
    }, [options]);

    const opcionActual = useMemo(() => {
        return normalizedOptions.find((op) => normalizar(op.value) === normalizar(currentValue)) ?? null;
    }, [normalizedOptions, currentValue, normalizar]);

    const display = opcionActual?.label ?? '';

    const calcularPosicion = useCallback(() => {
        if (!rootEl.current) return;
        const rect = rootEl.current.getBoundingClientRect();
        const rawWidth = popoverWidth ? (parseInt(popoverWidth, 10) || rect.width) : rect.width;
        const clampedWidth = Math.min(rawWidth, window.innerWidth - 16);
        let left = rect.left;
        if (left + clampedWidth > window.innerWidth - 8) {
            left = Math.max(8, window.innerWidth - clampedWidth - 8);
        }
        const espacioAbajo = window.innerHeight - rect.bottom;
        const abrirArriba = espacioAbajo < 240 && rect.top > espacioAbajo;

        setPopStyle({
            position: 'fixed',
            ...(abrirArriba
                ? { bottom: `${window.innerHeight - rect.top + 5}px`, top: 'auto' }
                : { top: `${rect.bottom + 5}px`, bottom: 'auto' }),
            left: `${left}px`,
            width: popoverWidth ? `${clampedWidth}px` : `${clampedWidth}px`,
            zIndex: 9999,
        });
    }, [popoverWidth]);

    const scrollToActivo = useCallback(() => {
        if (!listEl.current) return;
        const activo = listEl.current.querySelector('.sp-option.activo');
        if (activo) {
            activo.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
    }, []);

    const abrir = () => {
        if (disabled) return;
        setAbierto(true);
    };

    const cerrar = () => {
        setAbierto(false);
    };

    const toggleAbrir = () => {
        if (disabled) return;
        abierto ? cerrar() : abrir();
    };

    const seleccionar = (opcion) => {
        if (opcion.disabled) return;
        onChange?.(opcion.value, opcion);
        onUpdateModelValue?.(opcion.value);
        cerrar();
    };

    const limpiar = () => {
        onChange?.('', null);
        onUpdateModelValue?.('');
        cerrar();
    };

    useEffect(() => {
        if (abierto) {
            calcularPosicion();
            const timer = setTimeout(() => {
                scrollToActivo();
            }, 60);
            return () => clearTimeout(timer);
        }
    }, [abierto, calcularPosicion, scrollToActivo]);

    useEffect(() => {
        if (disabled) {
            setAbierto(false);
        }
    }, [disabled]);

    useEffect(() => {
        if (!abierto) return;

        const onClickFuera = (e) => {
            const clickEnTrigger = rootEl.current?.contains(e.target);
            const clickEnPopover = popEl.current?.contains(e.target);
            if (!clickEnTrigger && !clickEnPopover) {
                cerrar();
            }
        };

        const onKeyDown = (e) => {
            if (e.key === 'Escape') {
                cerrar();
            }
        };

        const recalcular = () => {
            calcularPosicion();
        };

        document.addEventListener('mousedown', onClickFuera);
        document.addEventListener('keydown', onKeyDown);
        window.addEventListener('scroll', recalcular, true);
        window.addEventListener('resize', recalcular);

        return () => {
            document.removeEventListener('mousedown', onClickFuera);
            document.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('scroll', recalcular, true);
            window.removeEventListener('resize', recalcular);
        };
    }, [abierto, calcularPosicion]);

    return (
        <div
            className={`sp-wrap ${className}`}
            ref={rootEl}
            style={{ width: width || undefined, ...rest.style }}
            id={id}
        >
            {label && <label className="sp-label">{label}</label>}

            <button
                type="button"
                id={name ? `${name}-trigger` : undefined}
                className={`sp-trigger ${abierto ? 'sp-open' : ''} ${disabled ? 'sp-disabled' : ''} ${opcionActual ? 'sp-filled' : ''} ${error ? 'sp-error' : ''} ${triggerClassName}`}
                disabled={disabled}
                onClick={toggleAbrir}
            >
                <div className="flex items-center gap-2 overflow-hidden flex-1">
                    {icon && <span className="sp-icon shrink-0 text-gray-500">{icon}</span>}
                    <span className="sp-value">{display || placeholder}</span>
                </div>

                <svg
                    className={`sp-arrow ${abierto ? 'rotated' : ''}`}
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="6 9 12 15 18 9" />
                </svg>
            </button>

            {abierto &&
                createPortal(
                    <div ref={popEl} className="sp-pop" style={popStyle}>
                        {normalizedOptions.length === 0 ? (
                            <div className="sp-empty">Sin opciones disponibles</div>
                        ) : (
                            <div ref={listEl} className="sp-list">
                                {normalizedOptions.map((opcion) => (
                                    <button
                                        key={String(opcion.value)}
                                        type="button"
                                        className={`sp-option ${normalizar(opcion.value) === normalizar(currentValue) ? 'activo' : ''} ${opcion.disabled ? 'disabled' : ''}`}
                                        disabled={opcion.disabled}
                                        onClick={() => seleccionar(opcion)}
                                    >
                                        <span className="sp-option-label">{opcion.label}</span>
                                    </button>
                                ))}
                            </div>
                        )}

                        {clearable && opcionActual && (
                            <div className="sp-footer">
                                <button type="button" className="sp-clear" onClick={limpiar}>
                                    Limpiar
                                </button>
                            </div>
                        )}
                    </div>,
                    document.body
                )}
        </div>
    );
}
