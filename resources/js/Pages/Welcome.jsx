import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

const areasDePractica = [
    {
        title: 'Seguridad Jurídica',
        description: 'Blindamos sus operaciones con estructuras legales sólidas, gestión de contratos y representación mercantil de primer nivel.',
        icon: (
            <svg className="w-8 h-8 text-sej-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 6l9-4 9 4v6c0 5.523-4.477 10-9 10S3 17.523 3 12V6z" />
            </svg>
        )
    },
    {
        title: 'Auditoría Económica',
        description: 'Análisis exhaustivo de estados financieros, optimización fiscal y detección proactiva de riesgos patrimoniales.',
        icon: (
            <svg className="w-8 h-8 text-sej-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        )
    },
    {
        title: 'Consultoría Estratégica',
        description: 'Acompañamos la toma de decisiones críticas con inteligencia de mercado y planes de contingencia personalizados.',
        icon: (
            <svg className="w-8 h-8 text-sej-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        )
    }
];

export default function Welcome({ auth }) {
    return (
        <PublicLayout auth={auth}>
            <Head title="Inicio - SEJ Consultora" />

            {/* Hero Section */}
            <section className="hero-section bg-sej-primary text-white py-24 pb-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
                    <div className="md:w-1/2 z-10 pr-0 md:pr-12">
                        <span className="text-sej-accent font-semibold tracking-wider uppercase text-sm mb-4 block">
                            Excelencia Garantizada
                        </span>
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
                            Liderando con <span className="text-sej-accent">Integridad</span> y Visión Estratégica.
                        </h1>
                        <p className="text-gray-300 text-lg mb-10 max-w-lg">
                            En SEJ Consultora, transformamos la complejidad económica y jurídica en seguridad operativa para nuestros clientes desde hace más de dos décadas.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link href="/contacto" className="btn-primary text-center">Solicitar Cita</Link>
                            <Link href="/nosotros" className="bg-white text-sej-primary font-medium px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-md inline-block text-center">
                                Saber más sobre nosotros
                            </Link>
                        </div>
                    </div>
                    {/* Hero Image */}
                    <div className="md:w-1/2 mt-12 md:mt-0 relative w-full h-80 md:h-[500px]">
                        <div className="absolute inset-0 bg-gradient-to-tr from-sej-primary to-transparent opacity-40 rounded-2xl z-10"></div>
                        <img 
                            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                            alt="Consultoría Estratégica" 
                            className="w-full h-full object-cover rounded-2xl shadow-2xl"
                        />
                    </div>
                </div>
            </section>

            {/* Estadísticas Cinta */}
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
                <div className="bg-white shadow-lg rounded-xl p-8 flex flex-wrap justify-around items-center gap-6 border border-gray-100">
                    <div className="text-center">
                        <div className="text-4xl font-extrabold text-sej-highlight mb-1">20+</div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Años Experiencia</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-extrabold text-sej-highlight mb-1">500+</div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Casos Ganados</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-extrabold text-sej-highlight mb-1">150+</div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Empresas Auditadas</div>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl font-extrabold text-sej-highlight mb-1">98%</div>
                        <div className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Satisfacción Cliente</div>
                    </div>
                </div>
            </div>

            {/* Catálogo de Áreas y Servicios */}
            <section className="py-24 bg-white mt-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-sej-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Nuestras Áreas</span>
                        <h2 className="text-3xl md:text-4xl font-extrabold text-sej-primary">Pilares de Seguridad Integral</h2>
                        <p className="mt-4 text-gray-500 max-w-2xl mx-auto">Ofrecemos una cobertura completa dividida en tres ejes fundamentales para asegurar la continuidad y el crecimiento de su organización.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {areasDePractica.map((area, idx) => (
                            <div key={idx} className="card-sej group hover:-translate-y-1 transition-transform duration-300">
                                <div className="bg-blue-50 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                                    {area.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-sej-primary mb-4">{area.title}</h3>
                                <p className="text-gray-600 leading-relaxed mb-6 flex-grow">{area.description}</p>
                                <Link href="/servicios" className="text-sej-highlight font-semibold group-hover:text-blue-800 transition-colors inline-flex items-center">
                                    Explorar área 
                                    <svg className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
