import { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { 
    consultoraInfo, 
    organigramaSEJ 
} from '@/data/consultoraData';

export default function About({ auth }) {
    // Estados para el Organigrama Interactivo (RF-4.2)
    const [selectedLevel, setSelectedLevel] = useState('todos'); // 'todos' | 'directorio' | 'mandos_medios' | 'profesionales'
    const [selectedArea, setSelectedArea] = useState('todas'); // 'todas' | 'Seguridad Jurídica' | 'Auditoría Económica' | 'Consultoría Estratégica'
    const [selectedJurisdiction, setSelectedJurisdiction] = useState('todas'); // 'todas' | 'Formosa' | 'Chaco' | 'Santiago del Estero'

    // Filtrado del organigrama
    const nivelesFiltrados = useMemo(() => {
        return organigramaSEJ.niveles
            .filter((nivel) => selectedLevel === 'todos' || nivel.id === selectedLevel || (selectedLevel === 'profesionales' && (nivel.id === 'profesionales' || nivel.id === 'especialistas')))
            .map((nivel) => {
                const miembrosFiltrados = nivel.miembros.filter((m) => {
                    const matchArea = selectedArea === 'todas' || m.area === selectedArea;
                    const matchJurisdiction = selectedJurisdiction === 'todas' || m.sede.includes(selectedJurisdiction);
                    return matchArea && matchJurisdiction;
                });
                return {
                    ...nivel,
                    miembros: miembrosFiltrados
                };
            })
            .filter((nivel) => nivel.miembros.length > 0);
    }, [selectedLevel, selectedArea, selectedJurisdiction]);

    return (
        <PublicLayout auth={auth}>
            <Head title="Quiénes Somos y Organigrama - SEJ Consultora" />

            {/* Hero Section (Fiel a la Página 4 del PDF) */}
            <section className="bg-sej-primary text-white pt-16 pb-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        
                        <div className="lg:col-span-7 space-y-6">
                            <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30">
                                Sobre Nosotros
                            </span>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                                Liderando con <span className="text-sej-accent">Integridad</span> y Visión Estratégica.
                            </h1>
                            <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
                                En SEJ Consultora, transformamos la complejidad económica y jurídica en seguridad operativa para nuestros clientes desde hace más de dos décadas.
                            </p>
                            <div className="flex flex-wrap items-center gap-4 pt-2">
                                <Link href="/contacto" className="btn-primary">
                                    Hablar con un Socio
                                </Link>
                                <Link href="/servicios" className="btn-outline-white">
                                    Nuestras Especialidades
                                </Link>
                            </div>
                        </div>

                        {/* Imagen Hero */}
                        <div className="lg:col-span-5 relative">
                            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20">
                                <img 
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?fit=crop&w=800&h=600&q=80" 
                                    alt="Equipo Directivo SEJ" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* RF-4.1: Nuestra Misión, Visión y Reseña Histórica */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                        
                        {/* Imagen Ilustrativa */}
                        <div className="lg:col-span-5">
                            <div className="relative">
                                <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                                    <img 
                                        src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?fit=crop&w=600&h=800&q=80" 
                                        alt="Socios Fundadores" 
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="absolute -bottom-6 -right-6 bg-sej-accent text-white p-6 rounded-2xl shadow-xl max-w-xs hidden sm:block">
                                    <span className="text-2xl font-extrabold block">20+ Años</span>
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
                </div>
            </section>

            {/* RF-4.1: Valores que nos Definen (Principios Funcionales) */}
            <section className="py-20 bg-sej-surface border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="badge-gold mb-2">Principios Funcionales</span>
                        <h2 className="text-3xl font-extrabold text-sej-primary mt-1">
                            Valores que nos Definen
                        </h2>
                        <p className="mt-3 text-sm text-gray-600">
                            Nuestra cultura corporativa se basa en pilares innegociables que guían cada decisión, dictamen y auditoría técnica.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {consultoraInfo.valores.map((val, idx) => (
                            <div key={idx} className="card-sej text-center p-8 hover:-translate-y-1 transition duration-300">
                                <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 text-sej-accent flex items-center justify-center mb-6 shadow-sm">
                                    {val.titulo === 'Honestidad' && (
                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    )}
                                    {val.titulo === 'Excelencia' && (
                                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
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
                        ))}
                    </div>
                </div>
            </section>

            {/* Instituciones que Confían en SEJ (Fiel al PDF) */}
            <section className="py-16 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block mb-8">
                        Cuentas Atendidas &bull; Confianza Corporativa
                    </span>
                    <h3 className="text-2xl font-extrabold text-sej-primary mb-10">
                        Instituciones que Confían en SEJ
                    </h3>
                    <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 opacity-60">
                        {consultoraInfo.instituciones.map((inst, i) => (
                            <div key={i} className="text-gray-600 font-extrabold tracking-widest text-sm hover:opacity-100 hover:text-sej-primary transition">
                                {inst.nombre}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ============================================================== */}
            {/* RF-4.2: ORGANIGRAMA INTERACTIVO DE LA CONSULTORA              */}
            {/* ============================================================== */}
            <section className="py-24 bg-sej-surface">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    
                    {/* Encabezado */}
                    <div className="text-center max-w-3xl mx-auto mb-12">
                        <span className="badge-blue mb-2">Estructura Organizacional</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold text-sej-primary mt-1">
                            Organigrama y Cuadro de Autoridades
                        </h2>
                        <p className="mt-3 text-sm sm:text-base text-gray-600">
                            Explore de manera interactiva la estructura jerárquica de la consultora, desglosada por niveles de mando, áreas especializadas y sedes operativas.
                        </p>
                    </div>

                    {/* Controles de Filtros Interactivos (RF-4.2) */}
                    <div className="bg-white rounded-2xl shadow-card p-6 border border-gray-100 mb-12 space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            
                            {/* Filtro por Nivel Jerárquico */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                                    Nivel Jerárquico
                                </label>
                                <select 
                                    value={selectedLevel}
                                    onChange={(e) => setSelectedLevel(e.target.value)}
                                    className="w-full rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight text-gray-700"
                                >
                                    <option value="todos">Todos los Niveles</option>
                                    <option value="directorio">Directorio Ejecutivo (Socios)</option>
                                    <option value="mandos_medios">Directores de Área y Sedes</option>
                                    <option value="profesionales">Profesionales Senior y Consultores</option>
                                </select>
                            </div>

                            {/* Filtro por Área de Práctica */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                                    Área Especializada
                                </label>
                                <select 
                                    value={selectedArea}
                                    onChange={(e) => setSelectedArea(e.target.value)}
                                    className="w-full rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight text-gray-700"
                                >
                                    <option value="todas">Todas las Áreas</option>
                                    <option value="Seguridad Jurídica">Seguridad Jurídica</option>
                                    <option value="Auditoría Económica">Auditoría Económica</option>
                                    <option value="Consultoría Estratégica">Consultoría Estratégica</option>
                                </select>
                            </div>

                            {/* Filtro por Jurisdicción / Sede */}
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">
                                    Jurisdicción Operativa
                                </label>
                                <select 
                                    value={selectedJurisdiction}
                                    onChange={(e) => setSelectedJurisdiction(e.target.value)}
                                    className="w-full rounded-xl border-gray-200 text-sm focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight text-gray-700"
                                >
                                    <option value="todas">Todas las Jurisdicciones</option>
                                    <option value="Formosa">Sede Formosa (Central)</option>
                                    <option value="Chaco">Sede Chaco</option>
                                    <option value="Santiago del Estero">Sede Santiago del Estero</option>
                                </select>
                            </div>

                        </div>

                        {/* Reset de Filtros si hay alguno activo */}
                        {(selectedLevel !== 'todos' || selectedArea !== 'todas' || selectedJurisdiction !== 'todas') && (
                            <div className="flex justify-between items-center pt-3 border-t border-gray-100 text-xs text-gray-500">
                                <span>Filtros activos aplicados al organigrama</span>
                                <button 
                                    onClick={() => { setSelectedLevel('todos'); setSelectedArea('todas'); setSelectedJurisdiction('todas'); }}
                                    className="text-sej-highlight font-bold hover:underline"
                                >
                                    Restablecer Filtros
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Representación Jerárquica del Organigrama */}
                    {nivelesFiltrados.length === 0 ? (
                        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                            <p className="text-gray-500 text-sm">No se encontraron miembros en el organigrama para los filtros aplicados.</p>
                        </div>
                    ) : (
                        <div className="space-y-12">
                            {nivelesFiltrados.map((nivel) => (
                                <div key={nivel.id} className="relative">
                                    
                                    {/* Cabecera del Nivel */}
                                    <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 pb-3">
                                        <div>
                                            <h3 className="text-xl font-bold text-sej-primary flex items-center gap-2">
                                                <span className="w-3 h-3 rounded-full bg-sej-accent inline-block"></span>
                                                {nivel.nombre}
                                            </h3>
                                            <p className="text-xs text-gray-500 mt-0.5">{nivel.descripcion}</p>
                                        </div>
                                        <span className="text-xs font-semibold text-gray-400 bg-gray-100 px-3 py-1 rounded-full">
                                            {nivel.miembros.length} Autoridades
                                        </span>
                                    </div>

                                    {/* Grid de Miembros del Nivel */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {nivel.miembros.map((miembro, i) => (
                                            <div 
                                                key={i} 
                                                className="card-sej p-6 flex flex-col justify-between hover:border-sej-accent/40 transition-all duration-300"
                                            >
                                                <div>
                                                    <div className="flex items-start gap-4 mb-4">
                                                        <img 
                                                            src={miembro.foto} 
                                                            alt={miembro.nombre} 
                                                            className="w-16 h-16 rounded-xl object-cover shadow-md border-2 border-white flex-shrink-0"
                                                        />
                                                        <div>
                                                            <span className="badge-gold text-[10px] py-0.5 px-2 mb-1">
                                                                {miembro.rolJerarquico}
                                                            </span>
                                                            <h4 className="text-base font-bold text-sej-primary leading-tight">
                                                                {miembro.nombre}
                                                            </h4>
                                                            <p className="text-xs text-gray-500 font-medium mt-0.5">
                                                                {miembro.cargo}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-lg mb-4">
                                                        {miembro.credenciales}
                                                    </p>
                                                </div>

                                                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                                                    <span className="font-semibold text-sej-primary flex items-center gap-1">
                                                        <svg className="w-3.5 h-3.5 text-sej-highlight" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                                        </svg>
                                                        {miembro.area}
                                                    </span>
                                                    <span className="text-gray-400">
                                                        📍 {miembro.sede}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                </div>
                            ))}
                        </div>
                    )}

                </div>
            </section>

            {/* Banner CTA Final (Fiel a la Página 4 del PDF) */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="cta-dark-box bg-sej-primary text-white rounded-3xl p-10 md:p-14 text-center shadow-2xl relative overflow-hidden">
                        <div className="relative z-10 space-y-5">
                            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                                ¿Listo para asegurar el futuro de su organización?
                            </h2>
                            <p className="text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
                                Agende una consulta preliminar con uno de nuestros asesores senior y descubra cómo podemos fortalecer sus activos económicos y su blindaje jurídico.
                            </p>
                            <div className="pt-4">
                                <Link href="/contacto" className="btn-primary">
                                    Solicitar Diagnóstico
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
