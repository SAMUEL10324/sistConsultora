import { useState, useMemo, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { 
    especialistasDirectorio, 
    areasDeServicio 
} from '@/data/consultoraData';

export default function Services({ auth }) {
    // Parámetros de URL para filtros iniciales si existen
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [tabFilter, setTabFilter] = useState('todos'); // 'todos' | 'destacados'
    const [selectedSpecialist, setSelectedSpecialist] = useState(null); // Para modal de Detalle (Pág. 3 PDF)

    // Sincronizar búsqueda inicial si viene de la URL
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const search = params.get('search');
        const area = params.get('area');
        if (search) setSearchTerm(search);
        if (area) setSearchTerm(area);
    }, []);

    // Categorías disponibles
    const categorias = [
        'Asesoría Legal',
        'Consultoría Económica',
        'Seguridad y Compliance',
        'Auditoría y Riesgos'
    ];

    // Filtrado de especialistas
    const filteredEspecialistas = useMemo(() => {
        return especialistasDirectorio.filter((esp) => {
            const matchesSearch = 
                esp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                esp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                esp.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
                esp.shortBio.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = selectedCategory ? esp.category === selectedCategory : true;
            const matchesTab = tabFilter === 'destacados' ? esp.destacado : true;

            return matchesSearch && matchesCategory && matchesTab;
        });
    }, [searchTerm, selectedCategory, tabFilter]);

    return (
        <PublicLayout auth={auth}>
            <Head title="Servicios y Especialistas - SEJ Consultora" />

            {/* Header del Directorio (Fiel a la Página 2 del PDF) */}
            <section className="bg-sej-primary pt-20 pb-28 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-10 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30 mb-3">
                        Directorio Profesional
                    </span>
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2 mb-4">
                        Servicios y Especialistas
                    </h1>
                    <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                        Navegue por nuestra red de profesionales de élite. Ofrecemos soluciones integrales en seguridad económica y jurídica con los más altos estándares éticos.
                    </p>
                </div>
            </section>

            {/* Buscador Interactivo Flotante Principal (Movido desde Inicio a Servicios y Especialistas) */}
            <div className="-mt-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
                <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 md:p-8">
                    <form onSubmit={(e) => { e.preventDefault(); }} className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-grow">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input 
                                type="text" 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Buscar especialistas por área o categoría..." 
                                className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight text-sm text-gray-800 placeholder-gray-400 transition"
                            />
                            {searchTerm && (
                                <button
                                    type="button"
                                    onClick={() => setSearchTerm('')}
                                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs text-gray-400 hover:text-sej-primary font-bold"
                                    title="Borrar texto"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                        <button 
                            type="button" 
                            onClick={() => {
                                const el = document.getElementById('directorio-especialistas');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="bg-sej-highlight hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl transition shadow-md whitespace-nowrap text-sm cursor-pointer"
                        >
                            Buscar Especialista
                        </button>
                    </form>

                    {/* Categorías frecuentes */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                        <span className="font-semibold text-gray-400">Categorías frecuentes:</span>
                        <button 
                            type="button"
                            onClick={() => setSearchTerm('Derecho Mercantil')}
                            className={`font-medium hover:text-sej-highlight transition cursor-pointer ${
                                searchTerm === 'Derecho Mercantil' ? 'text-sej-highlight font-bold underline' : 'text-sej-primary underline'
                            }`}
                        >
                            Derecho Mercantil
                        </button>
                        <span className="text-gray-300">&bull;</span>
                        <button 
                            type="button"
                            onClick={() => setSearchTerm('Auditoría')}
                            className={`font-medium hover:text-sej-highlight transition cursor-pointer ${
                                searchTerm === 'Auditoría' ? 'text-sej-highlight font-bold underline' : 'text-sej-primary underline'
                            }`}
                        >
                            Auditoría Fiscal
                        </button>
                        <span className="text-gray-300">&bull;</span>
                        <button 
                            type="button"
                            onClick={() => setSearchTerm('Consultoría Estratégica')}
                            className={`font-medium hover:text-sej-highlight transition cursor-pointer ${
                                searchTerm === 'Consultoría Estratégica' ? 'text-sej-highlight font-bold underline' : 'text-sej-primary underline'
                            }`}
                        >
                            Consultoría Estratégica
                        </button>
                        {searchTerm && (
                            <>
                                <span className="text-gray-300">&bull;</span>
                                <button 
                                    type="button"
                                    onClick={() => setSearchTerm('')}
                                    className="text-red-500 font-semibold hover:underline"
                                >
                                    Restablecer búsqueda
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Layout Principal: Sidebar + Grid (Fiel a la Página 2 del PDF) */}
            <section id="directorio-especialistas" className="py-16 bg-sej-surface relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        
                        {/* SIDEBAR IZQUIERDA (Filtros y Garantía) */}
                        <div className="lg:col-span-4 space-y-6">
                            
                            {/* Card de Filtros */}
                            <div className="bg-white rounded-2xl shadow-card p-6 border border-gray-100 space-y-4">
                                <div className="flex justify-between items-center mb-1">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        Categorías
                                    </label>
                                    {selectedCategory && (
                                        <button 
                                            onClick={() => setSelectedCategory('')}
                                            className="text-xs text-sej-highlight hover:underline"
                                        >
                                            Todas
                                        </button>
                                    )}
                                </div>

                                    <div className="space-y-2.5">
                                        {categorias.map((cat, idx) => (
                                            <label 
                                                key={idx} 
                                                className="flex items-center gap-3 text-sm text-gray-700 cursor-pointer hover:text-sej-primary transition select-none"
                                            >
                                                <input 
                                                    type="checkbox"
                                                    checked={selectedCategory === cat}
                                                    onChange={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                                                    className="rounded border-gray-300 text-sej-primary focus:ring-sej-primary h-4 w-4"
                                                />
                                                <span>{cat}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                            {/* Card "Garantía SEJ" (Fiel al PDF) */}
                            <div className="bg-sej-primary text-white rounded-2xl shadow-card p-6 relative overflow-hidden">
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-7 h-7 rounded-full bg-sej-accent/20 flex items-center justify-center">
                                        <svg className="w-4 h-4 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                        </svg>
                                    </div>
                                    <h4 className="font-extrabold text-base tracking-tight text-white">
                                        Garantía SEJ
                                    </h4>
                                </div>
                                <p className="text-xs text-gray-300 leading-relaxed mb-4">
                                    Todos nuestros especialistas pasan por un riguroso proceso de validación de credenciales colegiadas y ética profesional.
                                </p>
                                <Link 
                                    href="/nosotros" 
                                    className="text-xs font-semibold text-sej-accent hover:text-white inline-flex items-center gap-1 transition"
                                >
                                    Saber más &rarr;
                                </Link>
                            </div>

                        </div>

                        {/* COLUMNA DERECHA: GRID DE ESPECIALISTAS */}
                        <div className="lg:col-span-8 space-y-6">
                            
                            {/* Barra superior de pestañas y contador */}
                            <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div>
                                    <h3 className="text-lg font-bold text-sej-primary">
                                        Expertos Disponibles
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        Mostrando {filteredEspecialistas.length} especialistas altamente cualificados
                                    </p>
                                </div>

                                <div className="flex bg-gray-100 p-1 rounded-xl text-xs font-semibold">
                                    <button 
                                        onClick={() => setTabFilter('todos')}
                                        className={`px-4 py-1.5 rounded-lg transition ${
                                            tabFilter === 'todos' ? 'bg-white text-sej-primary shadow-sm' : 'text-gray-600 hover:text-sej-primary'
                                        }`}
                                    >
                                        Todos
                                    </button>
                                    <button 
                                        onClick={() => setTabFilter('destacados')}
                                        className={`px-4 py-1.5 rounded-lg transition ${
                                            tabFilter === 'destacados' ? 'bg-white text-sej-primary shadow-sm' : 'text-gray-600 hover:text-sej-primary'
                                        }`}
                                    >
                                        Destacados
                                    </button>
                                </div>
                            </div>

                            {/* Grid de Tarjetas (Fiel al PDF) */}
                            {filteredEspecialistas.length === 0 ? (
                                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                                    <p className="text-gray-500 text-sm">No se encontraron especialistas para los filtros seleccionados.</p>
                                    <button 
                                        onClick={() => { setSearchTerm(''); setSelectedCategory(''); setTabFilter('todos'); }}
                                        className="mt-4 text-xs font-bold text-sej-highlight hover:underline"
                                    >
                                        Restablecer todos los filtros
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {filteredEspecialistas.map((esp) => (
                                        <div 
                                            key={esp.id} 
                                            className="card-sej p-6 flex flex-col items-center text-center justify-between hover:-translate-y-1 transition-all duration-300"
                                        >
                                            {/* Foto de Perfil */}
                                            <div className="relative mb-4">
                                                <img 
                                                    src={esp.image} 
                                                    alt={esp.name} 
                                                    className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 shadow-md"
                                                />
                                                {esp.destacado && (
                                                    <span 
                                                        className="absolute bottom-0 right-0 w-6 h-6 bg-sej-accent text-white rounded-full flex items-center justify-center text-xs shadow" 
                                                        title="Especialista Senior Destacado"
                                                    >
                                                        ★
                                                    </span>
                                                )}
                                            </div>

                                            {/* Datos Principales */}
                                            <h4 className="text-base font-bold text-sej-primary leading-tight mb-1">
                                                {esp.name}
                                            </h4>
                                            <p className="text-xs font-semibold text-sej-accent mb-2">
                                                {esp.role}
                                            </p>
                                            <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">
                                                {esp.shortBio}
                                            </p>

                                            {/* Ficha métrica breve */}
                                            <div className="w-full flex items-center justify-center gap-3 py-2 border-y border-gray-100 text-xs text-gray-500 mb-5">
                                                <span className="flex items-center gap-1">
                                                    <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {esp.experience}
                                                </span>
                                                <span>&bull;</span>
                                                <span className="text-amber-500 font-bold flex items-center gap-0.5">
                                                    ★ {esp.rating}
                                                </span>
                                            </div>

                                            {/* Botones de Acción (Fiel al PDF) */}
                                            <div className="w-full grid grid-cols-2 gap-2 mt-auto">
                                                <button 
                                                    onClick={() => setSelectedSpecialist(esp)}
                                                    className="w-full py-2 px-2 text-xs font-semibold border border-gray-300 rounded-lg text-sej-primary hover:bg-gray-50 transition"
                                                >
                                                    Ver perfil
                                                </button>
                                                <Link 
                                                    href="/contacto" 
                                                    className="w-full py-2 px-2 text-xs font-semibold bg-sej-primary text-white rounded-lg hover:bg-opacity-90 transition text-center"
                                                >
                                                    Contactar
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Paginador / Estado inferior */}
                            <div className="text-center pt-8">
                                <p className="text-xs text-gray-500 mb-3">Mostrando el primer nivel de nuestra red corporativa</p>
                                <button 
                                    type="button"
                                    onClick={() => alert('Todos los especialistas principales del cuerpo institucional están visibles actualmente.')}
                                    className="px-6 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 transition"
                                >
                                    Cargar más especialistas
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA: ¿No encuentra lo que busca? (Fiel a la Página 2 del PDF) */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-sej-primary">
                        ¿No encuentra lo que busca?
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Nuestro equipo de coordinación puede ayudarle a seleccionar el perfil que mejor se adapte a sus necesidades específicas de consultoría económica o defensa jurídica.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                        <Link href="/contacto" className="btn-primary">
                            Asesoramiento Personalizado
                        </Link>
                        <Link href="/nosotros" className="btn-outline">
                            Ver Organigrama y Equipo
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============================================================== */}
            {/* MODAL DETALLE DE ESPECIALISTA (Fiel a la Página 3 del PDF)     */}
            {/* ============================================================== */}
            {selectedSpecialist && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-sej-primary/70 backdrop-blur-sm flex justify-center items-start p-4 sm:p-6 lg:p-8 animate-fadeIn">
                    <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden my-6 border border-gray-100 relative">
                        
                        {/* Barra Superior con Botón Volver */}
                        <div className="bg-sej-surface border-b border-gray-100 px-6 py-4 flex items-center justify-between">
                            <button 
                                onClick={() => setSelectedSpecialist(null)}
                                className="inline-flex items-center gap-2 text-sm font-semibold text-sej-primary hover:text-sej-highlight transition cursor-pointer"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Volver al Directorio de Especialistas
                            </button>

                            <button 
                                onClick={() => setSelectedSpecialist(null)}
                                className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-gray-600 transition"
                            >
                                &times;
                            </button>
                        </div>

                        {/* Contenido en 2 Columnas (Fiel a la Página 3 del PDF) */}
                        <div className="p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                            
                            {/* COLUMNA IZQUIERDA: Tarjeta Personal del Especialista */}
                            <div className="lg:col-span-4 space-y-6">
                                <div className="card-sej p-6 text-center border border-gray-100">
                                    <img 
                                        src={selectedSpecialist.image} 
                                        alt={selectedSpecialist.name} 
                                        className="w-32 h-32 rounded-2xl mx-auto object-cover mb-4 shadow-md border-2 border-sej-accent/30"
                                    />
                                    <h3 className="text-xl font-extrabold text-sej-primary leading-tight">
                                        {selectedSpecialist.name}
                                    </h3>
                                    <p className="text-xs font-semibold text-sej-accent mt-1 mb-3">
                                        {selectedSpecialist.role}
                                    </p>

                                    <div className="flex justify-center gap-2 mb-6">
                                        <span className="badge-blue text-[10px]">Verificado</span>
                                        <span className="badge-gold text-[10px]">Especialista Senior</span>
                                    </div>

                                    {/* Ficha técnica lateral */}
                                    <div className="text-left space-y-4 pt-4 border-t border-gray-100 text-xs">
                                        <div>
                                            <span className="font-bold text-gray-400 block uppercase tracking-wider text-[10px]">Disponibilidad</span>
                                            <span className="font-semibold text-gray-700">{selectedSpecialist.disponibilidad}</span>
                                        </div>
                                        <div>
                                            <span className="font-bold text-gray-400 block uppercase tracking-wider text-[10px]">Años de práctica</span>
                                            <span className="font-semibold text-gray-700">{selectedSpecialist.experience} de trayectoria</span>
                                        </div>
                                        <div>
                                            <span className="font-bold text-gray-400 block uppercase tracking-wider text-[10px]">Idiomas</span>
                                            <span className="font-semibold text-gray-700">{selectedSpecialist.idiomas}</span>
                                        </div>
                                    </div>

                                    {/* Botones de Acción */}
                                    <div className="space-y-3 pt-6">
                                        <Link 
                                            href="/contacto" 
                                            className="w-full bg-sej-primary text-white font-bold py-3 rounded-xl hover:bg-opacity-95 transition shadow block text-center text-sm"
                                        >
                                            Agendar Consulta
                                        </Link>
                                        <a 
                                            href="#linkedin" 
                                            className="w-full border border-gray-300 text-gray-700 font-semibold py-2.5 rounded-xl hover:bg-gray-50 transition block text-center text-xs"
                                        >
                                            Ver perfil LinkedIn
                                        </a>
                                    </div>

                                    {/* Estado en vivo */}
                                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-emerald-600 font-medium">
                                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                        <span>{selectedSpecialist.estado} &bull; {selectedSpecialist.tiempoRespuesta}</span>
                                    </div>
                                </div>
                            </div>

                            {/* COLUMNA DERECHA: Bio, Trayectoria, Servicios y Testimonios */}
                            <div className="lg:col-span-8 space-y-8">
                                
                                {/* Sobre el Especialista */}
                                <div>
                                    <span className="badge-blue text-[10px] mb-2">Sobre el Especialista</span>
                                    <h2 className="text-2xl font-bold text-sej-primary mt-1 mb-3">
                                        {selectedSpecialist.sobreTitulo}
                                    </h2>
                                    <p className="text-sm text-gray-600 leading-relaxed">
                                        {selectedSpecialist.sobreTexto}
                                    </p>
                                </div>

                                {/* Estadísticas del especialista */}
                                <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-sej-surface border border-gray-100 text-center">
                                    {selectedSpecialist.stats?.map((st, i) => (
                                        <div key={i}>
                                            <div className="text-2xl font-extrabold text-sej-highlight">{st.valor}</div>
                                            <div className="text-[11px] font-semibold text-gray-500">{st.etiqueta}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Trayectoria Profesional (Timeline) */}
                                <div>
                                    <h4 className="text-sm font-bold text-sej-primary uppercase tracking-wider mb-4 border-l-2 border-sej-accent pl-3">
                                        Trayectoria Profesional
                                    </h4>
                                    <div className="space-y-4">
                                        {selectedSpecialist.trayectoria?.map((tray, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-gray-100 bg-white">
                                                <div className="flex justify-between items-center text-xs mb-1">
                                                    <span className="font-bold text-sej-highlight">{tray.periodo}</span>
                                                    <span className="text-gray-400 font-medium">{tray.entidad}</span>
                                                </div>
                                                <h5 className="font-bold text-sej-primary text-sm mb-1">{tray.cargo}</h5>
                                                <p className="text-xs text-gray-600">{tray.descripcion}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Servicios Especializados */}
                                <div>
                                    <h4 className="text-sm font-bold text-sej-primary uppercase tracking-wider mb-4 border-l-2 border-sej-accent pl-3">
                                        Servicios Especializados
                                    </h4>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {selectedSpecialist.serviciosEspecializados?.map((srv, i) => (
                                            <div key={i} className="p-4 rounded-xl border border-gray-100 bg-sej-surface">
                                                <h5 className="font-bold text-sej-primary text-xs mb-1 flex items-center gap-1.5">
                                                    <span className="text-sej-accent">&bull;</span> {srv.titulo}
                                                </h5>
                                                <p className="text-xs text-gray-600">{srv.descripcion}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Testimonios del Especialista */}
                                {selectedSpecialist.testimoniosEspecialista && (
                                    <div>
                                        <h4 className="text-sm font-bold text-sej-primary uppercase tracking-wider mb-4 border-l-2 border-sej-accent pl-3">
                                            Testimonios
                                        </h4>
                                        <div className="space-y-3">
                                            {selectedSpecialist.testimoniosEspecialista.map((test, i) => (
                                                <div key={i} className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 text-xs italic text-gray-700">
                                                    “{test.cita}”
                                                    <div className="mt-2 not-italic font-bold text-sej-primary flex items-center justify-between">
                                                        <span>{test.autor}</span>
                                                        <span className="text-gray-400 font-normal">{test.cargo}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* CTA Card inferior del perfil */}
                                <div className="bg-sej-primary text-white p-6 rounded-2xl text-center space-y-3 shadow-lg">
                                    <h4 className="text-base font-extrabold">
                                        Asegure su futuro económico con {selectedSpecialist.name}
                                    </h4>
                                    <p className="text-xs text-gray-300 max-w-md mx-auto">
                                        Agende hoy mismo una consulta estratégica inicial y comience a construir un marco de seguridad jurídica total.
                                    </p>
                                    <div className="pt-2 flex justify-center gap-3">
                                        <Link href="/contacto" className="btn-primary text-xs py-2 px-5">
                                            Agendar Cita Ahora
                                        </Link>
                                        <button 
                                            onClick={() => setSelectedSpecialist(null)}
                                            className="btn-outline-white text-xs py-2 px-5"
                                        >
                                            Explorar otros expertos
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            )}
        </PublicLayout>
    );
}
