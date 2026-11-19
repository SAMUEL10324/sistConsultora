import { useState, useMemo, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import { 
    profesionalesDirectorio, 
    areasDeServicio 
} from '@/data/consultoraData';
import ModalDetalleProfesional from '@/Components/ModalDetalleProfesional';

export default function Services({ auth, profesionalesPublicos = [] }) {
    // Parámetros de URL para filtros iniciales si existen
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [tabFilter, setTabFilter] = useState('todos'); // 'todos' | 'destacados'
    const [selectedProfesional, setSelectedProfesional] = useState(null); // Para modal de Detalle (Pág. 3 PDF)
    const [heroLoaded, setHeroLoaded] = useState(false);

    // Sincronizar búsqueda inicial si viene de la URL y activar animación de entrada
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const search = params.get('search');
        const area = params.get('area');
        if (search) setSearchTerm(search);
        if (area) setSearchTerm(area);

        const frame = requestAnimationFrame(() => setHeroLoaded(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    // Categorías disponibles
    const categorias = [
        'Asesoría Legal',
        'Consultoría Económica',
        'Seguridad y Compliance',
        'Auditoría y Riesgos'
    ];

    // Directorio unificado filtrando únicamente perfiles públicos activos (activo !== false)
    const directorioActivos = useMemo(() => {
        const desdeBd = Array.isArray(profesionalesPublicos)
            ? profesionalesPublicos.filter((p) => p && p.activo !== false)
            : [];
        const estaticos = profesionalesDirectorio.filter((p) => p && p.activo !== false);
        return [...desdeBd, ...estaticos];
    }, [profesionalesPublicos]);

    // Filtrado de profesionales
    const filteredProfesionales = useMemo(() => {
        return directorioActivos.filter((esp) => {
            const matchesSearch = 
                (esp.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (esp.role || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (esp.area || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
                (esp.shortBio || '').toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = selectedCategory ? esp.category === selectedCategory : true;
            const matchesTab = tabFilter === 'destacados' ? esp.destacado : true;

            return matchesSearch && matchesCategory && matchesTab;
        });
    }, [directorioActivos, searchTerm, selectedCategory, tabFilter]);

    return (
        <PublicLayout auth={auth}>
            <Head title="Servicios y Profesionales - SEJ Consultora" />

            {/* Header del Directorio (Fiel a la Página 2 del PDF) */}
            <section className="bg-sej-primary pt-12 pb-20 text-white relative overflow-hidden">
                {/* Trama geométrica y resplandor radial dorado sutil */}
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none"></div>
                <div
                    className="absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[320px] rounded-full pointer-events-none opacity-25 blur-3xl"
                    style={{ background: 'radial-gradient(circle, rgba(201, 161, 68, 0.45) 0%, rgba(10, 35, 66, 0) 70%)' }}
                ></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div
                        className={`transition-all duration-700 ease-out delay-75 ${
                            heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                    >
                        <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30 mb-3">
                            Directorio Profesional
                        </span>
                    </div>
                    <h1
                        className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-2 mb-4 max-w-4xl mx-auto leading-tight transition-all duration-700 ease-out delay-150 ${
                            heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                    >
                        Nuestros Especialistas en <span className="text-sej-accent">Seguridad Económica y Jurídica</span>
                    </h1>
                    <p
                        className={`text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed transition-all duration-700 ease-out delay-200 ${
                            heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                        }`}
                    >
                        Navegue por nuestra red de profesionales de élite. Ofrecemos soluciones integrales en seguridad económica y jurídica con los más altos estándares éticos.
                    </p>
                </div>
            </section>

            {/* Buscador Interactivo Flotante Principal (Movido desde Inicio a Servicios y Especialistas) */}
            <div
                className={`-mt-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 transition-all duration-700 ease-out delay-300 ${
                    heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
            >
                <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 md:p-7">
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
                                placeholder="Buscar profesionales por área o categoría..." 
                                className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-400/50 focus:border-sej-primary text-sm text-gray-800 placeholder-gray-400 transition-all duration-200"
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
                                const el = document.getElementById('directorio-profesionales') || document.getElementById('directorio-especialistas');
                                if (el) el.scrollIntoView({ behavior: 'smooth' });
                            }}
                            className="bg-sej-primary text-white border border-amber-400/30 hover:bg-slate-800 hover:border-amber-400 hover:text-amber-300 font-semibold px-8 py-3.5 rounded-xl hover:-translate-y-0.5 transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap text-sm cursor-pointer active:scale-95"
                        >
                            Buscar Profesional
                        </button>
                    </form>

                    {/* Categorías frecuentes en formato Pills interactivos */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                        <span className="font-semibold text-gray-400 mr-1">Categorías frecuentes:</span>
                        {[
                            { label: 'Derecho Mercantil', query: 'Derecho Mercantil' },
                            { label: 'Auditoría Fiscal', query: 'Auditoría' },
                            { label: 'Consultoría Estratégica', query: 'Consultoría Estratégica' },
                        ].map((item) => {
                            const active = searchTerm === item.query;
                            return (
                                <button
                                    key={item.label}
                                    type="button"
                                    onClick={() => setSearchTerm(active ? '' : item.query)}
                                    className={`px-3 py-1 rounded-full border font-medium transition-all duration-200 cursor-pointer active:scale-95 ${
                                        active
                                            ? 'bg-sej-primary text-amber-300 border-amber-400/60 shadow-sm font-semibold'
                                            : 'bg-slate-50 text-sej-primary border-gray-200 hover:border-amber-400 hover:bg-amber-50/50'
                                    }`}
                                >
                                    {item.label}
                                </button>
                            );
                        })}
                        {searchTerm && (
                            <button 
                                type="button"
                                onClick={() => setSearchTerm('')}
                                className="px-3 py-1 rounded-full border border-red-200 bg-red-50/60 text-red-600 font-semibold hover:bg-red-100/70 transition-all duration-200 active:scale-95"
                            >
                                Restablecer búsqueda
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Layout Principal: Sidebar + Grid (Fiel a la Página 2 del PDF) */}
            <section id="directorio-profesionales" className="py-12 bg-sej-surface relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        
                        {/* SIDEBAR IZQUIERDA (Filtros y Garantía) */}
                        <div className="lg:col-span-4 space-y-6">
                            
                            {/* Card de Filtros */}
                            <ScrollReveal className="bg-white rounded-2xl shadow-card p-6 border border-gray-100 space-y-4 transition-all duration-300 hover:shadow-lg hover:border-amber-400/30">
                                <div className="flex justify-between items-center mb-1">
                                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                        Categorías
                                    </label>
                                    {selectedCategory && (
                                        <button 
                                            onClick={() => setSelectedCategory('')}
                                            className="text-xs font-semibold text-sej-accent hover:text-sej-primary transition-colors duration-200"
                                        >
                                            Todas
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-2">
                                    {categorias.map((cat, idx) => {
                                        const isSelected = selectedCategory === cat;
                                        return (
                                            <label 
                                                key={idx} 
                                                className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm cursor-pointer transition-all duration-200 select-none ${
                                                    isSelected
                                                        ? 'bg-amber-50/70 text-sej-primary font-semibold border border-amber-400/40'
                                                        : 'text-gray-700 hover:text-sej-primary hover:bg-gray-50 border border-transparent'
                                                }`}
                                            >
                                                <input 
                                                    type="checkbox"
                                                    checked={isSelected}
                                                    onChange={() => setSelectedCategory(isSelected ? '' : cat)}
                                                    className="rounded border-gray-300 text-sej-primary focus:ring-sej-primary h-4 w-4 transition-all duration-200"
                                                />
                                                <span>{cat}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </ScrollReveal>

                            {/* Card "Garantía SEJ" (Fiel al PDF) */}
                            <ScrollReveal delay={120} className="bg-sej-primary text-white rounded-2xl shadow-card p-6 relative overflow-hidden border border-amber-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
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
                                    Todos nuestros profesionales pasan por un riguroso proceso de validación de credenciales colegiadas y ética profesional.
                                </p>
                                <Link 
                                    href="/nosotros" 
                                    className="text-xs font-semibold text-sej-accent hover:text-white inline-flex items-center gap-1 transition"
                                >
                                    Saber más &rarr;
                                </Link>
                            </ScrollReveal>

                        </div>

                        {/* COLUMNA DERECHA: GRID DE PROFESIONALES */}
                        <ScrollReveal delay={100} className="lg:col-span-8 space-y-6">
                            
                            {/* Barra superior de pestañas y contador */}
                            <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div>
                                    <h3 className="text-lg font-bold text-sej-primary">
                                        Expertos Disponibles
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        Mostrando {filteredProfesionales.length} profesionales altamente cualificados
                                    </p>
                                </div>

                                <div className="flex bg-gray-100 p-1 rounded-xl text-xs font-semibold">
                                    <button 
                                        onClick={() => setTabFilter('todos')}
                                        className={`px-4 py-1.5 rounded-lg transition-all duration-200 ${
                                            tabFilter === 'todos' ? 'bg-sej-primary text-amber-300 shadow-sm' : 'text-gray-600 hover:text-sej-primary'
                                        }`}
                                    >
                                        Todos
                                    </button>
                                    <button 
                                        onClick={() => setTabFilter('destacados')}
                                        className={`px-4 py-1.5 rounded-lg transition-all duration-200 ${
                                            tabFilter === 'destacados' ? 'bg-sej-primary text-amber-300 shadow-sm' : 'text-gray-600 hover:text-sej-primary'
                                        }`}
                                    >
                                        Destacados
                                    </button>
                                </div>
                            </div>

                            {/* Grid de Tarjetas (Fiel al PDF) con animación escalonada */}
                            {filteredProfesionales.length === 0 ? (
                                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 animate-fadeIn">
                                    <p className="text-gray-500 text-sm">No se encontraron profesionales para los filtros seleccionados.</p>
                                    <button 
                                        onClick={() => { setSearchTerm(''); setSelectedCategory(''); setTabFilter('todos'); }}
                                        className="mt-4 text-xs font-bold text-sej-highlight hover:underline"
                                    >
                                        Restablecer todos los filtros
                                    </button>
                                </div>
                            ) : (
                                <div
                                    key={`${selectedCategory}-${tabFilter}-${searchTerm}`}
                                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                                >
                                    {filteredProfesionales.map((esp, idx) => (
                                        <div 
                                            key={esp.id}
                                            style={{ animationDelay: `${idx * 75}ms`, animationFillMode: 'both' }}
                                            className="card-sej p-6 flex flex-col items-center text-center justify-between group hover:-translate-y-1.5 hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 ease-out animate-fadeIn"
                                        >
                                            {/* Foto de Perfil con anillo dorado al hacer hover y zoom sutil */}
                                            <div className="relative mb-4">
                                                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-amber-400/25 ring-4 ring-gray-50 group-hover:border-amber-400 group-hover:ring-amber-400/20 shadow-md transition-all duration-300">
                                                    <img 
                                                        src={esp.image} 
                                                        alt={esp.name} 
                                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                                                    />
                                                </div>
                                                {esp.destacado && (
                                                    <span 
                                                        className="absolute bottom-0 right-0 w-6 h-6 bg-sej-accent text-white rounded-full flex items-center justify-center text-xs shadow" 
                                                        title="Profesional Senior Destacado"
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

                                            {/* Sede y Tags de Especialidad */}
                                            {esp.sede && (
                                                <p className="text-[11px] font-medium text-slate-500 flex items-center justify-center gap-1 mb-2">
                                                    <svg className="w-3.5 h-3.5 text-blue-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    <span className="truncate max-w-[200px]">{esp.sede}</span>
                                                </p>
                                            )}

                                            {esp.tags && esp.tags.length > 0 && (
                                                <div className="flex flex-wrap justify-center gap-1 mb-3">
                                                    {esp.tags.slice(0, 2).map((t, idx) => (
                                                        <span key={idx} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md">
                                                            #{t}
                                                        </span>
                                                    ))}
                                                    {esp.tags.length > 2 && (
                                                        <span className="text-[10px] font-semibold text-slate-400">
                                                            +{esp.tags.length - 2}
                                                        </span>
                                                    )}
                                                </div>
                                            )}

                                            {/* Ficha métrica breve (respetando visibilidad) */}
                                            <div className="w-full flex items-center justify-center gap-3 py-2 border-y border-gray-100 text-xs text-gray-500 mb-5">
                                                {esp.visibilidad?.mostrarExperiencia !== false && (
                                                    <>
                                                        <span className="flex items-center gap-1">
                                                            <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            {esp.experience}
                                                        </span>
                                                        <span>&bull;</span>
                                                    </>
                                                )}
                                                <span className="text-amber-500 font-bold flex items-center gap-0.5">
                                                    ★ {esp.rating}
                                                </span>
                                            </div>

                                            {/* Botones de Acción (Fiel al PDF) */}
                                            <div className="w-full grid grid-cols-2 gap-2 mt-auto">
                                                <button 
                                                    onClick={() => setSelectedProfesional(esp)}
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
                                    onClick={() => alert('Todos los profesionales principales del cuerpo institucional están visibles actualmente.')}
                                    className="px-6 py-2.5 rounded-xl border border-gray-300 text-xs font-bold text-gray-700 hover:bg-gray-50 transition"
                                >
                                    Cargar más profesionales
                                </button>
                            </div>

                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Bottom CTA: ¿No encuentra lo que busca? (Fiel a la Página 2 del PDF) */}
            <section className="py-20 bg-white border-t border-gray-100">
                <ScrollReveal className="max-w-4xl mx-auto px-4 text-center space-y-5">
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
                </ScrollReveal>
            </section>

            {/* ============================================================== */}
            {/* MODAL DETALLE DE PROFESIONAL (RF-14 Modular Reutilizable)      */}
            {/* ============================================================== */}
            <ModalDetalleProfesional 
                profesional={selectedProfesional}
                isOpen={Boolean(selectedProfesional)}
                onClose={() => setSelectedProfesional(null)}
            />
        </PublicLayout>
    );
}
