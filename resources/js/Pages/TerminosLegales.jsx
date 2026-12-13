import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import {
    Scale,
    Building2,
    FileText,
    Briefcase,
    UserCheck,
    Lock,
    Copyright,
    Globe,
    ShieldAlert,
    Gavel,
    Mail,
    MapPin,
    ArrowLeft,
    ArrowRight,
    FileCheck2,
    AlertCircle,
    ChevronRight,
    ShieldCheck,
    Award,
} from 'lucide-react';

const SECCIONES = [
    {
        id: 'titularidad-aceptacion',
        numero: '01',
        titulo: 'Titularidad y Aceptación',
        icono: Building2,
    },
    {
        id: 'objeto-sitio',
        numero: '02',
        titulo: 'Objeto del Sitio y Carácter Meramente Informativo',
        icono: FileText,
    },
    {
        id: 'alcance-formulario',
        numero: '03',
        titulo: 'Alcance del Formulario de Pre-admisión y Contratación',
        icono: Briefcase,
    },
    {
        id: 'obligaciones-usuario',
        numero: '04',
        titulo: 'Obligaciones del Usuario y Uso Debido',
        icono: UserCheck,
    },
    {
        id: 'acceso-restringido',
        numero: '05',
        titulo: 'Acceso Restringido al Sistema de Gestión Interna',
        icono: Lock,
    },
    {
        id: 'propiedad-intelectual',
        numero: '06',
        titulo: 'Propiedad Intelectual',
        icono: Copyright,
    },
    {
        id: 'servicios-terceros',
        numero: '07',
        titulo: 'Servicios de Terceros y Disponibilidad Técnica',
        icono: Globe,
    },
    {
        id: 'limitacion-responsabilidad',
        numero: '08',
        titulo: 'Limitación de Responsabilidad',
        icono: ShieldAlert,
    },
    {
        id: 'modificaciones-jurisdiccion',
        numero: '09',
        titulo: 'Modificaciones, Legislación Aplicable y Jurisdicción',
        icono: Gavel,
    },
];

export default function TerminosLegales({ auth }) {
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
            <Head title="Términos Legales" />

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
                        <span className="text-sej-accent">Términos Legales</span>
                    </nav>

                    <div
                        className={`flex flex-col md:flex-row md:items-center gap-5 transition-all duration-700 ease-out delay-100 ${
                            heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                    >
                        <div className="w-14 h-14 rounded-xl bg-sej-accent/15 border border-sej-accent/40 text-sej-accent flex items-center justify-center shrink-0 shadow-md">
                            <Scale className="w-7 h-7" strokeWidth={1.8} />
                        </div>

                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30 text-[11px]">
                                    Marco Normativo Institucional — República Argentina
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-gray-300 font-medium">
                                    <FileCheck2 className="w-3.5 h-3.5 text-sej-accent" />
                                    Última actualización: 13 de diciembre de 2026
                                </span>
                            </div>

                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                                Términos Legales y Condiciones de Uso
                            </h1>

                            <p className="text-sm sm:text-base text-gray-300 max-w-3xl leading-relaxed">
                                Condiciones generales que regulan el acceso, la navegación y la utilización de la plataforma institucional pública y los formularios de pre-admisión de SEJ Consultora.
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

                                <nav aria-label="Secciones de los Términos Legales" className="space-y-1">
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
                                        <Scale className="w-4 h-4" />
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
                                        <div>
                                            <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                                Privacidad y Datos Personales
                                            </span>
                                            <Link
                                                href={route('politica.privacidad')}
                                                className="text-white font-semibold hover:text-sej-accent transition-colors underline decoration-sej-accent/60 underline-offset-2"
                                            >
                                                Ver Política de Privacidad
                                            </Link>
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
                                            Los presentes Términos Legales y Condiciones de Uso establecen las reglas aplicables al acceso, navegación y utilización del sitio web público de{' '}
                                            <strong className="text-sej-primary font-semibold">SEJ Consultora</strong>. Le recomendamos leer detenidamente este documento antes de utilizar la plataforma o remitir cualquier consulta profesional. El tratamiento de los datos personales suministrados se rige de forma complementaria por nuestra{' '}
                                            <Link
                                                href={route('politica.privacidad')}
                                                className="text-sej-primary font-semibold underline decoration-sej-accent decoration-2 underline-offset-2 hover:text-sej-accent transition-colors"
                                            >
                                                Política de Privacidad
                                            </Link>
                                            .
                                        </p>
                                    </div>

                                    {/* Sección 1: Titularidad y Aceptación */}
                                    <section
                                        id="titularidad-aceptacion"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Building2 className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 01
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Titularidad y Aceptación
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            El presente sitio web es titularidad de{' '}
                                            <strong className="text-sej-primary font-semibold">SEJ Consultora</strong> (Titular:{' '}
                                            <strong className="text-sej-primary font-semibold">Cr. Sergio Brites</strong>), firma especializada en Seguridad Económica y Jurídica con sede central en{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                Padre Patiño 1179, Formosa, República Argentina
                                            </strong>
                                            , y presencia operativa en distintas jurisdicciones provinciales del territorio nacional.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            El acceso, navegación o utilización de cualquier sección o formulario de esta plataforma implica el conocimiento y la aceptación plena, expresa y sin reservas de estos Términos Legales en su versión vigente al momento de la visita. En caso de no encontrarse de acuerdo con sus disposiciones, el visitante deberá abstenerse de utilizar el sitio.
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                            <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 text-xs sm:text-sm">
                                                <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                                    Titular y Sede Central
                                                </span>
                                                <span className="font-semibold text-sej-primary">
                                                    SEJ Consultora (Cr. Sergio Brites) — Padre Patiño 1179, Formosa
                                                </span>
                                            </div>
                                            <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 text-xs sm:text-sm">
                                                <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                                    Correo Oficial de Contacto
                                                </span>
                                                <a
                                                    href="mailto:consultorasej@gmail.com"
                                                    className="font-semibold text-sej-primary hover:text-sej-accent transition-colors"
                                                >
                                                    consultorasej@gmail.com
                                                </a>
                                            </div>
                                        </div>
                                    </section>

                                    {/* Sección 2: Objeto del Sitio y Carácter Meramente Informativo */}
                                    <section
                                        id="objeto-sitio"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 02
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Objeto del Sitio y Carácter Meramente Informativo
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            La plataforma pública de SEJ Consultora tiene fines exclusivamente institucionales e informativos, orientados a dar a conocer la identidad de la firma, sus áreas técnicas de práctica, sedes operativas, guía de atención, metodología de trabajo, catálogo de servicios y directorio de profesionales habilitados.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Ningún texto, guía, descripción de servicios, referencia normativa o material publicado en este sitio constituye dictamen profesional, liquidación fiscal, recomendación tributaria ni asesoramiento contable o jurídico vinculante, ni reemplaza el análisis técnico particular que cada caso exige.
                                        </p>
                                    </section>

                                    {/* Sección 3: Alcance del Formulario de Pre-admisión y Contratación de Servicios */}
                                    <section
                                        id="alcance-formulario"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-5"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Briefcase className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 03
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Alcance del Formulario de Pre-admisión y Contratación de Servicios
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            El envío de una consulta mediante el formulario general de pre-admisión o a través del contacto directo con un especialista tiene como única finalidad permitir la evaluación preliminar de la situación del solicitante de forma previa a una primera entrevista o diagnóstico inicial.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Dicho envío{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                no genera automáticamente una relación profesional ni obliga a SEJ Consultora a aceptar el caso
                                            </strong>
                                            . La prestación efectiva de servicios —incluyendo planes Estándar, Premium, auditorías técnicas o gestiones puntuales— requiere ineludiblemente la evaluación previa del requerimiento, la emisión de una propuesta o presupuesto formal y su aceptación expresa por parte del cliente, rigiéndose los honorarios profesionales por los acuerdos pactados y las escalas referenciales del{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                Consejo Profesional de Ciencias Económicas
                                            </strong>{' '}
                                            correspondiente.
                                        </p>

                                        {/* Recuadro Destacado: Aviso Importante sobre Alcance Profesional */}
                                        <div className="rounded-xl border border-gray-200 border-l-4 border-l-sej-accent bg-amber-50/40 p-5 sm:p-6 space-y-2.5">
                                            <div className="flex items-center gap-2 text-sej-primary">
                                                <AlertCircle className="w-4 h-4 text-sej-accent shrink-0" />
                                                <span className="text-xs font-extrabold uppercase tracking-wider">
                                                    Aviso Importante sobre Alcance Profesional
                                                </span>
                                            </div>
                                            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                                                La información publicada en este sitio web y el envío del formulario de consulta o pre-admisión tienen carácter estrictamente informativo y preliminar: no constituyen asesoramiento contable, impositivo ni jurídico vinculante, no representan un compromiso de actuación profesional ni crean una relación cliente-profesional con SEJ Consultora ni con los especialistas listados en el directorio hasta tanto medie contratación formal expresa.
                                            </p>
                                        </div>
                                    </section>

                                    {/* Sección 4: Obligaciones del Usuario y Uso Debido */}
                                    <section
                                        id="obligaciones-usuario"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <UserCheck className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 04
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Obligaciones del Usuario y Uso Debido
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            El visitante se compromete a hacer un uso lícito, diligente y respetuoso de la plataforma, así como a suministrar datos veraces, exactos, actualizados y propios —en particular su número de{' '}
                                            <strong className="text-sej-primary font-semibold">CUIT/CUIL</strong> y medios de contacto— al completar los formularios habilitados.
                                        </p>

                                        <div className="rounded-xl border border-gray-200 bg-slate-50/80 p-4 text-xs sm:text-sm text-gray-600 leading-relaxed space-y-2">
                                            <p className="font-semibold text-sej-primary">
                                                Queda estrictamente prohibido al usuario:
                                            </p>
                                            <ul className="space-y-1.5 list-disc list-inside">
                                                <li>Remitir información falsa, inexacta o correspondiente a terceros sin autorización.</li>
                                                <li>Incurrir en suplantación de identidad o uso fraudulento de identificaciones fiscales.</li>
                                                <li>Realizar envíos masivos no solicitados (spam), automatizados o mediante scripts.</li>
                                                <li>Ejecutar cualquier acción técnica orientada a interferir, degradar o vulnerar la seguridad, integridad o disponibilidad del sitio web.</li>
                                            </ul>
                                        </div>
                                    </section>

                                    {/* Sección 5: Acceso Restringido al Sistema de Gestión Interna */}
                                    <section
                                        id="acceso-restringido"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Lock className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 05
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Acceso Restringido al Sistema de Gestión Interna
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            La plataforma pública{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                no posee registro público de cuentas para clientes ni terceros
                                            </strong>
                                            . El acceso al panel administrativo y sistema de gestión interna es de uso exclusivo y restringido para el personal y los profesionales autorizados por SEJ Consultora, mediante credenciales nominales asignadas y supervisadas por la administración.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Todo intento de acceso no autorizado, exploración indebida o uso ilegítimo de credenciales podrá dar lugar a las medidas técnicas de bloqueo y a las acciones legales pertinentes conforme la legislación argentina vigente.
                                        </p>
                                    </section>

                                    {/* Sección 6: Propiedad Intelectual */}
                                    <section
                                        id="propiedad-intelectual"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Copyright className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 06
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Propiedad Intelectual
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Todos los contenidos disponibles en este sitio web —incluyendo la denominación y marca{' '}
                                            <strong className="text-sej-primary font-semibold">SEJ Consultora</strong>, logotipos, signos distintivos, textos institucionales, organigrama, guías de atención, estructuras metodológicas, diseño visual, elementos gráficos y código fuente— son de titularidad exclusiva de SEJ Consultora o cuentan con la debida autorización de uso, encontrándose protegidos por las normas nacionales e internacionales sobre propiedad intelectual y marcaria.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Queda prohibida su reproducción total o parcial, copia, adaptación, distribución, comunicación pública o utilización con fines comerciales sin la autorización previa y por escrito de SEJ Consultora.
                                        </p>
                                    </section>

                                    {/* Sección 7: Servicios de Terceros y Disponibilidad Técnica */}
                                    <section
                                        id="servicios-terceros"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Globe className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 07
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Servicios de Terceros y Disponibilidad Técnica
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            El sitio puede integrar servicios o componentes tecnológicos provistos por terceros con fines estrictamente funcionales —tales como mapas interactivos suministrados mediante{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                OpenStreetMap y Leaflet
                                            </strong>{' '}
                                            para facilitar la ubicación geográfica de nuestras sedes provinciales— cuya disponibilidad y condiciones de prestación dependen de sus respectivos proveedores.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            SEJ Consultora realiza esfuerzos razonables para mantener la plataforma operativa y accesible de forma continua; no obstante, no garantiza la inexistencia de interrupciones temporales, tareas de mantenimiento programado, actualizaciones o contingencias técnicas ajenas a su control.
                                        </p>
                                    </section>

                                    {/* Sección 8: Limitación de Responsabilidad */}
                                    <section
                                        id="limitacion-responsabilidad"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <ShieldAlert className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 08
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Limitación de Responsabilidad
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            En la máxima medida permitida por la normativa vigente, SEJ Consultora no asumirá responsabilidad por decisiones comerciales, financieras, fiscales, contables o jurídicas que el visitante adopte basándose únicamente en contenidos generales publicados en este sitio sin haber contratado formalmente el asesoramiento profesional correspondiente.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Asimismo, SEJ Consultora no será responsable por demoras, imposibilidad de contacto o inconvenientes derivados de datos erróneos, desactualizados o incompletos consignados por el solicitante en los formularios de pre-admisión, ni por fallas de conectividad o del equipamiento del usuario.
                                        </p>
                                    </section>

                                    {/* Sección 9: Modificaciones, Legislación Aplicable y Jurisdicción */}
                                    <section
                                        id="modificaciones-jurisdiccion"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Gavel className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 09
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Modificaciones, Legislación Aplicable y Jurisdicción
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            SEJ Consultora se reserva el derecho de revisar, actualizar o modificar los presentes Términos Legales en cualquier momento, publicando la versión vigente y su fecha de última actualización en esta misma página. Las modificaciones regirán desde su publicación.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Estos Términos Legales se interpretan y rigen exclusivamente por las leyes de la{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                República Argentina
                                            </strong>
                                            . Ante cualquier controversia derivada del acceso, uso o interpretación del presente documento, las partes se someten a la jurisdicción de los{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                tribunales ordinarios competentes de la ciudad de Formosa
                                            </strong>
                                            , con renuncia expresa a cualquier otro fuero o jurisdicción que pudiera corresponderles.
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
                                        href={route('codigo.etico')}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-sej-primary text-xs sm:text-sm font-semibold hover:border-sej-accent hover:text-sej-accent transition-all"
                                    >
                                        <Award className="w-4 h-4 text-sej-accent" />
                                        <span>Código Ético</span>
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
