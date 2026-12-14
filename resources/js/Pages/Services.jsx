import { useState, useMemo, useEffect } from 'react';
import { Head, Link } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import {
    Briefcase,
    CheckCircle2,
    Clock,
    FileText,
    ListChecks,
    Mail,
    MapPin,
    Phone,
    ShieldCheck,
    Users,
    X,
} from 'lucide-react';

const CATEGORIAS_BASE = [
    'Asesoría Legal',
    'Consultoría Económica',
    'Seguridad y Compliance',
    'Auditoría y Riesgos',
];

const obtenerIniciales = (nombreCompleto = '') => {
    const partes = nombreCompleto.trim().split(/\s+/).filter(Boolean);
    if (partes.length === 0) return 'PR';
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
    return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
};

const obtenerListaServicios = (prof) => {
    if (Array.isArray(prof?.servicios_lista) && prof.servicios_lista.length > 0) {
        return prof.servicios_lista;
    }
    const raw = prof?.servicios_ofrecidos || '';
    if (!raw.trim()) return [];
    return raw
        .split('\n')
        .map((linea) => linea.replace(/^[•\-*]\s*/, '').trim())
        .filter(Boolean);
};

const obtenerExperienciasValidas = (prof) => {
    const lista = prof?.experiencia_cronologica;
    if (!Array.isArray(lista)) return [];
    return lista
        .map((item) => {
            if (typeof item === 'string') {
                return { periodo: '', cargo: item, institucion: '', detalle: '' };
            }
            return {
                periodo: item?.periodo ?? '',
                cargo: item?.cargo ?? '',
                institucion: item?.institucion ?? '',
                detalle: item?.detalle ?? '',
            };
        })
        .filter(
            (item) =>
                item.periodo.trim() ||
                item.cargo.trim() ||
                item.institucion.trim() ||
                item.detalle.trim()
        );
};

export default function Services({
    auth,
    profesionales = [],
    profesionalesPublicos = [],
    areasDisponibles = [],
}) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedAreas, setSelectedAreas] = useState([]);
    const [selectedSedes, setSelectedSedes] = useState([]);
    const [tabFilter, setTabFilter] = useState('todos'); // 'todos' | 'destacados'
    const [selectedProfesional, setSelectedProfesional] = useState(null);
    const [heroLoaded, setHeroLoaded] = useState(false);

    // Lista real de profesionales provenientes únicamente de la base de datos
    const directorioReal = useMemo(() => {
        const origen =
            Array.isArray(profesionales) && profesionales.length > 0
                ? profesionales
                : Array.isArray(profesionalesPublicos)
                    ? profesionalesPublicos
                    : [];

        return origen.filter((p) => p && p.activo !== false);
    }, [profesionales, profesionalesPublicos]);

    // Áreas tomadas del catálogo de áreas activas creadas en el sistema
    const areasUnicas = useMemo(() => {
        const desdeCatalogo = Array.isArray(areasDisponibles)
            ? areasDisponibles
                .map((a) => (typeof a === 'string' ? a : a?.nombre || '').trim())
                .filter(Boolean)
            : [];

        if (desdeCatalogo.length > 0) {
            return [...new Set(desdeCatalogo)];
        }

        const desdePerfiles = directorioReal
            .map((p) => (p.area || p.category || '').trim())
            .filter(Boolean);

        return desdePerfiles.length > 0 ? [...new Set(desdePerfiles)] : CATEGORIAS_BASE;
    }, [areasDisponibles, directorioReal]);

    // Sedes únicas extraídas dinámicamente de los profesionales cargados
    const sedesUnicas = useMemo(() => {
        const desdePerfiles = directorioReal
            .map((p) => (p.sede || '').trim())
            .filter(Boolean);

        return [...new Set(desdePerfiles)];
    }, [directorioReal]);

    // Sincronizar búsqueda inicial si viene de la URL y activar animación de entrada
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const search = params.get('search');
        const area = params.get('area');
        if (search) setSearchTerm(search);
        if (area) {
            const areaTrim = area.trim();
            if (areasUnicas.includes(areaTrim)) {
                setSelectedAreas([areaTrim]);
            } else {
                setSearchTerm(areaTrim);
            }
        }

        const frame = requestAnimationFrame(() => setHeroLoaded(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    // Cerrar modal con Escape
    useEffect(() => {
        if (!selectedProfesional) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setSelectedProfesional(null);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedProfesional]);

    const toggleArea = (area) => {
        setSelectedAreas((prev) =>
            prev.includes(area) ? prev.filter((item) => item !== area) : [...prev, area]
        );
    };

    const toggleSede = (sede) => {
        setSelectedSedes((prev) =>
            prev.includes(sede) ? prev.filter((item) => item !== sede) : [...prev, sede]
        );
    };

    // Filtrado combinado en tiempo real (Buscador AND Áreas AND Sedes AND Tab)
    const filteredProfesionales = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return directorioReal.filter((esp) => {
            const nombreCompleto = (esp.name || '').toLowerCase();
            const nombre = (esp.nombre || '').toLowerCase();
            const apellido = (esp.apellido || '').toLowerCase();
            const rol = (esp.role || '').toLowerCase();
            const areaValor = (esp.area || esp.category || '').trim();
            const areaLower = areaValor.toLowerCase();
            const sedeValor = (esp.sede || '').trim();
            const sedeLower = sedeValor.toLowerCase();
            const bio = (esp.descripcion || esp.shortBio || '').toLowerCase();
            const servicios = (esp.servicios_ofrecidos || '').toLowerCase();

            const matchesSearch =
                !query ||
                nombreCompleto.includes(query) ||
                nombre.includes(query) ||
                apellido.includes(query) ||
                rol.includes(query) ||
                areaLower.includes(query) ||
                sedeLower.includes(query) ||
                bio.includes(query) ||
                servicios.includes(query);

            const matchesArea =
                selectedAreas.length === 0 ||
                selectedAreas.some((a) => a.trim().toLowerCase() === areaLower);

            const matchesSede =
                selectedSedes.length === 0 || selectedSedes.includes(sedeValor);

            const matchesTab = tabFilter === 'destacados' ? esp.destacado !== false : true;

            return matchesSearch && matchesArea && matchesSede && matchesTab;
        });
    }, [directorioReal, searchTerm, selectedAreas, selectedSedes, tabFilter]);

    const hayFiltrosActivos =
        Boolean(searchTerm.trim()) ||
        selectedAreas.length > 0 ||
        selectedSedes.length > 0 ||
        tabFilter !== 'todos';

    const limpiarFiltros = () => {
        setSearchTerm('');
        setSelectedAreas([]);
        setSelectedSedes([]);
        setTabFilter('todos');
    };

    return (
        <PublicLayout auth={auth}>
            <Head title="Servicios y Profesionales - SEJ Consultora" />

            {/* Header del Directorio */}
            <section className="bg-sej-primary pt-12 pb-20 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-grid-pattern-dark opacity-15 pointer-events-none"></div>
                <div
                    className="absolute -top-24 left-1/2 -translate-x-1/2 w-[640px] h-[320px] rounded-full pointer-events-none opacity-25 blur-3xl"
                    style={{
                        background:
                            'radial-gradient(circle, rgba(201, 161, 68, 0.45) 0%, rgba(10, 35, 66, 0) 70%)',
                    }}
                ></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div
                        className={`transition-all duration-700 ease-out delay-75 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                            }`}
                    >
                        <span className="badge-gold bg-white/10 text-sej-accent border-sej-accent/30 mb-3">
                            Directorio Profesional
                        </span>
                    </div>
                    <h1
                        className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mt-2 mb-4 max-w-4xl mx-auto leading-tight transition-all duration-700 ease-out delay-150 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                            }`}
                    >
                        Nuestros Profesionales en{' '}
                        <span className="text-sej-accent">Seguridad Económica y Jurídica</span>
                    </h1>
                    <p
                        className={`text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed transition-all duration-700 ease-out delay-200 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                            }`}
                    >
                        Conozca a nuestros profesionales. Ofrecemos soluciones integrales en seguridad, económia y jurídica con los más altos estándares éticos.
                    </p>
                </div>
            </section>

            {/* Buscador Interactivo Flotante Principal */}
            <div
                className={`-mt-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 transition-all duration-700 ease-out delay-300 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                    }`}
            >
                <div className="bg-white rounded-2xl shadow-card border border-gray-100 p-6 md:p-7">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                        }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <div className="flex items-center gap-2 flex-grow">
                            <div className="relative flex-grow">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                        />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    placeholder="Buscar..."
                                    className="w-full pl-12 pr-10 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-amber-400/50 focus:border-sej-primary text-sm text-gray-800 placeholder-gray-400 transition-all duration-200"
                                />
                                {searchTerm && (
                                    <Tooltip text="Limpiar texto de búsqueda." position="top" className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                        <button
                                            type="button"
                                            onClick={() => setSearchTerm('')}
                                            className="text-xs text-gray-400 hover:text-sej-primary font-bold"
                                        >
                                            ✕
                                        </button>
                                    </Tooltip>
                                )}
                            </div>
                            <IconoAyuda
                                text="Busque profesionales escribiendo su nombre, área técnica, sede provincial o servicio ofrecido."
                                position="top"
                            />
                        </div>
                        <Tooltip text="Desplazarse hacia el directorio filtrado de profesionales." position="top">
                            <button
                                type="button"
                                onClick={() => {
                                    const el = document.getElementById('directorio-profesionales');
                                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="bg-sej-primary text-white border border-amber-400/30 hover:bg-slate-800 hover:border-amber-400 hover:text-amber-300 font-semibold px-8 py-3.5 rounded-xl hover:-translate-y-0.5 transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap text-sm cursor-pointer active:scale-95"
                            >
                                Buscar Profesional
                            </button>
                        </Tooltip>
                    </form>

                    {/* Categorías frecuentes en formato Pills interactivos sincronizados con Áreas */}
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                        <span className="font-semibold text-gray-400 mr-1">Categorías frecuentes:</span>
                        {areasUnicas.slice(0, 5).map((cat) => {
                            const active = selectedAreas.includes(cat);
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => toggleArea(cat)}
                                    className={`px-3 py-1 rounded-full border font-medium transition-all duration-200 cursor-pointer active:scale-95 ${active
                                        ? 'bg-sej-primary text-amber-300 border-amber-400/60 shadow-sm font-semibold'
                                        : 'bg-slate-50 text-sej-primary border-gray-200 hover:border-amber-400 hover:bg-amber-50/50'
                                        }`}
                                >
                                    {cat}
                                </button>
                            );
                        })}
                        {hayFiltrosActivos && (
                            <button
                                type="button"
                                onClick={limpiarFiltros}
                                className="px-3 py-1 rounded-full border border-red-200 bg-red-50/60 text-red-600 font-semibold hover:bg-red-100/70 transition-all duration-200 active:scale-95 cursor-pointer"
                            >
                                Restablecer filtros
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Layout Principal: Sidebar + Grid */}
            <section id="directorio-profesionales" className="py-12 bg-sej-surface relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* SIDEBAR IZQUIERDA (Filtros por Áreas y Sedes + Garantía) */}
                        <div className="lg:col-span-4 space-y-6">
                            {/* Card de Filtros Combinados */}
                            <ScrollReveal className="bg-white rounded-2xl shadow-card p-6 border border-gray-100 space-y-5 transition-all duration-300 hover:shadow-lg hover:border-amber-400/30">
                                {/* Cabecera General del Panel de Filtros */}
                                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                                    <span className="text-xs font-extrabold text-sej-primary uppercase tracking-wider">
                                        Filtros de Búsqueda
                                    </span>
                                    <button
                                        type="button"
                                        onClick={limpiarFiltros}
                                        disabled={!hayFiltrosActivos}
                                        className={`text-xs font-semibold transition-colors duration-200 ${hayFiltrosActivos
                                            ? 'text-sej-accent hover:text-sej-primary cursor-pointer'
                                            : 'text-gray-300 cursor-default'
                                            }`}
                                    >
                                        Restablecer filtros
                                    </button>
                                </div>

                                {/* BLOQUE 1: SEDES */}
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Sedes
                                        </label>
                                        {selectedSedes.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => setSelectedSedes([])}
                                                className="text-xs font-semibold text-sej-accent hover:text-sej-primary transition-colors duration-200 cursor-pointer"
                                            >
                                                Limpiar
                                            </button>
                                        )}
                                    </div>

                                    {sedesUnicas.length === 0 ? (
                                        <p className="text-xs text-gray-400 italic px-1">
                                            Sin sedes asociadas aún
                                        </p>
                                    ) : (
                                        <div className="space-y-1.5">
                                            {sedesUnicas.map((sede, idx) => {
                                                const isSelected = selectedSedes.includes(sede);
                                                return (
                                                    <label
                                                        key={idx}
                                                        className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm cursor-pointer transition-all duration-200 select-none ${isSelected
                                                            ? 'bg-amber-50/70 text-sej-primary font-semibold border border-amber-400/40'
                                                            : 'text-gray-700 hover:text-sej-primary hover:bg-gray-50 border border-transparent'
                                                            }`}
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={isSelected}
                                                            onChange={() => toggleSede(sede)}
                                                            className="rounded border-gray-300 text-sej-primary focus:ring-sej-primary h-4 w-4 transition-all duration-200"
                                                        />
                                                        <span className="leading-snug">{sede}</span>
                                                    </label>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>

                                {/* BLOQUE 2: ÁREAS */}
                                <div className="pt-5 border-t border-gray-100 space-y-3">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                            Áreas
                                        </label>
                                        {selectedAreas.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() => setSelectedAreas([])}
                                                className="text-xs font-semibold text-sej-accent hover:text-sej-primary transition-colors duration-200 cursor-pointer"
                                            >
                                                Limpiar
                                            </button>
                                        )}
                                    </div>

                                    <div className="space-y-1.5">
                                        {areasUnicas.map((area, idx) => {
                                            const isSelected = selectedAreas.includes(area);
                                            return (
                                                <label
                                                    key={idx}
                                                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-sm cursor-pointer transition-all duration-200 select-none ${isSelected
                                                        ? 'bg-amber-50/70 text-sej-primary font-semibold border border-amber-400/40'
                                                        : 'text-gray-700 hover:text-sej-primary hover:bg-gray-50 border border-transparent'
                                                        }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={isSelected}
                                                        onChange={() => toggleArea(area)}
                                                        className="rounded border-gray-300 text-sej-primary focus:ring-sej-primary h-4 w-4 transition-all duration-200"
                                                    />
                                                    <span className="leading-snug">{area}</span>
                                                </label>
                                            );
                                        })}
                                    </div>
                                </div>
                            </ScrollReveal>

                            {/* Card "Garantía SEJ" */}
                            <ScrollReveal
                                delay={120}
                                className="bg-sej-primary text-white rounded-2xl shadow-card p-6 relative overflow-hidden border border-amber-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-7 h-7 rounded-full bg-sej-accent/20 flex items-center justify-center">
                                        <svg
                                            className="w-4 h-4 text-sej-accent"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                                            />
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

                        {/* COLUMNA DERECHA: GRID DE PROFESIONALES REALES */}
                        <ScrollReveal delay={100} className="lg:col-span-8 space-y-6">
                            {/* Barra superior de pestañas y contador */}
                            <div className="bg-white rounded-2xl shadow-sm p-4 border border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                                <div>
                                    <h3 className="text-lg font-bold text-sej-primary">
                                        Expertos Disponibles
                                    </h3>
                                    <p className="text-xs text-gray-500">
                                        Mostrando {filteredProfesionales.length}{' '}
                                        {filteredProfesionales.length === 1
                                            ? 'profesional registrado'
                                            : 'profesionales registrados'}
                                    </p>
                                </div>

                                <div className="flex bg-gray-100 p-1 rounded-xl text-xs font-semibold">
                                    <button
                                        type="button"
                                        onClick={() => setTabFilter('todos')}
                                        className={`px-4 py-1.5 rounded-lg transition-all duration-200 ${tabFilter === 'todos'
                                            ? 'bg-sej-primary text-amber-300 shadow-sm'
                                            : 'text-gray-600 hover:text-sej-primary'
                                            }`}
                                    >
                                        Todos
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setTabFilter('destacados')}
                                        className={`px-4 py-1.5 rounded-lg transition-all duration-200 ${tabFilter === 'destacados'
                                            ? 'bg-sej-primary text-amber-300 shadow-sm'
                                            : 'text-gray-600 hover:text-sej-primary'
                                            }`}
                                    >
                                        Destacados
                                    </button>
                                </div>
                            </div>

                            {/* Grid de Tarjetas Reales o Estado Vacío Elegante */}
                            {filteredProfesionales.length === 0 ? (
                                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-xs animate-fadeIn space-y-4">
                                    <div className="w-14 h-14 rounded-2xl bg-[#0B192C]/5 text-[#0B192C] flex items-center justify-center mx-auto border border-[#0B192C]/10">
                                        <Users className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1.5">
                                        <h4 className="text-base font-bold text-sej-primary">
                                            Aún no hay profesionales registrados en esta categoría
                                        </h4>
                                        <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                                            Los perfiles profesionales cargados y activados desde el módulo «Mi Perfil Profesional» aparecerán automáticamente en este directorio.
                                        </p>
                                    </div>
                                    {hayFiltrosActivos && (
                                        <button
                                            type="button"
                                            onClick={limpiarFiltros}
                                            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-sej-primary text-white text-xs font-semibold hover:bg-slate-800 transition-all shadow-sm cursor-pointer"
                                        >
                                            Limpiar filtros
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <div
                                    key={`${selectedAreas.join(',')}-${selectedSedes.join(',')}-${tabFilter}-${searchTerm}`}
                                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                                >
                                    {filteredProfesionales.map((esp, idx) => {
                                        const listaServicios = obtenerListaServicios(esp);
                                        const experiencias = obtenerExperienciasValidas(esp);

                                        return (
                                            <div
                                                key={esp.id ?? idx}
                                                style={{
                                                    animationDelay: `${idx * 75}ms`,
                                                    animationFillMode: 'both',
                                                }}
                                                className="card-sej p-6 flex flex-col items-center text-center justify-between group hover:-translate-y-1.5 hover:shadow-xl hover:border-amber-400/50 transition-all duration-300 ease-out animate-fadeIn"
                                            >
                                                {/* Foto de Perfil con fallback de iniciales */}
                                                <div className="relative mb-4">
                                                    {esp.image ? (
                                                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-amber-400/25 ring-4 ring-gray-50 group-hover:border-amber-400 group-hover:ring-amber-400/20 shadow-md transition-all duration-300">
                                                            <img
                                                                src={esp.image}
                                                                alt={esp.name}
                                                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                                                            />
                                                        </div>
                                                    ) : (
                                                        <div className="w-24 h-24 rounded-full bg-[#0B192C] text-white flex flex-col items-center justify-center border-2 border-amber-400/30 ring-4 ring-gray-50 group-hover:border-amber-400 group-hover:ring-amber-400/20 shadow-md transition-all duration-300">
                                                            <span className="text-xl font-extrabold tracking-wider">
                                                                {obtenerIniciales(esp.name)}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Datos Principales */}
                                                <h4 className="text-base font-bold text-sej-primary leading-tight mb-1">
                                                    {esp.name || 'Profesional SEJ'}
                                                </h4>
                                                <p className="text-xs font-semibold text-sej-accent mb-2">
                                                    {esp.area || esp.role || 'Consultoría Integral'}
                                                </p>
                                                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">
                                                    {esp.descripcion && esp.descripcion.trim()
                                                        ? esp.descripcion
                                                        : 'Profesional integrante del cuerpo consultivo de SEJ Consultora.'}
                                                </p>

                                                {/* Sede */}
                                                {esp.sede && (
                                                    <p className="text-[11px] font-medium text-slate-500 flex items-center justify-center gap-1 mb-2">
                                                        <MapPin className="w-3.5 h-3.5 text-[#0B192C] shrink-0" />
                                                        <span className="truncate max-w-[200px]">
                                                            {esp.sede}
                                                        </span>
                                                    </p>
                                                )}

                                                {/* Tags de Servicios */}
                                                {listaServicios.length > 0 && (
                                                    <div className="flex flex-wrap justify-center gap-1 mb-3">
                                                        {listaServicios.slice(0, 2).map((srv, sIdx) => (
                                                            <span
                                                                key={sIdx}
                                                                className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md truncate max-w-[180px]"
                                                            >
                                                                {srv}
                                                            </span>
                                                        ))}
                                                        {listaServicios.length > 2 && (
                                                            <span className="text-[10px] font-semibold text-slate-400">
                                                                +{listaServicios.length - 2}
                                                            </span>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Indicador de verificación y trayectoria */}
                                                <div className="w-full flex items-center justify-center gap-2 py-2 border-y border-gray-100 text-[11px] text-gray-500 mb-5">
                                                    <ShieldCheck className="w-3.5 h-3.5 text-[#0B192C]" />
                                                    <span className="font-semibold text-slate-700">
                                                        {experiencias.length > 0
                                                            ? `${experiencias.length} ${experiencias.length === 1
                                                                ? 'antecedente cargado'
                                                                : 'antecedentes cargados'
                                                            }`
                                                            : 'Credencial Verificada'}
                                                    </span>
                                                </div>

                                                {/* Botones de Acción */}
                                                <div className="w-full grid grid-cols-2 gap-2 mt-auto">
                                                    <button
                                                        type="button"
                                                        onClick={() => setSelectedProfesional(esp)}
                                                        className="w-full py-2 px-2 text-xs font-semibold border border-gray-300 rounded-lg text-sej-primary hover:bg-gray-50 transition cursor-pointer"
                                                    >
                                                        Ver perfil
                                                    </button>
                                                    <Link
                                                        href={`/contacto?profesional_id=${encodeURIComponent(
                                                            esp.user_id ?? ''
                                                        )}&profesional=${encodeURIComponent(
                                                            esp.name || ''
                                                        )}&area=${encodeURIComponent(esp.area || '')}`}
                                                        className="w-full py-2 px-2 text-xs font-semibold bg-sej-primary text-white rounded-lg hover:bg-opacity-90 transition text-center"
                                                    >
                                                        Contactar
                                                    </Link>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Bottom CTA: ¿No encuentra lo que busca? */}
            <section className="py-20 bg-white border-t border-gray-100">
                <ScrollReveal className="max-w-4xl mx-auto px-4 text-center space-y-5">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-sej-primary">
                        ¿No encuentra lo que busca?
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Nuestro equipo de coordinación puede ayudarle a seleccionar el perfil que mejor se adapte a sus necesidades específicas.
                    </p>
                    <div className="pt-4 flex justify-center">
                        <div className="relative max-w-2xl bg-amber-50/80 border border-sej-accent/35 rounded-2xl px-6 py-5 shadow-card text-left sm:text-center">
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
                                <div className="w-11 h-11 rounded-full bg-sej-primary text-sej-accent flex items-center justify-center shrink-0 shadow-sm">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div className="space-y-1.5">
                                    <p className="text-sm sm:text-base text-sej-primary leading-relaxed font-medium">
                                        Para un asesoramiento más personalizado, presentarse en las oficinas ubicada en{' '}
                                        <span className="font-bold">Padre Patiño 1179</span> en estos horarios de atención al público:{' '}
                                        <span className="inline-flex items-center gap-1 font-bold text-sej-primary bg-white/90 border border-sej-accent/30 px-2.5 py-0.5 rounded-full text-xs sm:text-sm align-middle mt-1 sm:mt-0">
                                            <Clock className="w-3.5 h-3.5 text-sej-accent shrink-0" />
                                            Lunes a Jueves de 9:00 a 11:00
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </section>

            {/* ============================================================== */}
            {/* MODAL DE DETALLE DEL PROFESIONAL (Mismo diseño institucional   */}
            {/* que la Vista Previa del Perfil Público)                        */}
            {/* ============================================================== */}
            <div
                onClick={(e) => {
                    if (e.target === e.currentTarget) setSelectedProfesional(null);
                }}
                className={`fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ease-in-out ${selectedProfesional
                    ? 'opacity-100 pointer-events-auto visible'
                    : 'opacity-0 pointer-events-none invisible'
                    }`}
                aria-hidden={!selectedProfesional}
            >
                {selectedProfesional && (
                    <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden my-auto transition-all duration-300 ease-out">
                        {/* Encabezado Superior en Azul Marino Institucional */}
                        <div className="bg-[#0B192C] px-6 py-4 flex items-center justify-between border-b border-amber-500/25">
                            <div className="flex items-center gap-2.5">
                                <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
                                <span className="text-xs font-bold tracking-[0.18em] uppercase text-amber-400">
                                    PERFIL PROFESIONAL • SEJ CONSULTORA
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={() => setSelectedProfesional(null)}
                                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                                aria-label="Cerrar perfil"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Contenido del Modal */}
                        <div className="p-6 sm:p-8 max-h-[82vh] overflow-y-auto space-y-6 bg-slate-50/50">
                            {/* Cabecera del Profesional */}
                            <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center sm:items-start justify-between gap-6">
                                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                                    {selectedProfesional.image ? (
                                        <img
                                            src={selectedProfesional.image}
                                            alt={selectedProfesional.name}
                                            className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-[#0B192C]/30 ring-4 ring-[#0B192C]/10 shadow-md shrink-0"
                                        />
                                    ) : (
                                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0B192C] text-white flex flex-col items-center justify-center border-2 border-[#0B192C]/30 ring-4 ring-[#0B192C]/10 shadow-md shrink-0">
                                            <span className="text-2xl font-extrabold tracking-wider">
                                                {obtenerIniciales(selectedProfesional.name)}
                                            </span>
                                        </div>
                                    )}

                                    <div className="space-y-2 pt-1">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0B192C]/5 text-[#0B192C] border border-[#0B192C]/20">
                                            <ShieldCheck className="w-3.5 h-3.5 text-[#0B192C]" />
                                            PROFESIONAL SEJ CONSULTORA
                                        </span>

                                        <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                                            {selectedProfesional.name || 'Sin información cargada aún'}
                                        </h3>

                                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-slate-600 font-medium">
                                            <span className="inline-flex items-center gap-1 text-slate-600">
                                                <Briefcase className="w-3.5 h-3.5 text-[#0B192C]" />
                                                {selectedProfesional.area || 'Consultoría Jurídica y Económica'}
                                            </span>
                                            <span className="text-slate-300">&bull;</span>
                                            <span className="inline-flex items-center gap-1 text-slate-600">
                                                <MapPin className="w-3.5 h-3.5 text-[#0B192C]" />
                                                {selectedProfesional.sede || 'Sede Institucional SEJ'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="shrink-0">
                                    <Link
                                        href={`/contacto?profesional_id=${encodeURIComponent(
                                            selectedProfesional.user_id ?? ''
                                        )}&profesional=${encodeURIComponent(
                                            selectedProfesional.name || ''
                                        )}&area=${encodeURIComponent(selectedProfesional.area || '')}`}
                                        className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all whitespace-nowrap"
                                    >
                                        Contactar Profesional
                                    </Link>
                                </div>
                            </div>

                            {/* Tarjetas de Contacto Directo */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-[#0B192C]/5 border border-[#0B192C]/15 text-[#0B192C] flex items-center justify-center shrink-0">
                                        <Phone className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            Teléfono Directo
                                        </span>
                                        {selectedProfesional.telefono &&
                                            selectedProfesional.telefono.trim() ? (
                                            <a
                                                href={`tel:${selectedProfesional.telefono}`}
                                                className="text-sm font-bold text-slate-800 hover:text-[#0B192C] truncate block"
                                            >
                                                {selectedProfesional.telefono}
                                            </a>
                                        ) : (
                                            <span className="text-xs text-slate-400 italic">
                                                Sin información cargada aún
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
                                    <div className="w-10 h-10 rounded-xl bg-[#0B192C]/5 border border-[#0B192C]/15 text-[#0B192C] flex items-center justify-center shrink-0">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    <div className="min-w-0">
                                        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                            Correo Corporativo
                                        </span>
                                        {selectedProfesional.email &&
                                            selectedProfesional.email.trim() ? (
                                            <a
                                                href={`mailto:${selectedProfesional.email}`}
                                                className="text-sm font-bold text-slate-800 hover:text-[#0B192C] truncate block"
                                            >
                                                {selectedProfesional.email}
                                            </a>
                                        ) : (
                                            <span className="text-xs text-slate-400 italic">
                                                Sin información cargada aún
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Cuerpo en 2 Columnas (lg:grid-cols-3) */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                                {/* Columna Izquierda (2/3): Sobre mí + Experiencia Profesional */}
                                <div className="lg:col-span-2 space-y-6">
                                    {/* Sobre mí */}
                                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-3">
                                        <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                            <FileText className="w-4 h-4 text-[#0B192C]" />
                                            <span>Sobre mí</span>
                                        </h4>
                                        {selectedProfesional.descripcion &&
                                            selectedProfesional.descripcion.trim() ? (
                                            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                                                {selectedProfesional.descripcion}
                                            </p>
                                        ) : (
                                            <p className="text-xs text-slate-400 italic">
                                                Sin información cargada aún
                                            </p>
                                        )}
                                    </div>

                                    {/* Experiencia Profesional */}
                                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
                                        <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                            <Briefcase className="w-4 h-4 text-[#0B192C]" />
                                            <span>Experiencia Profesional</span>
                                        </h4>

                                        {obtenerExperienciasValidas(selectedProfesional).length >
                                            0 ? (
                                            <div className="space-y-4">
                                                {obtenerExperienciasValidas(
                                                    selectedProfesional
                                                ).map((exp, idx) => (
                                                    <div
                                                        key={idx}
                                                        className="relative pl-4 border-l-2 border-[#0B192C] space-y-1"
                                                    >
                                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                                            <h5 className="text-sm font-bold text-slate-900">
                                                                {exp.cargo?.trim() ||
                                                                    'Cargo no especificado'}
                                                            </h5>
                                                            {exp.periodo?.trim() && (
                                                                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0B192C]/5 text-[#0B192C] border border-[#0B192C]/20">
                                                                    {exp.periodo}
                                                                </span>
                                                            )}
                                                        </div>
                                                        {exp.institucion?.trim() && (
                                                            <p className="text-xs font-semibold text-slate-500">
                                                                {exp.institucion}
                                                            </p>
                                                        )}
                                                        {exp.detalle?.trim() && (
                                                            <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                                                                {exp.detalle}
                                                            </p>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-xs text-slate-400 italic">
                                                Sin información cargada aún
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {/* Columna Derecha (1/3): Servicios que ofrece */}
                                <div className="lg:col-span-1">
                                    <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
                                        <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                            <ListChecks className="w-4 h-4 text-amber-600" />
                                            <span>Servicios que ofrece</span>
                                        </h4>

                                        {obtenerListaServicios(selectedProfesional).length > 0 ? (
                                            <ul className="space-y-2.5">
                                                {obtenerListaServicios(
                                                    selectedProfesional
                                                ).map((servicio, idx) => (
                                                    <li
                                                        key={idx}
                                                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-snug"
                                                    >
                                                        <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                                        <span>{servicio}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        ) : (
                                            <p className="text-xs text-slate-400 italic">
                                                Sin información cargada aún
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </PublicLayout>
    );
}
