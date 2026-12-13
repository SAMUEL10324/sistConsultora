import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Link } from '@inertiajs/react';
import {
    ArrowRight,
    BarChart3,
    Briefcase,
    Building2,
    Calculator,
    ChevronLeft,
    ChevronRight,
    Compass,
    FileCheck2,
    GraduationCap,
    Scale,
    ShieldCheck,
    Users,
} from 'lucide-react';

const AUTOPLAY_INTERVAL_MS = 2600;
const INTERACTION_PAUSE_MS = 4500;

const ICON_BY_KEY = {
    scale: Scale,
    juridica: Scale,
    legal: Scale,
    'chart-bar': BarChart3,
    barchart3: BarChart3,
    calculator: Calculator,
    shield: ShieldCheck,
    shieldcheck: ShieldCheck,
    users: Users,
    graduationcap: GraduationCap,
    filecheck: FileCheck2,
    'light-bulb': Compass,
    compass: Compass,
    building: Building2,
    building2: Building2,
    briefcase: Briefcase,
};

function resolverIcono(icono, nombre = '') {
    if (icono) {
        const key = String(icono).toLowerCase().replace(/[^a-z0-9-]/g, '');
        if (ICON_BY_KEY[key]) return ICON_BY_KEY[key];
    }

    const texto = nombre.toLowerCase();
    if (texto.includes('juríd') || texto.includes('jurid') || texto.includes('legal')) return Scale;
    if (texto.includes('contab') || texto.includes('tribut') || texto.includes('fiscal')) return Calculator;
    if (texto.includes('económ') || texto.includes('econom') || texto.includes('finanz')) return BarChart3;
    if (texto.includes('auditor') || texto.includes('complian') || texto.includes('riesgo')) return ShieldCheck;
    if (texto.includes('rrhh') || texto.includes('human') || texto.includes('laboral')) return Users;
    if (texto.includes('capacit') || texto.includes('formac')) return GraduationCap;
    if (texto.includes('gestor') || texto.includes('habilit') || texto.includes('trámit') || texto.includes('tramit')) return FileCheck2;
    if (texto.includes('estrat') || texto.includes('corporat')) return Compass;

    return Briefcase;
}

function resolverEtiqueta(nombre = '', indice = 0) {
    const numero = String(indice + 1).padStart(2, '0');
    const texto = nombre.toLowerCase();

    if (texto.includes('rrhh') || texto.includes('recursos humanos') || texto.includes('capital humano')) {
        return `${numero} · RRHH`;
    }
    if (texto.includes('juríd') || texto.includes('jurid') || texto.includes('legal')) {
        return `${numero} · LEGALES`;
    }
    if (texto.includes('contab') || texto.includes('tribut')) {
        return `${numero} · CONTABLE`;
    }
    if (texto.includes('auditor')) {
        return `${numero} · AUDITORÍA`;
    }
    if (texto.includes('capacit') || texto.includes('formac')) {
        return `${numero} · CAPACITACIÓN`;
    }
    if (texto.includes('gestor') || texto.includes('habilit')) {
        return `${numero} · GESTORÍA`;
    }
    if (texto.includes('estrat')) {
        return `${numero} · ESTRATEGIA`;
    }
    if (texto.includes('económ') || texto.includes('econom')) {
        return `${numero} · ECONÓMICA`;
    }

    const primeraPalabra = nombre
        .trim()
        .split(/\s+/)[0]
        ?.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ]/g, '');

    if (primeraPalabra && primeraPalabra.length >= 3) {
        return `${numero} · ${primeraPalabra.slice(0, 14).toUpperCase()}`;
    }

    return `ÁREA ${numero}`;
}

function getViewportMode(width) {
    if (width < 640) return 'mobile';
    if (width < 1024) return 'tablet';
    return 'desktop';
}

export default function AreasCoverflowCarousel({
    areas = [],
    autoplayDefault = true,
}) {
    const items = useMemo(() => {
        return (areas || [])
            .filter(Boolean)
            .map((area, idx) => {
                const nombre = (area.nombre || area.title || `Área ${idx + 1}`).trim();
                const descripcion =
                    (area.descripcion || area.shortDesc || '').trim() ||
                    'Asesoramiento técnico especializado orientado a la seguridad jurídica, económica y operativa de su organización.';

                return {
                    id: area.id ?? `area-${idx}`,
                    nombre,
                    etiqueta: area.etiqueta || resolverEtiqueta(nombre, idx),
                    descripcion,
                    Icon: resolverIcono(area.icono || area.iconName, nombre),
                };
            });
    }, [areas]);

    const total = items.length;
    const [activeIndex, setActiveIndex] = useState(0);
    const [viewportMode, setViewportMode] = useState(() =>
        typeof window !== 'undefined' ? getViewportMode(window.innerWidth) : 'desktop'
    );
    const [isHovering, setIsHovering] = useState(false);
    const [isInteractionPaused, setIsInteractionPaused] = useState(false);
    const [hoveredSideIndex, setHoveredSideIndex] = useState(null);

    const resumeTimerRef = useRef(null);
    const touchStartX = useRef(null);
    const touchStartY = useRef(null);
    const touchDeltaX = useRef(0);
    const isHorizontalSwipe = useRef(false);

    useEffect(() => {
        if (activeIndex >= total && total > 0) {
            setActiveIndex(0);
        }
    }, [activeIndex, total]);

    useEffect(() => {
        const handleResize = () => {
            setViewportMode(getViewportMode(window.innerWidth));
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        return () => {
            if (resumeTimerRef.current) {
                clearTimeout(resumeTimerRef.current);
            }
        };
    }, []);

    const pauseTemporarily = useCallback(() => {
        setIsInteractionPaused(true);
        if (resumeTimerRef.current) {
            clearTimeout(resumeTimerRef.current);
        }
        resumeTimerRef.current = setTimeout(() => {
            setIsInteractionPaused(false);
            resumeTimerRef.current = null;
        }, INTERACTION_PAUSE_MS);
    }, []);

    const goNext = useCallback(
        (manual = false) => {
            if (total <= 1) return;
            if (manual) pauseTemporarily();
            setActiveIndex((prev) => (prev + 1) % total);
        },
        [total, pauseTemporarily]
    );

    const goPrev = useCallback(
        (manual = false) => {
            if (total <= 1) return;
            if (manual) pauseTemporarily();
            setActiveIndex((prev) => (prev - 1 + total) % total);
        },
        [total, pauseTemporarily]
    );

    const goTo = useCallback(
        (index) => {
            if (index === activeIndex || index < 0 || index >= total) return;
            pauseTemporarily();
            setActiveIndex(index);
        },
        [activeIndex, total, pauseTemporarily]
    );

    // Autoplay con pausa automática al pasar el cursor o interactuar
    useEffect(() => {
        if (!autoplayDefault || isHovering || isInteractionPaused || total <= 1) {
            return;
        }
        const timer = setInterval(() => {
            goNext(false);
        }, AUTOPLAY_INTERVAL_MS);

        return () => clearInterval(timer);
    }, [autoplayDefault, isHovering, isInteractionPaused, total, goNext]);

    // Soporte táctil (swipe horizontal sin bloquear scroll vertical)
    const handleTouchStart = (e) => {
        const touch = e.touches[0];
        touchStartX.current = touch.clientX;
        touchStartY.current = touch.clientY;
        touchDeltaX.current = 0;
        isHorizontalSwipe.current = false;
    };

    const handleTouchMove = (e) => {
        if (touchStartX.current === null || touchStartY.current === null) return;
        const touch = e.touches[0];
        const dx = touch.clientX - touchStartX.current;
        const dy = touch.clientY - touchStartY.current;

        if (!isHorizontalSwipe.current && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) {
            isHorizontalSwipe.current = true;
        }

        if (isHorizontalSwipe.current) {
            touchDeltaX.current = dx;
        }
    };

    const handleTouchEnd = () => {
        if (isHorizontalSwipe.current && Math.abs(touchDeltaX.current) > 40) {
            if (touchDeltaX.current < 0) {
                goNext(true);
            } else {
                goPrev(true);
            }
        }
        touchStartX.current = null;
        touchStartY.current = null;
        touchDeltaX.current = 0;
        isHorizontalSwipe.current = false;
    };

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            goNext(true);
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goPrev(true);
        }
    };

    if (total === 0) {
        return null;
    }

    // Cálculo de distancia circular más corta respecto a la tarjeta activa
    const getCircularOffset = (index) => {
        let offset = index - activeIndex;
        if (total > 2) {
            const half = Math.floor(total / 2);
            if (offset > half) offset -= total;
            if (offset < -half) offset += total;
        }
        return offset;
    };

    // Parámetros de perspectiva 3D por dispositivo
    const getCardStyle = (offset, isHoveredSide) => {
        const abs = Math.abs(offset);
        const sign = offset < 0 ? -1 : 1;

        if (offset === 0) {
            return {
                transform: 'translate3d(0%, 0px, 0px) scale(1) rotateY(0deg)',
                opacity: 1,
                zIndex: 30,
                pointerEvents: 'auto',
            };
        }

        if (abs === 1) {
            const config =
                viewportMode === 'mobile'
                    ? { x: 74, z: -90, scale: 0.86, rotateY: 20, opacity: 0.44 }
                    : viewportMode === 'tablet'
                        ? { x: 58, z: -115, scale: 0.84, rotateY: 26, opacity: 0.56 }
                        : { x: 64, z: -140, scale: 0.84, rotateY: 30, opacity: 0.62 };

            const hoverBoostScale = isHoveredSide ? 0.025 : 0;
            const hoverBoostOpacity = isHoveredSide ? 0.2 : 0;

            return {
                transform: `translate3d(${sign * config.x}%, 0px, ${config.z}px) scale(${config.scale + hoverBoostScale}) rotateY(${-sign * config.rotateY}deg)`,
                opacity: Math.min(0.9, config.opacity + hoverBoostOpacity),
                zIndex: 20,
                pointerEvents: 'auto',
            };
        }

        // Resto de tarjetas ocultas de forma fluida detrás de las laterales
        return {
            transform: `translate3d(${sign * 110}%, 0px, -260px) scale(0.68) rotateY(${-sign * 42}deg)`,
            opacity: 0,
            zIndex: 5,
            pointerEvents: 'none',
        };
    };

    const cardWidthClass =
        viewportMode === 'mobile'
            ? 'w-[82%] max-w-[330px]'
            : viewportMode === 'tablet'
                ? 'w-[370px]'
                : 'w-[420px]';

    return (
        <div
            className="relative select-none outline-none"
            tabIndex={0}
            role="region"
            aria-roledescription="carrusel"
            aria-label="Carrusel 3D de Áreas de Consultora SEJ"
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => {
                setIsHovering(false);
                setHoveredSideIndex(null);
            }}
            onFocus={() => setIsHovering(true)}
            onBlur={() => setIsHovering(false)}
        >
            {/* Escenario 3D Coverflow */}
            <div
                className="relative overflow-hidden py-8 sm:py-12 -my-4"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                {/* Botón Anterior */}
                {total > 1 && (
                    <button
                        type="button"
                        onClick={() => goPrev(true)}
                        aria-label="Área anterior"
                        className="flex absolute left-1.5 sm:left-2 lg:left-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/90 text-sej-primary shadow-lg shadow-sej-primary/10 items-center justify-center hover:bg-sej-primary hover:text-sej-accent hover:border-sej-primary hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sej-accent"
                    >
                        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                )}

                {/* Contenedor con perspectiva 3D */}
                <div
                    className="relative mx-auto flex items-center justify-center h-[310px] sm:h-[330px]"
                    style={{
                        perspective: '1300px',
                        transformStyle: 'preserve-3d',
                    }}
                >
                    {items.map((area, idx) => {
                        const offset = getCircularOffset(idx);
                        const isActive = offset === 0;
                        const isAdjacent = Math.abs(offset) === 1;
                        const isHoveredSide = isAdjacent && hoveredSideIndex === idx;
                        const style = getCardStyle(offset, isHoveredSide);
                        const IconComponent = area.Icon;

                        return (
                            <article
                                key={area.id}
                                aria-hidden={!isActive && !isAdjacent}
                                onClick={() => {
                                    if (isAdjacent) {
                                        goTo(idx);
                                    }
                                }}
                                onMouseEnter={() => {
                                    if (isAdjacent) setHoveredSideIndex(idx);
                                }}
                                onMouseLeave={() => {
                                    if (hoveredSideIndex === idx) setHoveredSideIndex(null);
                                }}
                                style={{
                                    ...style,
                                    transition:
                                        Math.abs(offset) >= 2
                                            ? 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease-out'
                                            : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 400ms ease, border-color 350ms ease',
                                    willChange: 'transform, opacity',
                                }}
                                className={`absolute ${cardWidthClass} h-[285px] sm:h-[300px] rounded-3xl bg-white border flex flex-col justify-between overflow-hidden ${
                                    isActive
                                        ? 'border-sej-accent/55 shadow-[0_24px_55px_-16px_rgba(10,35,66,0.22)] cursor-default'
                                        : isAdjacent
                                            ? 'border-slate-200/90 shadow-lg shadow-sej-primary/5 cursor-pointer'
                                            : 'border-slate-200/60 shadow-none'
                                }`}
                            >
                                {/* Línea superior institucional dorada/azul */}
                                <div
                                    className={`h-1.5 w-full transition-opacity duration-500 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-sej-primary via-sej-accent to-sej-primary opacity-100'
                                            : 'bg-slate-200 opacity-60'
                                    }`}
                                />

                                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                                    {/* Cabecera: Etiqueta breve + Ícono institucional */}
                                    <div>
                                        <div className="flex items-center justify-between gap-3 mb-5">
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase border transition-colors duration-300 ${
                                                    isActive
                                                        ? 'bg-sej-primary/5 text-sej-primary border-sej-accent/40'
                                                        : 'bg-slate-50 text-slate-500 border-slate-200'
                                                }`}
                                            >
                                                <span
                                                    className={`w-1.5 h-1.5 rounded-full ${
                                                        isActive ? 'bg-sej-accent' : 'bg-slate-300'
                                                    }`}
                                                />
                                                {area.etiqueta}
                                            </span>

                                            <div
                                                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ${
                                                    isActive
                                                        ? 'bg-sej-primary text-sej-accent shadow-md shadow-sej-primary/20'
                                                        : 'bg-slate-100 text-sej-primary/70'
                                                }`}
                                            >
                                                <IconComponent className="w-5 h-5" strokeWidth={1.9} />
                                            </div>
                                        </div>

                                        {/* Título claro del área */}
                                        <h3
                                            className={`text-xl sm:text-2xl font-extrabold tracking-tight leading-snug mb-2.5 line-clamp-1 transition-colors duration-300 ${
                                                isActive ? 'text-sej-primary' : 'text-slate-700'
                                            }`}
                                        >
                                            {area.nombre}
                                        </h3>

                                        {/* Descripción concisa de 1 a 2 líneas */}
                                        <p className="text-sm text-gray-600 leading-relaxed line-clamp-2">
                                            {area.descripcion}
                                        </p>
                                    </div>

                                    {/* Pie discreto con acción en la tarjeta activa */}
                                    <div
                                        className={`pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-3 transition-all duration-400 ${
                                            isActive
                                                ? 'opacity-100 translate-y-0'
                                                : 'opacity-0 translate-y-1 pointer-events-none'
                                        }`}
                                    >
                                        <Link
                                            href={`/servicios?area=${encodeURIComponent(area.nombre)}`}
                                            tabIndex={isActive ? 0 : -1}
                                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-sej-primary hover:text-sej-accent transition-colors group/link"
                                        >
                                            <span>Conocer más</span>
                                            <ArrowRight className="w-4 h-4 text-sej-accent transition-transform duration-200 group-hover/link:translate-x-1" />
                                        </Link>

                                        <Link
                                            href={`/contacto?area=${encodeURIComponent(area.nombre)}`}
                                            tabIndex={isActive ? 0 : -1}
                                            className="text-[11px] sm:text-xs font-semibold text-slate-500 hover:text-sej-primary px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-amber-50/70 border border-slate-200/80 hover:border-sej-accent/40 transition-all whitespace-nowrap"
                                        >
                                            Solicitar asesoramiento
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Botón Siguiente */}
                {total > 1 && (
                    <button
                        type="button"
                        onClick={() => goNext(true)}
                        aria-label="Siguiente área"
                        className="flex absolute right-1.5 sm:right-2 lg:right-6 top-1/2 -translate-y-1/2 z-40 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/90 text-sej-primary shadow-lg shadow-sej-primary/10 items-center justify-center hover:bg-sej-primary hover:text-sej-accent hover:border-sej-primary hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sej-accent"
                    >
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                )}
            </div>
        </div>
    );
}
