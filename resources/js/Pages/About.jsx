import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

const sedes = [
    { city: 'Formosa', address: 'Av. 25 de Mayo 123, Centro' },
    { city: 'Chaco', address: 'Arturo Illia 456, Resistencia' },
    { city: 'Santiago del Estero', address: 'Independencia 789, Centro' }
];

export default function About({ auth }) {
    return (
        <PublicLayout auth={auth}>
            <Head title="Quiénes Somos - SEJ Consultora" />

            {/* Header Institucional */}
            <section className="bg-sej-surface py-20 border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-sej-accent font-semibold tracking-wider uppercase text-sm mb-4 block">Sobre Nosotros</span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-sej-primary mb-6">Nuestra Misión y Visión</h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Salvaguardar el patrimonio y la estabilidad jurídica de las organizaciones en un entorno global cambiante.
                    </p>
                </div>
            </section>

            {/* Valores */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-extrabold text-sej-primary">Valores que nos Definen</h2>
                        <div className="h-1 w-20 bg-sej-accent mx-auto mt-4 rounded-full"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="text-center p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
                            <div className="w-16 h-16 mx-auto bg-yellow-50 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-sej-primary mb-4">Honestidad</h3>
                            <p className="text-gray-600">Actuamos con transparencia absoluta, proporcionando evaluaciones realistas incluso cuando la verdad es compleja de afrontar.</p>
                        </div>
                        <div className="text-center p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
                            <div className="w-16 h-16 mx-auto bg-yellow-50 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-sej-primary mb-4">Excelencia</h3>
                            <p className="text-gray-600">No nos conformamos con el cumplimiento. Buscamos la optimización constante de procesos y resultados legales.</p>
                        </div>
                        <div className="text-center p-8 border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition">
                            <div className="w-16 h-16 mx-auto bg-yellow-50 rounded-full flex items-center justify-center mb-6">
                                <svg className="w-8 h-8 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            </div>
                            <h3 className="text-xl font-bold text-sej-primary mb-4">Seguridad</h3>
                            <p className="text-gray-600">Nuestra prioridad es la protección del cliente. Diseñamos estructuras jurídicas y económicas blindadas contra imprevistos.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Presencia Regional / Sedes */}
            <section className="py-24 bg-sej-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-sej-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Alcance Nacional</span>
                        <h2 className="text-3xl font-extrabold text-sej-primary">Nuestras Sedes Operativas</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {sedes.map((sede, idx) => (
                            <div key={idx} className="card-sej border-b-4 border-b-sej-accent flex flex-col items-center text-center">
                                <svg className="w-12 h-12 text-sej-highlight mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                <h3 className="text-xl font-bold text-sej-primary mb-2">Sede {sede.city}</h3>
                                <p className="text-gray-500 font-medium">{sede.address}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
