import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import {
    ShieldCheck,
    Building2,
    Database,
    Target,
    Lock,
    Archive,
    Share2,
    Scale,
    RefreshCw,
    Mail,
    MapPin,
    ArrowLeft,
    ArrowRight,
    FileCheck2,
    AlertCircle,
    ChevronRight,
    Award,
} from 'lucide-react';

const SECCIONES = [
    {
        id: 'responsable-tratamiento',
        numero: '01',
        titulo: 'Responsable del Tratamiento',
        icono: Building2,
    },
    {
        id: 'datos-recopilados',
        numero: '02',
        titulo: 'Datos Personales que Recopilamos',
        icono: Database,
    },
    {
        id: 'finalidad-tratamiento',
        numero: '03',
        titulo: 'Finalidad del Tratamiento',
        icono: Target,
    },
    {
        id: 'seguridad-confidencialidad',
        numero: '04',
        titulo: 'Seguridad, Confidencialidad y Acceso Restringido',
        icono: Lock,
    },
    {
        id: 'conservacion-datos',
        numero: '05',
        titulo: 'Conservación de los Datos e Historial',
        icono: Archive,
    },
    {
        id: 'cesion-terceros',
        numero: '06',
        titulo: 'Cesión de Datos a Terceros',
        icono: Share2,
    },
    {
        id: 'derechos-titular',
        numero: '07',
        titulo: 'Derechos del Titular (Ley 25.326)',
        icono: Scale,
    },
    {
        id: 'modificaciones-vigencia',
        numero: '08',
        titulo: 'Modificaciones y Vigencia',
        icono: RefreshCw,
    },
];

export default function PoliticaPrivacidad({ auth }) {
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
            <Head title="Política de Privacidad" />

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
                        className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-300/80 mb-5 transition-all duration-700 ease-out delay-75 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                            }`}
                    >
                        <Link href="/" className="hover:text-white transition-colors">
                            Inicio
                        </Link>
                        <ChevronRight className="w-3.5 h-3.5 text-sej-accent" />
                        <span className="text-sej-accent">Política de Privacidad</span>
                    </nav>

                    <div
                        className={`flex flex-col md:flex-row md:items-center gap-5 transition-all duration-700 ease-out delay-100 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                            }`}
                    >
                        <div className="w-14 h-14 rounded-xl bg-sej-accent/15 border border-sej-accent/40 text-sej-accent flex items-center justify-center shrink-0 shadow-md">
                            <ShieldCheck className="w-7 h-7" strokeWidth={1.8} />
                        </div>

                        <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2.5">
                                <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30 text-[11px]">
                                    Cumplimiento Ley N° 25.326 — República Argentina
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-xs text-gray-300 font-medium">
                                    <FileCheck2 className="w-3.5 h-3.5 text-sej-accent" />
                                    Última actualización: 13 de diciembre de 2026
                                </span>
                            </div>

                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                                Política de Privacidad y Protección de Datos Personales
                            </h1>

                            <p className="text-sm sm:text-base text-gray-300 max-w-3xl leading-relaxed">
                                Compromiso institucional de SEJ Consultora con la transparencia, la confidencialidad profesional y el resguardo integral de la información suministrada por visitantes y clientes.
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
                                        8 secciones
                                    </span>
                                </div>

                                <nav aria-label="Secciones de la Política de Privacidad" className="space-y-1">
                                    {SECCIONES.map((sec) => {
                                        const isActive = activeSection === sec.id;
                                        return (
                                            <button
                                                key={sec.id}
                                                type="button"
                                                onClick={() => scrollToSection(sec.id)}
                                                className={`w-full text-left flex items-start gap-2.5 px-3 py-2 rounded-lg text-xs sm:text-[13px] transition-all duration-200 cursor-pointer ${isActive
                                                        ? 'bg-sej-primary text-white font-semibold shadow-sm'
                                                        : 'text-gray-600 hover:bg-gray-50 hover:text-sej-primary font-medium'
                                                    }`}
                                            >
                                                <span
                                                    className={`text-[11px] font-bold mt-0.5 shrink-0 ${isActive ? 'text-sej-accent' : 'text-gray-400'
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

                            {/* Tarjeta Institucional de Canales de Privacidad */}
                            <div className="bg-sej-primary text-white rounded-xl shadow-sm border border-amber-500/20 p-5 space-y-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-sej-accent/20 border border-sej-accent/35 text-sej-accent flex items-center justify-center shrink-0">
                                        <ShieldCheck className="w-4 h-4" />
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
                                        <Scale className="w-4 h-4 text-sej-accent shrink-0 mt-0.5" />
                                        <div>
                                            <span className="block text-[10px] uppercase tracking-wider text-gray-400">
                                                Ejercicio de derechos (Ley 25.326)
                                            </span>
                                            <a
                                                href="mailto:direccion@sejconsultora.com"
                                                className="text-white font-semibold hover:text-sej-accent transition-colors"
                                            >
                                                direccion@sejconsultora.com
                                            </a>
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
                                            La presente Política de Privacidad y Protección de Datos Personales describe de manera clara y transparente cómo{' '}
                                            <strong className="text-sej-primary font-semibold">SEJ Consultora</strong> recopila, utiliza, resguarda y protege la información personal que usted nos proporciona al navegar por nuestro sitio web institucional o al enviarnos una consulta profesional, en estricto cumplimiento de la{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                Ley Nacional N° 25.326 de Protección de Datos Personales
                                            </strong>
                                            , su Decreto Reglamentario N° 1558/2001 y las disposiciones vigentes de la Agencia de Acceso a la Información Pública (AAIP).
                                        </p>
                                    </div>

                                    {/* Sección 1: Responsable del Tratamiento */}
                                    <section
                                        id="responsable-tratamiento"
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
                                                    Responsable del Tratamiento
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            El responsable del tratamiento de los datos personales recabados a través de esta plataforma es{' '}
                                            <strong className="text-sej-primary font-semibold">SEJ Consultora</strong> (Titular:{' '}
                                            <strong className="text-sej-primary font-semibold">Cr. Sergio Brites</strong>), con sede central ubicada en{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                Padre Patiño 1179, Formosa, República Argentina
                                            </strong>
                                            , y presencia operativa en distintas jurisdicciones provinciales del país.
                                        </p>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                                            <div className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 text-xs sm:text-sm">
                                                <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
                                                    Domicilio Sede Central
                                                </span>
                                                <span className="font-semibold text-sej-primary">
                                                    Padre Patiño 1179, Formosa, República Argentina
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

                                    {/* Sección 2: Datos Personales que Recopilamos */}
                                    <section
                                        id="datos-recopilados"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Database className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 02
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Datos Personales que Recopilamos
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Recopilamos únicamente los datos personales que usted nos suministra de manera libre y voluntaria al completar el formulario de pre-admisión o al solicitar contacto directo con alguno de nuestros especialistas a través del directorio profesional:
                                        </p>

                                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-gray-700">
                                            {[
                                                'Nombre y apellido',
                                                'Clave Única de Identificación Tributaria o Laboral (CUIT/CUIL)',
                                                'Teléfono de contacto',
                                                'Correo electrónico',
                                                'Área técnica o profesional en particular',
                                                'Motivo de la consulta o descripción del requerimiento',
                                            ].map((dato) => (
                                                <li
                                                    key={dato}
                                                    className="flex items-start gap-2.5 rounded-lg border border-gray-100 bg-gray-50/80 px-3.5 py-2.5"
                                                >
                                                    <span className="w-1.5 h-1.5 rounded-full bg-sej-accent mt-2 shrink-0" />
                                                    <span>{dato}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="rounded-xl border border-gray-200 bg-slate-50/80 p-4 text-xs sm:text-sm text-gray-600 leading-relaxed space-y-2">
                                            <p>
                                                <strong className="text-sej-primary font-semibold">
                                                    Cookies técnicas y servicios de mapas:
                                                </strong>{' '}
                                                Este sitio utiliza exclusivamente cookies técnicas esenciales de sesión y seguridad (incluyendo tokens de protección contra falsificación de solicitudes CSRF) indispensables para el correcto funcionamiento de la plataforma. No empleamos cookies publicitarias, perfiles comerciales ni rastreadores de terceros con fines de marketing.
                                            </p>
                                            <p>
                                                Asimismo, la visualización geográfica de nuestras sedes operativas emplea mapas interactivos provistos mediante{' '}
                                                <strong className="text-sej-primary font-semibold">
                                                    OpenStreetMap y Leaflet
                                                </strong>
                                                , cargados únicamente con finalidad informativa de ubicación y sin propósitos publicitarios.
                                            </p>
                                        </div>
                                    </section>

                                    {/* Sección 3: Finalidad del Tratamiento */}
                                    <section
                                        id="finalidad-tratamiento"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Target className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 03
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Finalidad del Tratamiento
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Los datos personales recopilados serán utilizados exclusivamente para las siguientes finalidades legítimas, vinculadas a la prestación y gestión de nuestros servicios profesionales:
                                        </p>

                                        <ul className="space-y-2.5 text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            {[
                                                'Evaluar preliminarmente su consulta de forma previa a la primera entrevista o instancia de diagnóstico inicial.',
                                                'Derivar su solicitud al profesional especialista, área técnica o sede provincial correspondiente según la materia y jurisdicción del caso.',
                                                'Enviar notificaciones de confirmación, avisos de estado y comunicaciones de respuesta por correo electrónico vinculadas a su requerimiento.',
                                                'Validar el formato del número de CUIT/CUIL ingresado como medida preventiva frente a envíos masivos automatizados, suplantaciones o registros falsos.',
                                                'En caso de avanzar con la contratación formal de nuestros servicios, incorporar dichos datos directamente a su legajo de cliente sin necesidad de volver a solicitarlos.',
                                            ].map((finalidad, idx) => (
                                                <li key={idx} className="flex items-start gap-3">
                                                    <span className="w-5 h-5 rounded-full bg-sej-accent/15 text-sej-primary font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                                                        {idx + 1}
                                                    </span>
                                                    <span>{finalidad}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>

                                    {/* Sección 4: Seguridad, Confidencialidad y Acceso Restringido */}
                                    <section
                                        id="seguridad-confidencialidad"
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
                                                    Seguridad, Confidencialidad y Acceso Restringido
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            SEJ Consultora adopta medidas técnicas y organizativas razonables para preservar la integridad, disponibilidad y confidencialidad de los datos personales, evitando su adulteración, pérdida, consulta o tratamiento no autorizado.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            La plataforma pública{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                no posee registro público ni creación abierta de cuentas de clientes
                                            </strong>
                                            . Toda la información recibida se almacena en servidores seguros con acceso restringido exclusivamente al personal autorizado de SEJ Consultora, bajo un sistema interno de perfiles y permisos granulares por área técnica y asignación profesional. Asimismo, la totalidad de los datos y antecedentes suministrados quedan amparados por el deber de{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                secreto profesional
                                            </strong>{' '}
                                            propio del ejercicio de la actividad contable, impositiva y jurídica.
                                        </p>
                                    </section>

                                    {/* Sección 5: Conservación de los Datos e Historial */}
                                    <section
                                        id="conservacion-datos"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Archive className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 05
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Conservación de los Datos e Historial
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Los datos personales vinculados a consultas de pre-admisión, gestiones realizadas y legajos de clientes serán conservados durante el tiempo necesario para cumplir con la finalidad para la cual fueron recabados.
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            Incluso tras la finalización del asesoramiento o la baja del servicio, SEJ Consultora podrá conservar el historial documental y los registros correspondientes durante los plazos legales de prescripción y resguardo exigidos para dar cumplimiento a obligaciones legales, fiscales, tributarias, profesionales y de auditoría aplicables en la República Argentina.
                                        </p>
                                    </section>

                                    {/* Sección 6: Cesión de Datos a Terceros */}
                                    <section
                                        id="cesion-terceros"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <Share2 className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 06
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Cesión de Datos a Terceros
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            SEJ Consultora garantiza expresamente que sus datos personales{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                no son vendidos, alquilados, comercializados ni cedidos a terceros con fines comerciales o publicitarios
                                            </strong>
                                            .
                                        </p>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            La información únicamente podrá ser compartida de forma interna entre profesionales habilitados de las distintas sedes provinciales de SEJ Consultora cuando la atención técnica o jurisdiccional de su caso así lo requiera, o bien comunicada ante requerimiento fundado de autoridad administrativa, organismo de contralor o orden judicial competente conforme la normativa vigente.
                                        </p>
                                    </section>

                                    {/* Sección 7: Derechos del Titular (Ley 25.326) + Cláusula AAIP */}
                                    <section
                                        id="derechos-titular"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-5"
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
                                                    Derechos del Titular (Ley N° 25.326)
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            En su carácter de titular de los datos personales, usted tiene derecho a solicitar el{' '}
                                            <strong className="text-sej-primary font-semibold">
                                                acceso, rectificación, actualización o supresión
                                            </strong>{' '}
                                            de la información que obre en nuestras bases de datos. Para ejercer cualquiera de estos derechos de forma sencilla y gratuita, deberá remitir una solicitud acreditando su identidad al correo electrónico{' '}
                                            <a
                                                href="mailto:direccion@sejconsultora.com"
                                                className="text-sej-primary font-semibold underline decoration-sej-accent decoration-2 underline-offset-2 hover:text-sej-accent transition-colors"
                                            >
                                                direccion@sejconsultora.com
                                            </a>
                                            , indicando el detalle de su pedido. Su solicitud será atendida dentro de los plazos legales previstos por la Ley N° 25.326.
                                        </p>

                                        {/* Cláusula Legal Obligatoria AAIP (Disposición 14/2018) */}
                                        <div className="rounded-xl border border-gray-200 border-l-4 border-l-sej-accent bg-amber-50/40 p-5 sm:p-6 space-y-2.5">
                                            <div className="flex items-center gap-2 text-sej-primary">
                                                <AlertCircle className="w-4 h-4 text-sej-accent shrink-0" />
                                                <span className="text-xs font-extrabold uppercase tracking-wider">
                                                    Aviso Legal Obligatorio — Disposición 14/2018 (AAIP)
                                                </span>
                                            </div>
                                            <blockquote className="text-xs sm:text-sm text-gray-700 leading-relaxed font-medium">
                                                &ldquo;El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley Nº 25.326. La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley Nº 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.&rdquo;
                                            </blockquote>
                                        </div>
                                    </section>

                                    {/* Sección 8: Modificaciones y Vigencia */}
                                    <section
                                        id="modificaciones-vigencia"
                                        className="p-6 sm:p-8 lg:p-10 scroll-mt-28 space-y-4"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-lg bg-sej-primary/5 border border-sej-primary/15 text-sej-primary flex items-center justify-center shrink-0">
                                                <RefreshCw className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <span className="text-[11px] font-bold uppercase tracking-wider text-sej-accent block">
                                                    Sección 08
                                                </span>
                                                <h2 className="text-lg sm:text-xl font-bold text-sej-primary">
                                                    Modificaciones y Vigencia
                                                </h2>
                                            </div>
                                        </div>

                                        <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed">
                                            SEJ Consultora se reserva la facultad de revisar, actualizar o modificar la presente Política de Privacidad en cualquier momento a fin de reflejar cambios normativos, criterios regulatorios o mejoras operativas en la plataforma. Toda actualización entrará en vigencia a partir de su publicación en este mismo enlace, indicando siempre la fecha de su última revisión en el encabezado.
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
                                        href={route('terminos.legales')}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-sej-primary text-xs sm:text-sm font-semibold hover:border-sej-accent hover:text-sej-accent transition-all"
                                    >
                                        <Scale className="w-4 h-4 text-sej-accent" />
                                        <span>Términos Legales</span>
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
