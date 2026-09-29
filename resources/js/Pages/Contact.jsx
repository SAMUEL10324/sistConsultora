import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { 
    sedesProvinciales, 
    guiaDeAtencion, 
    areasDeServicio 
} from '@/data/consultoraData';

export default function Contact({ auth }) {
    // Sede activa seleccionada para RF-4.3
    const [selectedSedeId, setSelectedSedeId] = useState('formosa');
    
    // Estado del formulario
    const [formData, setFormData] = useState({
        nombre: '',
        apellidos: '',
        email: '',
        telefono: '',
        servicio: '',
        mensaje: ''
    });
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [enviando, setEnviando] = useState(false);

    const activeSede = sedesProvinciales.find(s => s.id === selectedSedeId) || sedesProvinciales[0];

    const handleSubmit = (e) => {
        e.preventDefault();
        setEnviando(true);
        router.post(route('contacto.enviar'), formData, {
            preserveScroll: true,
            onSuccess: () => {
                setFormSubmitted(true);
                setEnviando(false);
            },
            onError: () => {
                setEnviando(false);
            }
        });
    };

    return (
        <PublicLayout auth={auth}>
            <Head title="Contacto y Sedes Provinciales - SEJ Consultora" />

            <div className="bg-sej-surface py-12 lg:py-16 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Breadcrumb y Encabezado (Fiel a la Página 5 del PDF) */}
                    <div className="mb-12">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">
                            <Link href="/" className="hover:text-sej-primary transition">Inicio</Link>
                            <span>&gt;</span>
                            <span className="text-sej-accent">Contacto</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-sej-primary tracking-tight leading-tight">
                            Estamos a su disposición. <br className="hidden sm:inline" />
                            <span className="text-sej-primary">Contáctenos hoy mismo.</span>
                        </h1>
                        <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
                            Ya sea para una consulta jurídica compleja, una auditoría económica o asesoría estratégica empresarial, nuestro equipo está listo para proporcionarle la seguridad que necesita.
                        </p>
                    </div>

                    {/* ============================================================== */}
                    {/* GRID PRINCIPAL: Formulario + Información de Sedes             */}
                    {/* ============================================================== */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                        
                        {/* COLUMNA IZQUIERDA: Formulario de Admisión (Fiel al PDF) */}
                        <div className="lg:col-span-7">
                            <div className="card-sej p-8 md:p-10 border border-gray-100">
                                <h3 className="text-2xl font-bold text-sej-primary mb-2">
                                    Envíanos un mensaje
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-500 mb-8">
                                    Complete el siguiente formulario y un consultor especializado se pondrá en contacto con usted en menos de 24 horas.
                                </p>

                                {formSubmitted ? (
                                    <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                                        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h4 className="text-xl font-bold text-emerald-900">
                                            Consulta de Admisión Enviada
                                        </h4>
                                        <p className="text-sm text-emerald-700 max-w-md mx-auto">
                                            Gracias por comunicarse con SEJ Consultora. Su caso ha sido asignado al equipo de triaje técnico para la sede de <strong>{activeSede.ciudad}</strong>. Un especialista senior se comunicará a la brevedad.
                                        </p>
                                        <button 
                                            type="button" 
                                            onClick={() => setFormSubmitted(false)}
                                            className="text-xs font-bold text-emerald-800 underline hover:text-emerald-900"
                                        >
                                            Enviar otra consulta
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                                    Nombre
                                                </label>
                                                <input 
                                                    type="text" 
                                                    required
                                                    value={formData.nombre}
                                                    onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                                                    placeholder="Ej. Juan" 
                                                    className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                                    Apellidos
                                                </label>
                                                <input 
                                                    type="text" 
                                                    required
                                                    value={formData.apellidos}
                                                    onChange={(e) => setFormData({...formData, apellidos: e.target.value})}
                                                    placeholder="Ej. García" 
                                                    className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                                    Correo Electrónico
                                                </label>
                                                <input 
                                                    type="email" 
                                                    required
                                                    value={formData.email}
                                                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                    placeholder="juan.garcia@empresa.com" 
                                                    className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                                    Teléfono de Contacto
                                                </label>
                                                <input 
                                                    type="tel" 
                                                    value={formData.telefono}
                                                    onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                                                    placeholder="+54 9..." 
                                                    className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                                Servicio de Interés
                                            </label>
                                            <select 
                                                value={formData.servicio}
                                                onChange={(e) => setFormData({...formData, servicio: e.target.value})}
                                                className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm text-gray-700"
                                            >
                                                <option value="">Seleccione un área o especialidad...</option>
                                                {areasDeServicio.map(a => (
                                                    <option key={a.id} value={a.title}>{a.title}</option>
                                                ))}
                                                <option value="Compliance">Compliance & Ética Corporativa</option>
                                                <option value="Otro">Otra consulta institucional</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
                                                Su mensaje o consulta
                                            </label>
                                            <textarea 
                                                rows="4" 
                                                required
                                                value={formData.mensaje}
                                                onChange={(e) => setFormData({...formData, mensaje: e.target.value})}
                                                placeholder="Describa brevemente su situación para asignar al especialista adecuado..."
                                                className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                            ></textarea>
                                        </div>

                                        <button 
                                            type="submit" 
                                            className="w-full bg-sej-primary text-white font-bold py-4 px-6 rounded-xl hover:bg-opacity-95 transition shadow-md flex items-center justify-center gap-2 text-sm cursor-pointer"
                                        >
                                            <svg className="w-4 h-4 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                            </svg>
                                            Enviar Consulta
                                        </button>

                                        <p className="text-[11px] text-gray-400 text-center leading-normal">
                                            Al hacer clic en "Enviar Consulta", acepta nuestra Política de Privacidad y el tratamiento de sus datos para fines profesionales.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* COLUMNA DERECHA: Sedes Provinciales Interactivas (RF-4.3) */}
                        <div className="lg:col-span-5 space-y-6">
                            
                            {/* Selector de Sedes Provinciales (RF-4.3) */}
                            <div className="bg-white rounded-2xl shadow-card p-6 border border-gray-100">
                                <span className="badge-gold text-[10px] mb-2">
                                    Jurisdicciones en Argentina
                                </span>
                                <h3 className="text-lg font-bold text-sej-primary mb-3">
                                    Sedes Operativas
                                </h3>
                                
                                {/* Tabs de Selección de Sede */}
                                <div className="grid grid-cols-3 gap-2 bg-gray-100 p-1.5 rounded-xl mb-6">
                                    {sedesProvinciales.map((sede) => (
                                        <button
                                            key={sede.id}
                                            type="button"
                                            onClick={() => setSelectedSedeId(sede.id)}
                                            className={`py-2 px-2 rounded-lg text-xs font-bold transition text-center ${
                                                selectedSedeId === sede.id 
                                                    ? 'bg-sej-primary text-white shadow-sm' 
                                                    : 'text-gray-600 hover:text-sej-primary'
                                            }`}
                                        >
                                            {sede.ciudad}
                                        </button>
                                    ))}
                                </div>

                                {/* Ficha de la Sede Seleccionada (Fiel al PDF) */}
                                <div className="space-y-4">
                                    {/* Nombre de la Sede */}
                                    <div className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                            </svg>
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-bold text-sej-primary text-base">
                                                    {activeSede.nombre}
                                                </h4>
                                                {activeSede.esSedeCentral && (
                                                    <span className="badge-gold text-[9px] py-0 px-2">Central</span>
                                                )}
                                            </div>
                                            <p className="text-xs text-gray-600 mt-0.5">{activeSede.descripcion}</p>
                                        </div>
                                    </div>

                                    {/* Dirección */}
                                    <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        </div>
                                        <div className="text-xs">
                                            <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Dirección</span>
                                            <span className="text-gray-800 font-semibold">{activeSede.direccion}</span>
                                            <span className="text-gray-500 block">{activeSede.codigoPostal}</span>
                                        </div>
                                    </div>

                                    {/* Teléfono Directo */}
                                    <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                            </svg>
                                        </div>
                                        <div className="text-xs">
                                            <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Teléfono Directo</span>
                                            <a href={`tel:${activeSede.telefono}`} className="text-sej-primary font-bold hover:text-sej-highlight transition block">
                                                {activeSede.telefono}
                                            </a>
                                            <span className="text-gray-500 text-[11px]">Guardia: {activeSede.telefonoSecundario}</span>
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <div className="text-xs">
                                            <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Email Institucional</span>
                                            <a href={`mailto:${activeSede.email}`} className="text-sej-primary font-medium hover:text-sej-highlight transition block">
                                                {activeSede.email}
                                            </a>
                                            <span className="text-gray-400 text-[11px]">{activeSede.emailPrivado}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Horario de Atención (Fiel al PDF) */}
                            <div className="card-sej p-6 border border-gray-100 space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <svg className="w-4 h-4 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <h4 className="font-bold text-sej-primary text-sm">Horario de Atención</h4>
                                    </div>
                                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                        Abierto
                                    </span>
                                </div>

                                <div className="space-y-2 text-xs pt-2">
                                    <div className="flex justify-between text-gray-600">
                                        <span>Lunes - Jueves</span>
                                        <span className="font-semibold text-gray-800">{activeSede.horario.semana.split(': ')[1] || '08:30 - 18:30'}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-600">
                                        <span>Viernes</span>
                                        <span className="font-semibold text-gray-800">{activeSede.horario.viernes.split(': ')[1] || '08:30 - 16:00'}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-400">
                                        <span>Sábado y Domingo</span>
                                        <span className="font-semibold text-red-500">Cerrado</span>
                                    </div>
                                </div>

                                <div className="mt-4 pt-3 border-t border-gray-100 text-[11px] text-gray-500 bg-gray-50 p-3 rounded-xl">
                                    Disponibilidad inmediata para emergencias jurídicas o económicas 24/7 mediante nuestra línea preferente para clientes.
                                </div>
                            </div>

                            {/* Tarjeta Visual de Ubicación / Mapa (Fiel al PDF) */}
                            <div className="card-sej p-6 text-center bg-sej-surface border border-gray-200">
                                <div className="w-10 h-10 rounded-full bg-sej-primary text-white flex items-center justify-center mx-auto mb-3">
                                    📍
                                </div>
                                <h5 className="font-bold text-sej-primary text-sm">SEJ Consultora - {activeSede.nombre}</h5>
                                <p className="text-xs text-gray-500 mt-1 mb-4">{activeSede.direccion}, {activeSede.ciudad}</p>
                                <a 
                                    href={`https://maps.google.com/?q=${encodeURIComponent(activeSede.direccion + ', ' + activeSede.ciudad + ', Argentina')}`}
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="btn-outline text-xs py-2 px-4 w-full"
                                >
                                    Ver en Google Maps &rarr;
                                </a>
                            </div>

                        </div>
                    </div>

                    {/* ============================================================== */}
                    {/* RF-4.4: GUÍA DE ATENCIÓN ESTRATÉGICA (Fiel al PDF Pág. 5)      */}
                    {/* ============================================================== */}
                    <div className="mt-28 pt-20 border-t border-gray-200">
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
                                <div key={idx} className="card-sej text-center p-8 flex flex-col justify-between relative group hover:-translate-y-1 transition duration-300">
                                    <div>
                                        {/* Icono Círculo Azul Oscuro (Fiel al PDF) */}
                                        <div className="w-16 h-16 rounded-full bg-sej-primary text-white flex items-center justify-center text-xl font-bold mx-auto mb-6 shadow-md group-hover:bg-sej-accent transition-colors">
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
                                        <span className="text-xs font-bold text-sej-highlight tracking-wider group-hover:translate-x-1 inline-flex items-center gap-1 transition-transform">
                                            {item.paso} &rarr;
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Botón Central de la Guía */}
                        <div className="text-center mt-12">
                            <button 
                                type="button"
                                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                                className="btn-primary"
                            >
                                Comenzar Primera Consulta Ahora
                            </button>
                        </div>
                    </div>

                    {/* ============================================================== */}
                    {/* BANNER DE RESPUESTA URGENTE (Fiel al PDF Pág. 5)               */}
                    {/* ============================================================== */}
                    <div className="mt-20">
                        <div className="cta-dark-box bg-sej-primary text-white p-8 md:p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                            <div>
                                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                                    ¿Necesita una respuesta urgente?
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-xl">
                                    Nuestro equipo de respuesta rápida está disponible para casos de máxima prioridad económica o contingencia jurídica.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <a 
                                    href={`tel:${activeSede.telefono}`} 
                                    className="bg-white text-sej-primary hover:bg-gray-100 font-bold px-6 py-3 rounded-xl transition text-xs shadow inline-flex items-center gap-2"
                                >
                                    <svg className="w-4 h-4 text-sej-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    Llamar Ahora
                                </a>
                                <a 
                                    href="https://wa.me/5493704438900" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl transition text-xs shadow inline-flex items-center gap-2"
                                >
                                    WhatsApp Directo
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </PublicLayout>
    );
}
