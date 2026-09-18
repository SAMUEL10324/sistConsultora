import { Head } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';

export default function Contact({ auth }) {
    return (
        <PublicLayout auth={auth}>
            <Head title="Contacto - SEJ Consultora" />

            <section className="bg-sej-surface py-20 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    <div className="mb-12">
                        <span className="text-sej-accent font-semibold tracking-wider uppercase text-sm mb-2 block">Contacto</span>
                        <h1 className="text-4xl md:text-5xl font-extrabold text-sej-primary mb-4">Estamos a su disposición. <br/> Contáctenos hoy mismo.</h1>
                        <p className="text-lg text-gray-600 max-w-2xl">
                            Ya sea para una consulta jurídica compleja, una auditoría económica o asesoría estratégica empresarial, nuestro equipo está listo para proporcionarle la seguridad que necesita.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Formulario de Pre-Admisión */}
                        <div className="card-sej p-8 md:p-10">
                            <h3 className="text-2xl font-bold text-sej-primary mb-6">Envíenos un mensaje</h3>
                            <p className="text-sm text-gray-500 mb-8">Complete el siguiente formulario y un consultor especializado se pondrá en contacto con usted en menos de 24 horas.</p>
                            
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Nombre</label>
                                        <input type="text" className="w-full rounded-lg border-gray-300 focus:ring-sej-primary focus:border-sej-primary shadow-sm" placeholder="Ej. Juan" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Apellidos</label>
                                        <input type="text" className="w-full rounded-lg border-gray-300 focus:ring-sej-primary focus:border-sej-primary shadow-sm" placeholder="Ej. García" />
                                    </div>
                                </div>
                                
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Correo Electrónico</label>
                                        <input type="email" className="w-full rounded-lg border-gray-300 focus:ring-sej-primary focus:border-sej-primary shadow-sm" placeholder="juan@empresa.com" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Teléfono / Celular</label>
                                        <input type="text" className="w-full rounded-lg border-gray-300 focus:ring-sej-primary focus:border-sej-primary shadow-sm" placeholder="+54 9..." />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">CUIT / CUIL (Requerido)</label>
                                    <input type="text" className="w-full rounded-lg border-gray-300 focus:ring-sej-primary focus:border-sej-primary shadow-sm" placeholder="Ingrese su CUIT o CUIL sin guiones" />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Servicio de Interés</label>
                                    <select className="w-full rounded-lg border-gray-300 focus:ring-sej-primary focus:border-sej-primary shadow-sm text-gray-600">
                                        <option>Seleccione un área...</option>
                                        <option>Derecho Mercantil</option>
                                        <option>Auditoría Económica</option>
                                        <option>Seguridad Jurídica</option>
                                        <option>Consultoría Estratégica</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Motivo de consulta</label>
                                    <textarea rows="4" className="w-full rounded-lg border-gray-300 focus:ring-sej-primary focus:border-sej-primary shadow-sm" placeholder="Describa brevemente su situación para asignar al especialista adecuado..."></textarea>
                                </div>

                                <button type="button" className="w-full bg-sej-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-90 transition shadow-md flex justify-center items-center gap-2">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                    Enviar Consulta de Admisión
                                </button>
                                <p className="text-xs text-gray-400 text-center mt-4">Al hacer clic en "Enviar Consulta", acepta nuestra Política de Privacidad y el tratamiento de sus datos.</p>
                            </form>
                        </div>

                        {/* Información Lateral de Contacto */}
                        <div className="space-y-8">
                            <div className="card-sej p-8 flex items-start gap-4">
                                <div className="bg-blue-50 p-3 rounded-full text-sej-highlight">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sej-primary text-lg">Sedes Operativas</h4>
                                    <p className="text-gray-600 mt-1">Formosa, Chaco, Santiago del Estero</p>
                                    <p className="text-sm text-gray-500 mt-1">Argentina</p>
                                </div>
                            </div>

                            <div className="card-sej p-8 flex items-start gap-4">
                                <div className="bg-blue-50 p-3 rounded-full text-sej-highlight">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sej-primary text-lg">Teléfono Directo</h4>
                                    <p className="text-gray-600 mt-1">+54 900 000 000</p>
                                    <p className="text-sm text-gray-500 mt-1">Lunes a Viernes (09:00 - 18:00)</p>
                                </div>
                            </div>

                            <div className="card-sej p-8 flex items-start gap-4">
                                <div className="bg-blue-50 p-3 rounded-full text-sej-highlight">
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sej-primary text-lg">Email Institucional</h4>
                                    <p className="text-gray-600 mt-1">info@sejconsultora.com</p>
                                    <p className="text-sm text-gray-500 mt-1">privado@sejconsultora.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
