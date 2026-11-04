import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { 
    consultoraInfo, 
    areasDeServicio 
} from '@/data/consultoraData';

export default function Welcome({ auth }) {
    return (
        <PublicLayout auth={auth}>
            <Head title="SEJ Consultora - Seguridad Económica y Jurídica" />

            {/* Hero Section */}
            <section className="relative bg-white pt-12 pb-16 lg:pt-16 lg:pb-24 overflow-hidden border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        
                        {/* Columna Izquierda: Mensaje y Titular */}
                        <div className="lg:col-span-7 space-y-6">
                            <span className="badge-blue text-xs font-bold px-3 py-1">
                                Seguridad Económica y Jurídica
                            </span>
                            
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-sej-primary tracking-tight leading-[1.12]">
                                Protegemos su patrimonio con <span className="text-sej-primary underline decoration-sej-accent decoration-4 underline-offset-4">rigor legal</span> y visión estratégica.
                            </h1>

                            <p className="text-lg text-gray-600 max-w-xl leading-relaxed">
                                {consultoraInfo.subtituloHero}
                            </p>

                            <div className="flex flex-wrap items-center gap-4 pt-4">
                                <Link 
                                    href="/contacto" 
                                    className="bg-sej-primary text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-opacity-90 transition-all shadow-md inline-flex items-center gap-2 group"
                                >
                                    Contactar con un experto
                                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                                <Link 
                                    href="/servicios" 
                                    className="border border-gray-300 text-sej-primary font-semibold px-7 py-3.5 rounded-xl hover:bg-gray-50 transition-colors inline-flex items-center gap-2"
                                >
                                    Ver servicios
                                </Link>
                            </div>
                        </div>

                        {/* Columna Derecha: Imagen Hero con Tarjeta Flotante (Fiel al PDF) */}
                        <div className="lg:col-span-5 relative">
                            <div className="relative mx-auto max-w-md lg:max-w-none">
                                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                    <img 
                                        src="https://images.unsplash.com/photo-1556761175-4b46a572b786?fit=crop&w=800&h=600&q=80" 
                                        alt="Consultoría Jurídica y Financiera SEJ" 
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                    />
                                </div>

                                {/* Badge Flotante Inferior en la Imagen */}
                                <div className="absolute -bottom-6 left-6 right-6 bg-sej-primary text-white p-5 rounded-2xl shadow-xl flex items-center gap-4 border border-sej-primary/30">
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

            {/* Banner CTA Oscuro Curvado (Fiel al PDF Pág. 1) */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="cta-dark-box bg-sej-primary text-white rounded-3xl p-10 md:p-14 text-center shadow-2xl relative overflow-hidden">
                        
                        {/* Decoración geométrica sutil de fondo */}
                        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none"></div>
                        <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-sej-accent/10 pointer-events-none"></div>

                        <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                            <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/40">
                                Consulta Gratuita
                            </span>
                            
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                                ¿Listo para asegurar el futuro de su empresa?
                            </h2>

                            <p className="text-base text-gray-300 leading-relaxed">
                                Agende hoy mismo una consulta inicial sin compromiso con uno de nuestros profesionales senior. Analizaremos su caso con total confidencialidad.
                            </p>

                            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                                <Link 
                                    href="/contacto" 
                                    className="btn-primary w-full sm:w-auto"
                                >
                                    Agendar consulta &rarr;
                                </Link>
                                <Link 
                                    href="/nosotros" 
                                    className="bg-white text-sej-primary font-medium px-7 py-3 rounded-lg hover:bg-gray-100 transition-colors shadow-md w-full sm:w-auto text-center"
                                >
                                    Saber más sobre nosotros
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* RF-4.5: Pilares de Seguridad Integral (3 Áreas Madre) */}
            <section className="py-24 bg-sej-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                                className="card-sej group flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                            >
                                <div>
                                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-sej-highlight flex items-center justify-center mb-6 group-hover:bg-sej-primary group-hover:text-sej-accent transition-colors">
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
                </div>
            </section>

            {/* Sección: La Confianza de Nuestros Clientes & Testimonios (Pág. 1 del PDF) */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        
                        {/* Columna Izquierda: Filosofía + Métricas 2x2 */}
                        <div className="lg:col-span-6 space-y-8">
                            <div>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-sej-primary leading-tight">
                                    La confianza de nuestros clientes es nuestro mayor activo.
                                </h2>
                                <p className="mt-4 text-base text-gray-600 leading-relaxed">
                                    No solo resolvemos problemas: construimos relaciones de confianza a largo plazo. Nuestra metodología se basa en la transparencia absoluta y la excelencia técnica.
                                </p>
                            </div>

                            {/* Métricas 2x2 */}
                            <div className="grid grid-cols-2 gap-6 pt-4">
                                {consultoraInfo.metricas.map((m, idx) => (
                                    <div key={idx} className="p-5 rounded-2xl bg-sej-surface border border-gray-100">
                                        <div className="text-3xl sm:text-4xl font-extrabold text-sej-highlight mb-1">
                                            {m.valor}
                                        </div>
                                        <div className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            {m.etiqueta}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Columna Derecha: Tarjetas de Testimonios Elevadas (Fiel al PDF) */}
                        <div className="lg:col-span-6 space-y-6">
                            {consultoraInfo.testimonios.map((t, idx) => (
                                <div key={idx} className="card-sej p-6 md:p-8 relative">
                                    <div className="text-sej-accent text-3xl font-serif mb-2 select-none">“</div>
                                    <p className="text-sm md:text-base text-gray-700 italic leading-relaxed mb-6">
                                        {t.cita}
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <img 
                                            src={t.avatar} 
                                            alt={t.autor} 
                                            className="w-11 h-11 rounded-full object-cover border-2 border-sej-accent"
                                        />
                                        <div>
                                            <h4 className="text-sm font-bold text-sej-primary leading-tight">
                                                {t.autor}
                                            </h4>
                                            <p className="text-xs text-gray-500">
                                                {t.cargo}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>


            {/* Franja: Respaldados por Instituciones Líderes */}
            <section className="py-12 bg-sej-surface border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <p className="text-center text-xs font-bold uppercase tracking-wider text-gray-400 mb-8">
                        Respaldados por instituciones líderes y grupos empresariales
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-60">
                        {consultoraInfo.instituciones.map((inst, i) => (
                            <div key={i} className="flex items-center gap-2 text-gray-500 font-extrabold text-sm tracking-widest hover:opacity-100 hover:text-sej-primary transition-all">
                                <div className="w-7 h-7 rounded border border-gray-400 flex items-center justify-center text-[10px]">
                                    {inst.sigla}
                                </div>
                                <span>{inst.nombre}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
