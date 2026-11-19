import { useState, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import MapaSedes from '@/Components/MapaSedes';
import ScrollReveal from '@/Components/ScrollReveal';
import { 
    consultoraInfo, 
    areasDeServicio,
    guiaDeAtencion
} from '@/data/consultoraData';

export default function Welcome({ auth, sedes = [] }) {
    const [heroLoaded, setHeroLoaded] = useState(false);

    useEffect(() => {
        const frame = requestAnimationFrame(() => setHeroLoaded(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <PublicLayout auth={auth}>
            <Head title="SEJ Consultora - Seguridad Económica y Jurídica" />

            {/* Hero Section */}
            <section className="relative bg-white pt-12 pb-16 lg:pt-16 lg:pb-24 overflow-hidden border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        
                        {/* Columna Izquierda: Mensaje y Titular con Staggered Fade-Up */}
                        <div className="lg:col-span-7 space-y-6">
                            <h1
                                className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold text-sej-primary tracking-tight leading-[1.15] transition-all duration-700 ease-out delay-100 ${
                                    heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                            >
                                Protegemos tu patrimonio con todas las <span className="text-sej-primary underline decoration-amber-400 decoration-2 underline-offset-8">herramientas legales</span> y planificación estratégica.
                            </h1>

                            <p
                                className={`text-lg text-gray-600 max-w-xl leading-relaxed transition-all duration-700 ease-out delay-200 ${
                                    heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                            >
                                {consultoraInfo.subtituloHero}
                            </p>

                            <div
                                className={`flex flex-wrap items-center gap-4 pt-4 transition-all duration-700 ease-out delay-300 ${
                                    heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                            >
                                <Link 
                                    href="/contacto" 
                                    className="bg-sej-primary text-white border border-slate-700/80 px-8 py-4 rounded-xl font-semibold text-base shadow-lg shadow-slate-900/20 hover:-translate-y-0.5 hover:bg-slate-800 transition-all duration-200 inline-flex items-center gap-2.5 group"
                                >
                                    Contactar con un experto
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

                        {/* Columna Derecha: Imagen Hero con Tarjeta Flotante (Fiel al PDF) */}
                        <div
                            className={`lg:col-span-5 relative transition-all duration-700 ease-out delay-200 ${
                                heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                            }`}
                        >
                            <div className="relative mx-auto max-w-md lg:max-w-none group">
                                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                    <img 
                                        src="https://images.unsplash.com/photo-1556761175-4b46a572b786?fit=crop&w=800&h=600&q=80" 
                                        alt="Consultoría Jurídica y Financiera SEJ" 
                                        className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                                    />
                                </div>

                                {/* Badge Flotante Inferior en la Imagen */}
                                <div className="absolute -bottom-6 left-6 right-6 bg-sej-primary text-white p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-amber-500/25">
                                    <div className="w-12 h-12 rounded-xl bg-sej-accent/20 border border-sej-accent/40 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-6 h-6 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <span className="text-[11px] font-bold text-sej-accent uppercase tracking-wider block">
                                            Excelencia Garantizada
                                        </span>
                                        <span className="text-base font-extrabold text-white">
                                            Más de 20 años de experiencia
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Proceso SEJ: Cómo agendar su consulta estratégica */}
            <section className="py-20 bg-white">
                <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="badge-gold mb-2">Proceso SEJ</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-sej-primary mt-1">
                            Cómo agendar su consulta estratégica
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-gray-600">
                            Hemos diseñado un proceso ágil y confidencial para asegurar que cada cliente reciba la atención de alto nivel que su caso requiere.
                        </p>
                    </div>

                    {/* 3 Pasos Secuenciales */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {guiaDeAtencion.map((item, idx) => (
                            <div
                                key={idx}
                                className="card-sej text-center p-8 flex flex-col justify-between relative group transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-amber-400/40"
                            >
                                <div>
                                    {/* Icono Círculo Azul Oscuro */}
                                    <div className="w-16 h-16 rounded-full bg-sej-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-md group-hover:bg-sej-accent transition-colors duration-300">
                                        {item.numero === '1' && (
                                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                            </svg>
                                        )}
                                        {item.numero === '2' && (
                                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                            </svg>
                                        )}
                                        {item.numero === '3' && (
                                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        )}
                                    </div>

                                    <h3 className="text-lg font-bold text-sej-primary mb-3">
                                        {item.titulo}
                                    </h3>

                                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-4">
                                        {item.descripcion}
                                    </p>
                                </div>

                                <div className="pt-4 border-t border-gray-100">
                                    <Link 
                                        href="/contacto"
                                        className="text-xs font-bold text-sej-highlight tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform"
                                    >
                                        {item.paso} &rarr;
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Botón Central de la Guía */}
                    <div className="text-center mt-12">
                        <Link
                            href="/contacto"
                            className="btn-primary"
                        >
                            Comenzar Primera Consulta Ahora
                        </Link>
                    </div>
                </ScrollReveal>
            </section>

            {/* RF-4.5: Pilares de Seguridad Integral (3 Áreas Madre) */}
            <section className="py-24 bg-sej-surface">
                <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <span className="badge-gold mb-3">Nuestras Áreas</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-sej-primary mt-2">
                            Pilares de Seguridad Integral
                        </h2>
                        <p className="mt-4 text-base text-gray-600">
                            Ofrecemos una cobertura completa dividida en tres ejes fundamentales para asegurar la continuidad y el crecimiento de su organización.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {areasDeServicio.map((area) => (
                            <div 
                                key={area.id} 
                                className="card-sej group flex flex-col justify-between transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg hover:border-amber-400/40"
                            >
                                <div>
                                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-sej-highlight flex items-center justify-center mb-6 group-hover:bg-sej-primary group-hover:text-sej-accent transition-colors duration-300">
                                        {area.id === 'juridica' && (
                                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 6l9-4 9 4v6c0 5.523-4.477 10-9 10S3 17.523 3 12V6z" />
                                            </svg>
                                        )}
                                        {area.id === 'economica' && (
                                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        )}
                                        {area.id === 'estrategica' && (
                                            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                            </svg>
                                        )}
                                    </div>
                                    
                                    <h3 className="text-xl font-bold text-sej-primary mb-3">
                                        {area.title}
                                    </h3>
                                    
                                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                                        {area.shortDesc}
                                    </p>
                                </div>

                                <Link 
                                    href="/servicios" 
                                    className="text-sm font-semibold text-sej-highlight hover:text-blue-800 transition-colors inline-flex items-center gap-1.5 pt-4 border-t border-gray-100"
                                >
                                    Explorar área
                                    <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>
            </section>

            {/* Mapa Interactivo de Sedes */}
            <section id="mapa-sedes" className="py-20 bg-white border-t border-gray-100 scroll-mt-8">
                <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <MapaSedes sedes={sedes} />
                </ScrollReveal>
            </section>
        </PublicLayout>
    );
}
