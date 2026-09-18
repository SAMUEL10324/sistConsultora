import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

// Generador mock de 17 especialistas para el Grid del Directorio
const roles = ['Socio Director', 'Directora de Auditoría', 'Especialista en Seguridad', 'Asesora Fiscal', 'Litigios Complejos', 'Consultor Estratégico'];
const areas = ['Derecho Mercantil', 'Auditoría Económica', 'Seguridad Jurídica', 'Estrategia Fiscal', 'Compliance', 'Derecho Laboral'];

const especialistas = Array.from({ length: 17 }).map((_, i) => ({
    id: i + 1,
    name: `Especialista ${i + 1}`,
    role: roles[i % roles.length],
    area: areas[i % areas.length],
    experience: `${10 + (i % 15)} años`,
    image: `https://ui-avatars.com/api/?name=Esp+${i + 1}&background=0A2342&color=fff&size=150`
}));

export default function Services({ auth }) {
    return (
        <PublicLayout auth={auth}>
            <Head title="Servicios y Especialistas - SEJ Consultora" />

            {/* Header del Directorio */}
            <section className="bg-sej-primary pt-24 pb-32 text-center text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <span className="text-sej-accent font-semibold tracking-wider uppercase text-sm mb-4 block">Directorio Profesional</span>
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-6">Servicios y Especialistas</h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Navegue por nuestra red de profesionales de élite. Ofrecemos soluciones integrales en seguridad económica y jurídica con los más altos estándares éticos.
                    </p>
                </div>
            </section>

            {/* Directorio Grid (17 perfiles) */}
            <section className="-mt-20 relative z-10 pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {especialistas.map((prof) => (
                            <div key={prof.id} className="card-sej flex flex-col items-center text-center p-6 bg-white shadow-xl hover:-translate-y-1 transition-transform">
                                <img src={prof.image} alt={prof.name} className="w-24 h-24 rounded-full mb-4 shadow-md border-4 border-white" />
                                <span className="text-xs font-bold text-sej-accent uppercase tracking-wider mb-2 border border-sej-accent/30 bg-sej-accent/5 px-3 py-1 rounded-full">
                                    {prof.experience}
                                </span>
                                <h3 className="text-lg font-bold text-sej-primary mb-1">{prof.name}</h3>
                                <p className="text-sm font-semibold text-gray-700 mb-1">{prof.role}</p>
                                <p className="text-xs text-gray-500 mb-6 h-8">{prof.area}</p>
                                
                                <div className="flex w-full gap-2 mt-auto">
                                    <button className="flex-1 border border-sej-primary text-sej-primary text-sm font-medium py-2 rounded-lg hover:bg-sej-primary hover:text-white transition">Ver Perfil</button>
                                    <Link href="/contacto" className="flex-1 bg-sej-primary text-white text-sm font-medium py-2 text-center rounded-lg hover:bg-opacity-90 transition">Contactar</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Guía de Atención / Proceso */}
            <section className="py-24 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="text-sej-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Proceso SEJ</span>
                        <h2 className="text-3xl font-extrabold text-sej-primary">Cómo agendar su consulta estratégica</h2>
                        <p className="mt-4 text-gray-500">Hemos diseñado un proceso ágil y confidencial para asegurar que cada cliente reciba la atención de alto nivel que su caso requiere.</p>
                    </div>

                    <div className="flex flex-col md:flex-row justify-center items-start gap-12 md:gap-8 max-w-5xl mx-auto">
                        <div className="flex flex-col items-center text-center flex-1">
                            <div className="w-16 h-16 bg-sej-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-md">1</div>
                            <h4 className="text-xl font-bold text-sej-primary mb-3">Primer Contacto</h4>
                            <p className="text-gray-600 text-sm">Inicie el contacto a través de nuestro formulario o teléfono directo para una evaluación preliminar.</p>
                        </div>
                        <div className="hidden md:block w-16 h-px bg-gray-300 mt-8"></div>
                        <div className="flex flex-col items-center text-center flex-1">
                            <div className="w-16 h-16 bg-sej-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-md">2</div>
                            <h4 className="text-xl font-bold text-sej-primary mb-3">Análisis de Caso</h4>
                            <p className="text-gray-600 text-sm">Nuestros analistas revisarán su situación y seleccionarán al especialista senior más adecuado.</p>
                        </div>
                        <div className="hidden md:block w-16 h-px bg-gray-300 mt-8"></div>
                        <div className="flex flex-col items-center text-center flex-1">
                            <div className="w-16 h-16 bg-sej-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mb-6 shadow-md">3</div>
                            <h4 className="text-xl font-bold text-sej-primary mb-3">Consulta Agendada</h4>
                            <p className="text-gray-600 text-sm">Recibirá una propuesta de reunión presencial o telemática para definir la estrategia a seguir.</p>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
