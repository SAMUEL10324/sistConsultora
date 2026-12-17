import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';

export default function CalendarioPicker({
    value = '',
    modelValue,
    label = '',
    placeholder = 'Seleccioná una fecha',
    error = '',
    disabled = false,
    minDate = '',
    maxDate = '',
    offsetY = 5,
    width = 236,
    height = 0,
    className = '',
    inputClassName = '',
    id,
    name,
    onChange,
    'onUpdate:modelValue': onUpdateModelValue,
    ...rest
}) {
    const currentValue = modelValue !== undefined ? modelValue : value;

    const [abierto, setAbierto] = useState(false);
    const [vista, setVista] = useState('dias'); // 'dias' | 'meses' | 'anios'
    const [popStyle, setPopStyle] = useState({});

    const wrapperRef = useRef(null);
    const popRef = useRef(null);

    const hoy = useMemo(() => new Date(), []);
    const ANIO_MIN = 1920;
    const ANIO_MAX = hoy.getFullYear() + 10;

    const hoyStr = useMemo(() => {
        const y = hoy.getFullYear();
        const m = String(hoy.getMonth() + 1).padStart(2, '0');
        const d = String(hoy.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }, [hoy]);

    const [navAnio, setNavAnio] = useState(() => {
        if (currentValue) {
            const y = parseInt(String(currentValue).split('-')[0], 10);
            if (!isNaN(y)) return y;
        }
        return hoy.getFullYear();
    });

    const [navMes, setNavMes] = useState(() => {
        if (currentValue) {
            const m = parseInt(String(currentValue).split('-')[1], 10);
            if (!isNaN(m)) return m - 1;
        }
        return hoy.getMonth();
    });

    useEffect(() => {
        if (currentValue) {
            const parts = String(currentValue).split('-').map(Number);
            if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
                setNavAnio(parts[0]);
                setNavMes(parts[1] - 1);
            }
        }
    }, [currentValue]);

    const MESES = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];
    const DIAS_CORTOS = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];

    const textoInput = useMemo(() => {
        if (!currentValue) return '';
        const parts = String(currentValue).split('-');
        if (parts.length === 3) {
            const [y, m, d] = parts;
            return `${d}/${m}/${y}`;
        }
        return String(currentValue);
    }, [currentValue]);

    const inputStyle = useMemo(() => {
        const s = {};
        if (typeof width === 'number') {
            s.width = `${width}px`;
        } else if (width) {
            s.width = width;
        }

        if (height > 0) {
            s.height = `${height}px`;
            s.minHeight = `${height}px`;
            s.paddingTop = '0';
            s.paddingBottom = '0';
            s.lineHeight = `${height}px`;
        }
        return s;
    }, [width, height]);

    const diasDelMes = useMemo(() => {
        const primero = new Date(navAnio, navMes, 1);
        const ultimo = new Date(navAnio, navMes + 1, 0);

        let inicioSemana = primero.getDay() - 1;
        if (inicioSemana < 0) inicioSemana = 6;

        const dias = [];
        for (let i = 0; i < inicioSemana; i++) {
            dias.push(null);
        }
        for (let d = 1; d <= ultimo.getDate(); d++) {
            const fecha = `${navAnio}-${String(navMes + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            dias.push(fecha);
        }
        return dias;
    }, [navAnio, navMes]);

    const listaAnios = useMemo(() => {
        const arr = [];
        for (let a = ANIO_MAX; a >= ANIO_MIN; a--) {
            arr.push(a);
        }
        return arr;
    }, [ANIO_MAX, ANIO_MIN]);

    const esSeleccionado = (f) => f === currentValue;
    const esHoy = (f) => f === hoyStr;

    const estaDeshabilitado = useCallback((f) => {
        if (!f) return true;
        if (minDate && f < minDate) return true;
        if (maxDate && f > maxDate) return true;
        return false;
    }, [minDate, maxDate]);

    const calcularPosicion = useCallback(() => {
        if (!wrapperRef.current) return;
        const rect = wrapperRef.current.getBoundingClientRect();
        const parsedWidth = typeof width === 'number'
            ? width
            : (width === '100%' ? rect.width : (parseInt(width, 10) || 236));
        const finalWidth = Math.max(parsedWidth, 236);

        let left = rect.left;
        if (left + finalWidth > window.innerWidth - 10) {
            left = Math.max(10, window.innerWidth - finalWidth - 10);
        }

        const espacioAbajo = window.innerHeight - rect.bottom;
        const abrirArriba = espacioAbajo < 275 && rect.top > espacioAbajo;

        setPopStyle({
            position: 'fixed',
            ...(abrirArriba
                ? { bottom: `${window.innerHeight - rect.top + offsetY}px`, top: 'auto' }
                : { top: `${rect.bottom + offsetY}px`, bottom: 'auto' }),
            left: `${left}px`,
            zIndex: 9999,
            width: `${Math.min(finalWidth, window.innerWidth - 20)}px`,
        });
    }, [offsetY, width]);

    const abrir = () => {
        if (disabled) return;
        if (!abierto) {
            setVista('dias');
            if (currentValue) {
                const parts = String(currentValue).split('-').map(Number);
                if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
                    setNavAnio(parts[0]);
                    setNavMes(parts[1] - 1);
                }
            } else {
                setNavAnio(hoy.getFullYear());
                setNavMes(hoy.getMonth());
            }
        }
        setAbierto((prev) => !prev);
    };

    const cerrar = () => {
        setAbierto(false);
    };

    const seleccionarDia = (fecha) => {
        if (!fecha || estaDeshabilitado(fecha)) return;
        onChange?.(fecha);
        onUpdateModelValue?.(fecha);
        cerrar();
    };

    const mesAnterior = () => {
        if (navMes === 0) {
            setNavMes(11);
            setNavAnio((a) => a - 1);
        } else {
            setNavMes((m) => m - 1);
        }
    };

    const mesSiguiente = () => {
        if (navMes === 11) {
            setNavMes(0);
            setNavAnio((a) => a + 1);
        } else {
            setNavMes((m) => m + 1);
        }
    };

    const seleccionarMes = (m) => {
        setNavMes(m);
        setVista('dias');
    };

    const seleccionarAnio = (a) => {
        setNavAnio(a);
        setVista('meses');
    };

    useEffect(() => {
        if (disabled) {
            setAbierto(false);
        }
    }, [disabled]);

    useEffect(() => {
        if (!abierto) return;

        calcularPosicion();

        const handleClickOutside = (e) => {
            const clickEnTrigger = wrapperRef.current && wrapperRef.current.contains(e.target);
            const clickEnPop = popRef.current && popRef.current.contains(e.target);
            if (!clickEnTrigger && !clickEnPop) {
                cerrar();
            }
        };

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                cerrar();
            }
        };

        const handleRecalcular = () => {
            calcularPosicion();
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        window.addEventListener('scroll', handleRecalcular, true);
        window.addEventListener('resize', handleRecalcular);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('scroll', handleRecalcular, true);
            window.removeEventListener('resize', handleRecalcular);
        };
    }, [abierto, calcularPosicion]);

    return (
        <div className={`cpk ${className}`} ref={wrapperRef} style={{ width: width || undefined }} id={id}>
            {label && <label className="cpk-label">{label}</label>}

            <div style={{ position: 'relative' }}>
                <input
                    type="text"
                    readOnly
                    id={name ? `${name}-input` : undefined}
                    name={name}
                    className={`cpk-trigger ${error ? 'input-error' : ''} ${abierto ? 'cpk-open' : ''} ${inputClassName}`}
                    style={inputStyle}
                    value={textoInput}
                    placeholder={placeholder}
                    disabled={disabled}
                    onClick={abrir}
                    {...rest}
                />
                <svg
                    style={{
                        position: 'absolute',
                        right: '10px',
                        top: '50%',
                        transform: abierto ? 'translateY(-50%) rotate(180deg)' : 'translateY(-50%) rotate(0deg)',
                        transition: 'transform 0.15s cubic-bezier(0.4, 0, 0.2, 1)',
                        color: 'var(--ink-mute)',
                        pointerEvents: 'none',
                    }}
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
            </div>

            {error && <span className="cpk-error">{error}</span>}

            {abierto &&
                createPortal(
                    <div className="cpk-pop" style={popStyle} ref={popRef}>
                        {/* ── DÍAS ── */}
                        {vista === 'dias' && (
                            <>
                                <div className="cpk-hd">
                                    <button
                                        className="cpk-nav"
                                        type="button"
                                        onClick={mesAnterior}
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="15 18 9 12 15 6" />
                                        </svg>
                                    </button>
                                    <button
                                        className="cpk-hd__btn"
                                        type="button"
                                        onClick={() => setVista('meses')}
                                    >
                                        {MESES[navMes]?.slice(0, 3)} {navAnio}
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.45 }}>
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </button>
                                    <button
                                        className="cpk-nav"
                                        type="button"
                                        onClick={mesSiguiente}
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="9 18 15 12 9 6" />
                                        </svg>
                                    </button>
                                </div>

                                <div className="cpk-week-hd">
                                    {DIAS_CORTOS.map((d) => (
                                        <span key={d}>{d}</span>
                                    ))}
                                </div>

                                <div className="cpk-dias">
                                    {diasDelMes.map((fecha, i) => (
                                        <button
                                            key={fecha || `empty-${i}`}
                                            type="button"
                                            className={`cpk-dia ${!fecha ? 'cpk-dia--empty' : ''} ${esHoy(fecha) ? 'cpk-dia--hoy' : ''} ${esSeleccionado(fecha) ? 'cpk-dia--sel' : ''} ${estaDeshabilitado(fecha) ? 'cpk-dia--disabled' : ''}`}
                                            disabled={!fecha || estaDeshabilitado(fecha)}
                                            onClick={() => seleccionarDia(fecha)}
                                        >
                                            {fecha ? Number(fecha.split('-')[2]) : ''}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}

                        {/* ── MESES ── */}
                        {vista === 'meses' && (
                            <>
                                <div className="cpk-hd">
                                    <button
                                        className="cpk-nav"
                                        type="button"
                                        onClick={() => setNavAnio((a) => a - 1)}
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="15 18 9 12 15 6" />
                                        </svg>
                                    </button>
                                    <button
                                        className="cpk-hd__btn"
                                        type="button"
                                        onClick={() => setVista('anios')}
                                    >
                                        {navAnio}
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.45 }}>
                                            <polyline points="6 9 12 15 18 9" />
                                        </svg>
                                    </button>
                                    <button
                                        className="cpk-nav"
                                        type="button"
                                        onClick={() => setNavAnio((a) => a + 1)}
                                    >
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="9 18 15 12 9 6" />
                                        </svg>
                                    </button>
                                </div>

                                <div className="cpk-meses">
                                    {MESES.map((mes, idx) => (
                                        <button
                                            key={mes}
                                            type="button"
                                            className={`cpk-mes ${idx === navMes ? 'cpk-mes--sel' : ''} ${idx === hoy.getMonth() && navAnio === hoy.getFullYear() ? 'cpk-mes--actual' : ''}`}
                                            onClick={() => seleccionarMes(idx)}
                                        >
                                            {mes.slice(0, 3)}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}

                        {/* ── AÑOS ── */}
                        {vista === 'anios' && (
                            <>
                                <div className="cpk-hd">
                                    <span className="cpk-hd__label">Elegí el año</span>
                                </div>
                                <div className="cpk-anios">
                                    {listaAnios.map((anio) => (
                                        <button
                                            key={anio}
                                            type="button"
                                            className={`cpk-anio ${anio === navAnio ? 'cpk-anio--sel' : ''} ${anio === hoy.getFullYear() ? 'cpk-anio--actual' : ''}`}
                                            onClick={() => seleccionarAnio(anio)}
                                        >
                                            {anio}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>,
                    document.body
                )}
        </div>
    );
}
