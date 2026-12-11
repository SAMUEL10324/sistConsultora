import { useState, useEffect, useRef, useCallback } from 'react';
import {
    Monitor,
    FileText,
    CreditCard,
    Users,
    FileOutput,
    ReceiptText,
    Settings,
    MonitorCheck,
    BarChart3,
    Handshake,
    ChevronLeft,
    ChevronRight,
    ArrowRight,
    CheckCircle2,
    Pause,
    Play,
} from 'lucide-react';

const ICON_MAP = {
    monitor: Monitor,
    formulario: FileText,
    pago: CreditCard,
    entrevista: Users,
    derivacion: FileOutput,
    propuesta: ReceiptText,
    ejecucion: Settings,
    control: MonitorCheck,
    informe: BarChart3,
    seguimiento: Handshake,
};

const BADGE_CLASSES = {
    primary: 'bg-sej-primary text-white',
    accent: 'bg-sej-accent text-white',
    highlight: 'bg-sej-highlight text-white',
};

const ICON_CIRCLE_CLASSES = {
    'navy-white': 'bg-sej-primary text-white group-hover:bg-sej-accent group-hover:text-white',
    'navy-gold': 'bg-sej-primary text-sej-accent group-hover:bg-sej-accent group-hover:text-white',
    'gold-white': 'bg-sej-accent text-white group-hover:bg-sej-primary group-hover:text-sej-accent',
};

function getItemsPerView(width) {
    if (width >= 1024) return 3;
    if (width >= 640) return 2;
    return 1;
}

export default function ProcesoSejCarousel({ pasos = [] }) {
    const [itemsPerView, setItemsPerView] = useState(() =>
        typeof window !== 'undefined' ? getItemsPerView(window.innerWidth) : 3
    );
    const [currentIndex, setCurrentIndex] = useState(0);
    const [focusedStep, setFocusedStep] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isHovering, setIsHovering] = useState(false);
    const touchStartX = useRef(null);
    const touchDeltaX = useRef(0);

    const total = pasos.length;
    const maxIndex = Math.max(0, total - itemsPerView);

    useEffect(() => {
        const handleResize = () => {
            const nextPerView = getItemsPerView(window.innerWidth);
            setItemsPerView(nextPerView);
            setCurrentIndex((prev) => Math.min(prev, Math.max(0, total - nextPerView)));
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [total]);

    const goNext = useCallback(() => {
        setCurrentIndex((prev) => {
            const next = prev >= maxIndex ? 0 : prev + 1;
            setFocusedStep(next);
            return next;
        });
    }, [maxIndex]);

    const goPrev = useCallback(() => {
        setCurrentIndex((prev) => {
            const next = prev <= 0 ? maxIndex : prev - 1;
            setFocusedStep(next);
            return next;
        });
    }, [maxIndex]);

    const goToStep = useCallback(
        (stepIdx) => {
            setFocusedStep(stepIdx);
            const targetIndex = Math.min(Math.max(0, stepIdx), maxIndex);
            setCurrentIndex(targetIndex);
        },
        [maxIndex]
    );

    useEffect(() => {
        if (isPaused || isHovering || total <= itemsPerView) return;
        const timer = setInterval(goNext, 2500);
        return () => clearInterval(timer);
    }, [isPaused, isHovering, total, itemsPerView, goNext]);

    const handleTouchStart = (e) => {
        touchStartX.current = e.touches[0].clientX;
        touchDeltaX.current = 0;
    };

    const handleTouchMove = (e) => {
        if (touchStartX.current === null) return;
        touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
    };

    const handleTouchEnd = () => {
        if (Math.abs(touchDeltaX.current) > 45) {
            if (touchDeltaX.current < 0) {
                goNext();
            } else {
                goPrev();
            }
        }
        touchStartX.current = null;
        touchDeltaX.current = 0;
    };

    const handleKeyDown = (e) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            goNext();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            goPrev();
        }
    };

    const visibleStart = currentIndex + 1;
    const visibleEnd = Math.min(total, currentIndex + itemsPerView);

    return (
        <div
            className="relative max-w-6xl mx-auto"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            onKeyDown={handleKeyDown}
            tabIndex={0}
            role="region"
            aria-roledescription="carrusel"
            aria-label="Pasos del Proceso SEJ"
        >
            {/* Línea de pasos interactiva (1 → 10) */}
            <div className="mb-8 px-2">
                <div className="flex items-center justify-start md:justify-center gap-1 sm:gap-1.5 overflow-x-auto py-2 px-1 no-scrollbar">
                    {pasos.map((item, idx) => {
                        const isVisible = idx >= currentIndex && idx < currentIndex + itemsPerView;
                        const isFocused = idx === focusedStep;
                        return (
                            <div key={item.numero} className="flex items-center shrink-0">
                                <button
                                    type="button"
                                    onClick={() => goToStep(idx)}
                                    aria-label={`Ir al paso ${item.numero}: ${item.titulo}`}
                                    aria-current={isFocused ? 'step' : undefined}
                                    className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-xs font-bold flex items-center justify-center transition-all duration-300 border ${
                                        isFocused
                                            ? 'bg-sej-primary text-white border-sej-primary shadow-md scale-110 ring-4 ring-sej-accent/25'
                                            : isVisible
                                              ? 'bg-sej-accent/15 text-sej-primary border-sej-accent/50 hover:bg-sej-accent/25'
                                              : 'bg-white text-gray-500 border-gray-200 hover:border-sej-primary/40 hover:text-sej-primary'
                                    }`}
                                >
                                    {item.numero}
                                </button>
                                {idx < total - 1 && (
                                    <ArrowRight
                                        className={`w-3.5 h-3.5 mx-0.5 sm:mx-1 transition-colors duration-300 ${
                                            idx >= currentIndex && idx < currentIndex + itemsPerView - 1
                                                ? 'text-sej-accent'
                                                : 'text-gray-300'
                                        }`}
                                        aria-hidden="true"
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Contenedor principal del carrusel con flechas laterales */}
            <div className="relative md:px-12">
                {/* Botón Anterior (Desktop) */}
                <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Paso anterior"
                    className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 text-sej-primary shadow-md items-center justify-center hover:bg-sej-primary hover:text-white hover:border-sej-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sej-accent"
                >
                    <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Viewport del carrusel */}
                <div
                    className="overflow-hidden py-4 -my-4 px-1 -mx-1"
                    onTouchStart={handleTouchStart}
                    onTouchMove={handleTouchMove}
                    onTouchEnd={handleTouchEnd}
                >
                    <div
                        className="flex transition-transform duration-300 ease-out"
                        style={{
                            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                        }}
                    >
                        {pasos.map((item, idx) => {
                            const IconComponent = ICON_MAP[item.icono] || FileText;
                            const badgeStyle = BADGE_CLASSES[item.badgeColor] || BADGE_CLASSES.primary;
                            const circleStyle = ICON_CIRCLE_CLASSES[item.iconStyle] || ICON_CIRCLE_CLASSES['navy-white'];
                            const isLast = idx === total - 1;
                            const isHighlighted = idx === focusedStep;

                            return (
                                <div
                                    key={item.numero}
                                    style={{ flex: `0 0 ${100 / itemsPerView}%` }}
                                    className="px-3 relative"
                                >
                                    <article
                                        onClick={() => setFocusedStep(idx)}
                                        className={`card-sej text-center p-7 h-full flex flex-col justify-between relative group cursor-pointer transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg ${
                                            isHighlighted
                                                ? 'border-sej-accent/50 shadow-lg'
                                                : 'hover:border-amber-400/40'
                                        }`}
                                    >
                                        <div>
                                            {/* Badge numérico superior (1 al 10) */}
                                            <div className="flex flex-col items-center mb-5">
                                                <span
                                                    className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shadow-sm mb-2.5 ${badgeStyle}`}
                                                >
                                                    {item.numero}
                                                </span>

                                                {/* Icono circular */}
                                                <div
                                                    className={`w-16 h-16 rounded-full flex items-center justify-center shadow-md transition-all duration-300 group-hover:scale-105 ${circleStyle}`}
                                                >
                                                    <IconComponent className="w-7 h-7" strokeWidth={1.9} />
                                                </div>
                                            </div>

                                            <h3 className="text-base sm:text-lg font-bold text-sej-primary mb-2.5 leading-snug">
                                                {item.titulo}
                                            </h3>

                                            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                                                {item.descripcion}
                                            </p>
                                        </div>

                                        <div className="pt-4 mt-6 border-t border-gray-100 flex items-center justify-center">
                                            {isLast ? (
                                                <span className="text-xs font-bold text-sej-accent tracking-wider inline-flex items-center gap-1.5">
                                                    <CheckCircle2 className="w-4 h-4" />
                                                    {item.paso}
                                                </span>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        goToStep(idx + 1);
                                                    }}
                                                    className="text-xs font-bold text-sej-highlight tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform"
                                                >
                                                    {item.paso} <span aria-hidden="true">&rarr;</span>
                                                </button>
                                            )}
                                        </div>
                                    </article>

                                    {/* Conector direccional entre tarjetas visibles */}
                                    {!isLast && (
                                        <span
                                            aria-hidden="true"
                                            className={`hidden sm:flex absolute -right-2.5 top-[5.25rem] z-10 w-5 h-5 rounded-full bg-white border border-gray-200 text-sej-primary shadow-sm items-center justify-center pointer-events-none transition-opacity duration-300 ${
                                                idx >= currentIndex && idx < currentIndex + itemsPerView - 1
                                                    ? 'opacity-100'
                                                    : 'opacity-0'
                                            }`}
                                        >
                                            <ArrowRight className="w-3 h-3" />
                                        </span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Botón Siguiente (Desktop) */}
                <button
                    type="button"
                    onClick={goNext}
                    aria-label="Siguiente paso"
                    className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-gray-200 text-sej-primary shadow-md items-center justify-center hover:bg-sej-primary hover:text-white hover:border-sej-primary transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sej-accent"
                >
                    <ChevronRight className="w-5 h-5" />
                </button>
            </div>

            {/* Barra de estado y controles inferiores */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 max-w-4xl mx-auto px-2">
                <span className="text-xs font-semibold text-gray-500">
                    Mostrando pasos{' '}
                    <span className="text-sej-primary font-bold">
                        {visibleStart === visibleEnd ? visibleStart : `${visibleStart}–${visibleEnd}`}
                    </span>{' '}
                    de <span className="text-sej-primary font-bold">{total}</span>
                </span>

                {/* Barra de progreso */}
                <div className="flex-1 max-w-xs h-1.5 bg-gray-100 rounded-full overflow-hidden hidden sm:block">
                    <div
                        className="h-full bg-gradient-to-r from-sej-primary to-sej-accent rounded-full transition-all duration-500"
                        style={{ width: `${(visibleEnd / total) * 100}%` }}
                    />
                </div>

                {/* Controles móviles + Pausa/Reproducir */}
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setIsPaused((prev) => !prev)}
                        aria-label={isPaused ? 'Reanudar carrusel automático' : 'Pausar carrusel automático'}
                        title={isPaused ? 'Reanudar reproducción automática' : 'Pausar reproducción automática'}
                        className="w-9 h-9 rounded-full border border-gray-200 bg-white text-gray-600 hover:text-sej-primary hover:border-sej-primary/40 flex items-center justify-center transition-colors"
                    >
                        {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                    </button>

                    <div className="flex md:hidden items-center gap-1.5">
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="Paso anterior"
                            className="w-9 h-9 rounded-full border border-gray-200 bg-white text-sej-primary hover:bg-sej-primary hover:text-white flex items-center justify-center transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="Siguiente paso"
                            className="w-9 h-9 rounded-full border border-gray-200 bg-white text-sej-primary hover:bg-sej-primary hover:text-white flex items-center justify-center transition-colors"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
