import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Check, Target, FileText, Users, Lightbulb } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import {
    consultoraInfo
} from '@/data/consultoraData';

export default function About({ auth }) {
    const [heroLoaded, setHeroLoaded] = useState(false);

    useEffect(() => {
        const frame = requestAnimationFrame(() => setHeroLoaded(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <PublicLayout auth={auth}>
            <Head title="Quiénes Somos - SEJ Consultora" />

            {/* Hero Section (Fiel a la Página 4 del PDF) */}
            <section className="bg-sej-primary text-white pt-16 pb-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        <div className="lg:col-span-7 space-y-6">
                            <div
                                className={`transition-all duration-700 ease-out delay-75 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                    }`}
                            >
                                <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30">
                                    Sobre Nosotros
                                </span>
                            </div>
                            <h1
                                className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight transition-all duration-700 ease-out delay-100 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                    }`}
                            >
                                Liderando con <span className="text-sej-accent">Integridad</span> y Visión Estratégica.
                            </h1>
                            <p
                                className={`text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed transition-all duration-700 ease-out delay-200 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                    }`}
                            >
                                En SEJ Consultora, transformamos la complejidad económica y jurídica en seguridad operativa para nuestros clientes desde hace más de dos décadas.
                            </p>
                            <div
                                className={`flex flex-wrap items-center gap-4 pt-2 transition-all duration-700 ease-out delay-300 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                    }`}
                            >
                                <Link href="/servicios" className="btn-primary">
                                    Contactar un profesional
                                </Link>
                                <Link href="/servicios" className="btn-outline-white">
                                    Nuestras Especialidades
                                </Link>
                            </div>
                        </div>

                        {/* Imagen Hero con transición suave de aparición y zoom */}
                        <div
                            className={`lg:col-span-5 relative transition-all duration-700 ease-out delay-200 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                        >
                            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 group bg-slate-800/40">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=800&h=600&q=80"
                                    alt="Equipo Directivo SEJ"
                                    className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* RF-4.1: Nuestra Misión, Visión y Reseña Histórica */}
            <section className="py-24 bg-white">
                <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        {/* Imagen Ilustrativa */}
                        <div className="lg:col-span-5">
                            <div className="relative group">
                                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?fit=crop&w=600&h=800&q=80"
                                        alt="Socios Fundadores"
                                        className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                                    />
                                </div>
                                <div className="absolute -bottom-6 -right-6 bg-sej-accent text-white p-6 rounded-2xl shadow-xl max-w-xs hidden sm:block transition-transform duration-300 group-hover:-translate-y-1">
                                    <span className="text-2xl font-extrabold block">+15 Años</span>
                                    <span className="text-xs font-medium">De solidez institucional protegiendo patrimonios.</span>
                                </div>
                            </div>
                        </div>

                        {/* Contenido Misión y Reseña */}
                        <div className="lg:col-span-7 space-y-6">
                            <div>
                                <span className="badge-blue text-xs mb-2">Propósito Institucional</span>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-sej-primary mt-1 mb-4">
                                    Nuestra Misión
                                </h2>
                                <p className="text-lg font-medium text-gray-800 leading-relaxed mb-4">
                                    "{consultoraInfo.mision}"
                                </p>
                            </div>

                            <div className="text-sm text-gray-600 space-y-3 leading-relaxed border-t border-gray-100 pt-4">
                                <p>
                                    <strong className="text-sej-primary font-bold">Reseña Histórica: </strong>
                                    {consultoraInfo.historia}
                                </p>
                                <p>
                                    <strong className="text-sej-primary font-bold">Visión: </strong>
                                    {consultoraInfo.vision}
                                </p>
                            </div>

                            {/* Pilares */}
                            <div className="space-y-2.5 pt-2">
                                {consultoraInfo.pilaresMision.map((pilar, idx) => (
                                    <div key={idx} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                                        <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span>{pilar}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </ScrollReveal>
            </section>

            {/* Herramientas para un Futuro Seguro */}
            <section className="py-20 bg-sej-surface border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
                        <span className="badge-gold mb-2">SEJ Consultora</span>
                        <h2 className="text-3xl font-extrabold text-sej-primary mt-1">
                            Herramientas para un Futuro Seguro
                        </h2>
                    </ScrollReveal>

                    <ScrollReveal delay={100} className="max-w-5xl mx-auto">
                        <div className="bg-white rounded-3xl border border-amber-500/20 shadow-card p-6 sm:p-10 lg:p-12">
                            <div className="space-y-6">
                                {consultoraInfo.herramientasFuturo.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 p-4 sm:p-5 rounded-2xl bg-sej-surface/70 border border-gray-100 group hover:border-sej-accent/40 hover:bg-amber-50/30 transition-all duration-300"
                                    >
                                        <div
                                            className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 shadow-md transition-transform duration-300 group-hover:scale-105 ${idx === 1
                                                ? 'bg-sej-primary text-white'
                                                : 'bg-sej-primary text-sej-accent'
                                                }`}
                                        >
                                            {item.icono === 'documento' && (
                                                <FileText className="w-6 h-6" strokeWidth={1.9} />
                                            )}
                                            {item.icono === 'usuarios' && (
                                                <Users className="w-6 h-6" strokeWidth={1.9} />
                                            )}
                                            {item.icono === 'idea' && (
                                                <Lightbulb className="w-6 h-6" strokeWidth={1.9} />
                                            )}
                                        </div>
                                        <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                                            {item.texto}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* RF-4.1: Valores que nos Definen (Principios Funcionales) */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal className="text-center max-w-2xl mx-auto mb-16">
                        <span className="badge-gold mb-2">Principios Funcionales</span>
                        <h2 className="text-3xl font-extrabold text-sej-primary mt-1">
                            Valores que nos Definen
                        </h2>
                        <p className="mt-3 text-sm text-gray-600">
                            Nuestra cultura corporativa se basa en pilares innegociables que guían cada decisión, dictamen y auditoría técnica.
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {consultoraInfo.valores.map((val, idx) => (
                            <ScrollReveal key={idx} delay={idx * 120}>
                                <div className="card-sej h-full text-center p-8 group transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:border-amber-400/40">
                                    <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 text-sej-accent flex items-center justify-center mb-6 shadow-sm group-hover:bg-sej-primary group-hover:text-sej-accent transition-colors duration-300">
                                        {val.titulo === 'Honestidad' && (
                                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                        )}
                                        {(val.titulo === 'Transparencia' || val.titulo === 'Excelencia') && (
                                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                        {val.titulo === 'Seguridad' && (
                                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                            </svg>
                                        )}
                                    </div>
                                    <h3 className="text-xl font-bold text-sej-primary mb-3">
                                        {val.titulo}
                                    </h3>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {val.descripcion}
                                    </p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Beneficios para Nuestros Clientes */}
            <section className="py-20 bg-sej-surface border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
                        <span className="badge-gold mb-2">Propuesta de Valor</span>
                        <h2 className="text-3xl font-extrabold text-sej-primary mt-1">
                            Beneficios para Nuestros Clientes
                        </h2>
                        <p className="mt-3 text-sm text-gray-600">
                            Combinamos experiencia técnica, procesos estandarizados y cercanía estratégica para respaldar cada decisión de su organización.
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
                        {/* Listado de 6 Beneficios */}
                        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {consultoraInfo.beneficiosClientes.map((beneficio, idx) => (
                                <ScrollReveal key={idx} delay={idx * 70}>
                                    <div className="bg-white rounded-2xl border border-gray-100 shadow-card p-5 h-full flex items-center gap-4 group transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg hover:border-amber-400/40">
                                        <div className="w-10 h-10 rounded-xl bg-amber-50 text-sej-accent flex items-center justify-center flex-shrink-0 shadow-sm group-hover:bg-sej-primary group-hover:text-sej-accent transition-colors duration-300">
                                            <Check className="w-5 h-5" strokeWidth={2.5} />
                                        </div>
                                        <span className="text-sm sm:text-base font-semibold text-sej-primary leading-snug">
                                            {beneficio}
                                        </span>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>

                        {/* Tarjeta Destacada: Alianza para tu crecimiento */}
                        <ScrollReveal delay={200} className="lg:col-span-4">
                            <div className="rounded-3xl bg-gradient-to-br from-amber-50 via-amber-100/70 to-amber-200/50 border border-sej-accent/35 shadow-card p-8 h-full flex flex-col items-center justify-center text-center relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                                <div className="w-20 h-20 rounded-2xl bg-sej-primary text-sej-accent flex items-center justify-center shadow-lg mb-6 group-hover:scale-105 transition-transform duration-300">
                                    <Target className="w-10 h-10" strokeWidth={1.9} />
                                </div>
                                <p className="text-xl sm:text-2xl font-extrabold text-sej-primary leading-snug tracking-tight">
                                    Más que asesoramiento, una alianza para tu crecimiento.
                                </p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Banner CTA Final (Fiel a la Página 4 del PDF) */}
            <section className="py-20 bg-white">
                <ScrollReveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="cta-dark-box bg-sej-primary text-white rounded-3xl p-10 md:p-14 text-center shadow-2xl border border-amber-500/20 relative overflow-hidden">
                        <div className="relative z-10 space-y-5">
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                                ¿Listo para asegurar el futuro de su organización?
                            </h2>
                            <p className="text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
                                Agende una consulta preliminar con uno de nuestros asesores senior y descubra cómo podemos fortalecer sus activos económicos y su blindaje jurídico.
                            </p>
                            <div className="pt-4">
                                <Link href="/contacto" className="btn-primary">
                                    Realizar Consulta
                                </Link>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>
        </PublicLayout>
    );
}
