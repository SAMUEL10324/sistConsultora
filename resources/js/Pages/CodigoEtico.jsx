import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import {
    Award,
    Compass,
    Handshake,
    ShieldCheck,
    Lock,
    ClipboardCheck,
    FileSearch,
    Scale,
    BookOpenCheck,
    Users,
    Mail,
    MapPin,
    ArrowLeft,
    ArrowRight,
    FileCheck2,
    ChevronRight,
    Sparkles,
} from 'lucide-react';

const SECCIONES = [
    {
        id: 'proposito-alcance',
        numero: '01',
        titulo: 'Propósito y Alcance',
        icono: Compass,
    },
    {
        id: 'transparencia-trato-cercano',
        numero: '02',
        titulo: 'Transparencia y Trato Cercano',
        icono: Handshake,
    },
    {
        id: 'resguardo-patrimonial',
        numero: '03',
        titulo: 'Resguardo Patrimonial y Planificación Preventiva',
        icono: ShieldCheck,
    },
    {
        id: 'secreto-profesional',
        numero: '04',
        titulo: 'Secreto Profesional y Confidencialidad Absoluta',
        icono: Lock,
    },
    {
        id: 'rigor-tecnico-manuales',
        numero: '05',
        titulo: 'Rigor Técnico y Manuales de Procedimiento',
        icono: ClipboardCheck,
    },
    {
        id: 'deber-informacion',
        numero: '06',
        titulo: 'Deber de Información y Opinión Profesional Objetiva',
        icono: FileSearch,
    },
    {
        id: 'integridad-independencia',
        numero: '07',
        titulo: 'Integridad, Independencia y Conflictos de Interés',
        icono: Scale,
    },
    {
        id: 'cumplimiento-honorarios',
        numero: '08',
        titulo: 'Cumplimiento Normativo y Honorarios Transparentes',
        icono: BookOpenCheck,
    },
    {
        id: 'evolucion-trabajo-equipo',
        numero: '09',
        titulo: 'Evolución Continua y Trabajo en Equipo',
        icono: Users,
    },
];

export default function CodigoEtico({ auth }) {
    const [heroLoaded, setHeroLoaded] = useState(false);
    const [activeSection, setActiveSection] = useState(SECCIONES[0].id);

    useEffect(() => {
        const frame = requestAnimationFrame(() => setHeroLoaded(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 180;
            let current = SECCIONES[0].id;

            for (const sec of SECCIONES) {
                const el = document.getElementById(sec.id);
                if (el && el.offsetTop <= scrollPosition) {
                    current = sec.id;
                }
            }

            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <PublicLayout auth={auth}>
            <Head title="Código Ético" />

            {/* Encabezado Corporativo Compacto */}
            <section className="bg-sej-primary text-white pt-10 pb-14 relative overflow-hidden border-b border-amber-500/20">
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none" />
                <div
                    className="absolute -top-20 right-1/4 w-[480px] h-[240px] rounded-full pointer-events-none opacity-20 blur-3xl"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(201, 161, 68, 0.5) 0%, rgba(10, 35, 66, 0) 70%)',
                    }}
                />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Breadcrumb */}
                    <nav
                        aria-label="Ruta de navegación"
                        className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-300/80 mb-5 transition-all duration-700 ease-out delay-75 ${
                            heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                        }`}
                    >
                        <Link href="/" className="hover:text-white transition-colors">
                            Inicio
                        </Link>
                        <ChevronRight className="w-3.5 h-3.5 text-sej-accent" />
                        <span className="text-sej-accent">Código Ético</span>
                    </nav>

                    <div
                        className={`flex flex-col md:flex-row md:items-center gap-5 transition-all duration-700 ease-out delay-100 ${
                            heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                    >
                        <div className="w-14 h-14 rounded-xl bg-sej-accent/15 border border-sej-accent/40 text-sej-accent flex items-center justify-center shrink-0 shadow-md">
                            <Award className="w-7 h-7" strokeWidth={1.8} />
                        </div>

                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30 text-[11px]">
                                    Deontología y Compromiso Institucional — República Argentina
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-gray-300 font-medium">
                                    <FileCheck2 className="w-3.5 h-3.5 text-sej-accent" />
                                    Última actualización: 13 de diciembre de 2026
                                </span>
                            </div>

                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                                Código Ético y Compromiso Profesional
                            </h1>

                            <p className="text-sm sm:text-base text-gray-300 max-w-3xl leading-relaxed">
                                Principios deontológicos, estándares de conducta y garantías de integridad que guían el ejercicio profesional de SEJ Consultora en todas sus áreas técnicas y sedes provinciales.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contenido Principal con Índice Lateral Sticky */}
            <section className="py-12 lg:py-16 bg-sej-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Índice Lateral Sticky (Desktop) */}
                        <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                                <div className="pb-3 mb-3 border-b border-gray-100 flex items-center justify-between">
                                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-sej-primary">
                                        Índice del Documento
                                    </h2>
                                    <span className="text-[11px] font-semibold text-sej-accent">
                                        9 secciones
                                    </span>
                                </div>

                                <nav aria-label="Secciones del Código Ético" className="space-y-1">
                                    {SECCIONES.map((sec) => {
                                        const isActive = activeSection === sec.id;
                                        return (
                                            <button
                                                key={sec.id}
                                                type="button"
                                                onClick={() => scrollToSection(sec.id)}
                                                className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg text-xs sm:text-[13px] transition-all duration-200 cursor-pointer ${
                                                    isActive
                                                        ? 'bg-sej-primary text-white font-semibold shadow-sm'
                                                        : 'text-gray-600 hover:bg-gray-50 hover:text-sej-primary font-medium'
                                                }`}
                                            >
                                                <span
                                                    className={`text-[11px] font-bold mt-0.5 shrink-0 ${
                                                        isActive ? 'text-sej-accent' : 'text-gray-400'
                                                    }`}
                                                >
                                                    {sec.numero}
                                                </span>
                                                <span className="leading-snug">{sec.titulo}</span>
                                            </button>
                                        );
                                    })}
                                </nav>
                            </div>

                            {/* Tarjeta Institucional de Canales Oficiales */}
                            <div className="bg-sej-primary text-white rounded-xl shadow-sm border border-amber-500/20 p-5 space-y-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-sej-accent/20 border border-sej-accent/35 text-sej-accent flex items-center justify-center shrink-0">
                                        <Award className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold uppercase tracking-wider text-sej-accent">
                                            Canales Oficiales
                                        </p>
                                        <p className="text-sm font-bold text-white leading-tight">
                                            SEJ Consultora
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-2.5 text-xs text-gray-300 border-t border-white/10 pt-3.5">
                                    <div className="flex items-start gap-2.5">
                                        <MapPin className="w-4 h-4 text-sej-accent shrink-0 mt-0.5" />
                                        <span>Padre Patiño 1179, Formosa, República Argentina</span>
                                    </div>
                                    <div className="flex items-start gap-2.5">
                                        <Mail className="w-4 h-4 text-sej-accent shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                                Consultas institucionales
                                            </span>
                                            <a
                                                href="mailto:consultorasej@gmail.com"
                                                className="text-white font-semibold hover:text-sej-accent transition-colors"
                                            >
                                                consultorasej@gmail.com
                                            </a>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2.5">
                                        <ShieldCheck className="w-4 h-4 text-sej-accent shrink-0 mt-0.5" />
                                        <div className="space-y-1">
                                            <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                                Marco Legal Complementario
                                            </span>
                                            <div className="flex flex-col gap-1">
                                                <Link
                                                    href={route('politica.privacidad')}
                                                    className="text-white font-semibold hover:text-sej-accent transition-colors underline decoration-sej-accent/60 underline-offset-2"
                                                >
                                                    Política de Privacidad
                                                </Link>
                                                <Link
                                                    href={route('terminos.legales')}
                                                    className="text-white font-semibold hover:text-sej-accent transition-colors underline decoration-sej-accent/60 underline-offset-2"
                                                >
                                                    Términos Legales
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Tarjeta Blanca Principal con Secciones Numeradas */}
                        <div className="lg:col-span-8 space-y-6">
                            <ScrollReveal>
                                <article className="bg-white rounded-xl shadow-sm border border-gray-200 divide-y divide-gray-100">
                                    {/* Introducción breve */}
                                    <div className="p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-white to-slate-50/70 rounded-t-xl">
                                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                            En{' '}
                                            <strong className="text-sej-primary font-semibold">SEJ Consultora</strong> entendemos que la confianza de cada cliente se construye sobre pilares éticos innegociables. El presente Código Ético y Compromiso Profesional expresa los valores, deberes deontológicos y estándares operativos que asumen todos los integrantes de nuestra firma en el ejercicio de las ciencias económicas, la consultoría estratégica y el asesoramiento jurídico.
                                        </p>
                                    </div>

                                    {/* Sección 1: Propósito y Alcance */}
                                    <section
                                        id="proposito-alcance"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Compass className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 01
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Propósito y Alcance
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Este Código Ético tiene por finalidad establecer los principios rectores, valores institucionales y estándares de conducta profesional que rigen el desempeño diario de todos los especialistas, directores, asociados y colaboradores que integran{' '}
                                            <strong className="text-sej-primary font-semibold">SEJ Consultora</strong>.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Sus disposiciones resultan de aplicación obligatoria en la totalidad de nuestras áreas técnicas y en cada una de las sedes operativas provinciales donde desarrolla actividades la firma, desde la sede central en Formosa hasta nuestras jurisdicciones asociadas en todo el país.
                                        </p>
                                    </section>

                                    {/* Sección 2: Transparencia y Trato Cercano */}
                                    <section
                                        id="transparencia-trato-cercano"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Handshake className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 02
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Transparencia y Trato Cercano
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Asumimos el compromiso de brindar un asesoramiento claro, honesto y plenamente comprensible, evitando tecnicismos innecesarios que dificulten la toma de decisiones del contribuyente o empresario. Cada diagnóstico, informe y recomendación se comunica con precisión y apertura.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Creemos en una relación profesional basada en la cercanía y el acompañamiento real desde el primer día de la actividad comercial, profesional o personal de cada cliente, facilitando el entendimiento de su situación económica, impositiva y legal en cada etapa de crecimiento.
                                        </p>
                                    </section>

                                    {/* Sección 3: Resguardo Patrimonial y Planificación Preventiva + Recuadro Destacado */}
                                    <section
                                        id="resguardo-patrimonial"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-5"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <ShieldCheck className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 03
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Resguardo Patrimonial y Planificación Preventiva
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Nuestro enfoque profesional trasciende el mero cumplimiento formal de vencimientos tributarios. Trabajamos para demostrar de manera concreta cómo cada decisión y obligación contable, fiscal y jurídica incide directamente sobre la solvencia y estabilidad del patrimonio del contribuyente.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Priorizamos la{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                planificación estratégica lícita y la prevención temprana de contingencias
                                            </strong>
                                            , anticipando riesgos regulatorios, impositivos o contractuales antes de que comprometan los resultados o el capital construido por nuestros clientes.
                                        </p>

                                        {/* Recuadro Destacado: Compromiso Central de SEJ Consultora */}
                                        <div className="rounded-xl border border-gray-200 border-l-4 border-l-sej-accent bg-amber-50/40 p-5 sm:p-6 space-y-2.5">
                                            <div className="flex items-center gap-2 text-sej-primary">
                                                <Sparkles className="w-4 h-4 text-sej-accent shrink-0" />
                                                <span className="text-xs font-extrabold uppercase tracking-wider">
                                                    Compromiso Central de SEJ Consultora
                                                </span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                                                En SEJ Consultora reafirmamos que la transparencia, el trato cercano y la planificación fiscal preventiva constituyen el eje rector de nuestra labor profesional para resguardar con solidez el patrimonio presente y futuro de cada cliente.
                                            </p>
                                        </div>
                                    </section>

                                    {/* Sección 4: Secreto Profesional y Confidencialidad Absoluta */}
                                    <section
                                        id="secreto-profesional"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Lock className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 04
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Secreto Profesional y Confidencialidad Absoluta
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Todos los profesionales y colaboradores de la firma están alcanzados por la obligación irrestricta de preservar bajo{' '}
                                            <strong className="text-sej-primary font-semibold">secreto profesional</strong> toda la información patrimonial, financiera, tributaria, societaria y personal confiada tanto por clientes activos como por solicitantes en instancia de pre-admisión.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Este deber ético se respalda operativamente mediante estrictos controles internos de acceso restringido por rol, perfil y área técnica asignada, garantizando que los antecedentes de cada caso solo sean consultados por el equipo habilitado para su atención y perdurando incluso tras la conclusión de la relación profesional.
                                        </p>
                                    </section>

                                    {/* Sección 5: Rigor Técnico y Manuales de Procedimiento Estandarizados */}
                                    <section
                                        id="rigor-tecnico-manuales"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <ClipboardCheck className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 05
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Rigor Técnico y Manuales de Procedimiento Estandarizados
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Cada gestión, auditoría, liquidación, dictamen o informe elaborado por SEJ Consultora se ejecuta conforme a{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                Manuales de Procedimientos unificados
                                            </strong>{' '}
                                            en todas nuestras sedes provinciales, definiendo con claridad responsables, documentación respaldatoria, instancias de revisión y entregables.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Esta estandarización garantiza a cada cliente el mismo nivel de calidad técnica, trazabilidad y control interno sin importar la provincia o jurisdicción en la que opere.
                                        </p>
                                    </section>

                                    {/* Sección 6: Deber de Información y Opinión Profesional Objetiva */}
                                    <section
                                        id="deber-informacion"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <FileSearch className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 06
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Deber de Información y Opinión Profesional Objetiva
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Nos comprometemos a emitir siempre una opinión técnica fundada, oportuna, objetiva y veraz, sustentada en evidencia verificable y normativa vigente.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            En cumplimiento de nuestro deber preventivo, advertimos de forma expresa e inmediata al cliente sobre cualquier inconsistencia contable, exposición fiscal, contingencia laboral o riesgo jurídico que pueda comprometer su capital, su cumplimiento regulatorio o la continuidad operativa de su organización.
                                        </p>
                                    </section>

                                    {/* Sección 7: Integridad, Independencia y Conflictos de Interés */}
                                    <section
                                        id="integridad-independencia"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Scale className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 07
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Integridad, Independencia y Conflictos de Interés
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Los integrantes de SEJ Consultora actúan con rectitud, independencia de criterio e imparcialidad profesional, rechazando de plano cualquier práctica ilícita, maniobra opaca, evasión o conducta contraria a la ley y a las buenas costumbres profesionales.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Ante la existencia o posibilidad de cualquier conflicto de interés —real o aparente— respecto de un cliente, contraparte o actuación profesional, el especialista involucrado tiene el deber de declararlo de inmediato ante la dirección de la firma y abstenerse de intervenir cuando su objetividad pueda verse comprometida.
                                        </p>
                                    </section>

                                    {/* Sección 8: Cumplimiento Normativo y Honorarios Transparentes */}
                                    <section
                                        id="cumplimiento-honorarios"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <BookOpenCheck className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 08
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Cumplimiento Normativo y Honorarios Transparentes
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Nuestra actuación se sujeta estrictamente a las leyes de la República Argentina, a los códigos de ética y resoluciones técnicas dictadas por el{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                Consejo Profesional de Ciencias Económicas (CPCE)
                                            </strong>{' '}
                                            y a las normas deontológicas de los colegios de abogados y demás entidades profesionales competentes en cada jurisdicción.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Los honorarios profesionales se establecen con total claridad desde la propuesta inicial, determinando alcances, entregables y condiciones en concordancia con la complejidad técnica del encargo y las escalas referenciales vigentes de cada consejo profesional.
                                        </p>
                                    </section>

                                    {/* Sección 9: Evolución Continua y Trabajo en Equipo */}
                                    <section
                                        id="evolucion-trabajo-equipo"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Users className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 09
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Evolución Continua y Trabajo en Equipo
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Frente a la constante evolución tributaria, regulatoria y tecnológica, promovemos la capacitación y actualización profesional permanente de todo nuestro cuerpo consultivo para ofrecer respuestas sólidas y vigentes.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Fomentamos la colaboración interdisciplinaria entre contadores, abogados, auditores y gestores especializados, cultivando un ambiente de respeto mutuo, lealtad profesional y vocación de servicio tanto dentro de la firma como en el trato con colegas, organismos públicos y terceros.
                                        </p>
                                    </section>
                                </article>
                            </ScrollReveal>

                            {/* Pie de Navegación */}
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6 flex flex-col lg:flex-row items-center justify-between gap-4">
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-2 text-sm font-semibold text-sej-primary hover:text-sej-accent transition-colors shrink-0"
                                >
                                    <ArrowLeft className="w-4 h-4" />
                                    <span>Volver al Inicio</span>
                                </Link>

                                <div className="flex flex-wrap items-center justify-center gap-2.5">
                                    <Link
                                        href={route('politica.privacidad')}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-sej-primary text-xs sm:text-sm font-semibold hover:border-sej-accent hover:text-sej-accent transition-all"
                                    >
                                        <ShieldCheck className="w-4 h-4 text-sej-accent" />
                                        <span>Política de Privacidad</span>
                                    </Link>
                                    <Link
                                        href={route('terminos.legales')}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-sej-primary text-xs sm:text-sm font-semibold hover:border-sej-accent hover:text-sej-accent transition-all"
                                    >
                                        <Scale className="w-4 h-4 text-sej-accent" />
                                        <span>Términos Legales</span>
                                    </Link>
                                    <Link
                                        href="/contacto"
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sej-primary text-white text-xs sm:text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm"
                                    >
                                        <span>Ir a Contacto</span>
                                        <ArrowRight className="w-4 h-4 text-sej-accent" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
