import { useState, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Building, MapPin, Phone, Mail, Clock, Compass, ExternalLink } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import {
    guiaDeAtencion,
    areasDeServicio
} from '@/data/consultoraData';

// Corrección de los íconos por defecto de Leaflet para Vite/Webpack
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const customMarkerIcon = new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [28, 44],
    iconAnchor: [14, 44],
    popupAnchor: [1, -36],
    shadowSize: [44, 44],
});

// Coordenadas de contingencia para sedes que aún no tengan coordenadas guardadas
const PROVINCIA_FALLBACK_COORDS = {
    'buenos aires': { lat: -34.6037, lng: -58.3816 },
    'caba': { lat: -34.6037, lng: -58.3816 },
    'ciudad autónoma de buenos aires': { lat: -34.6037, lng: -58.3816 },
    'pilar': { lat: -34.4586, lng: -58.9142 },
    'córdoba': { lat: -31.4201, lng: -64.1888 },
    'cordoba': { lat: -31.4201, lng: -64.1888 },
    'santa fe': { lat: -32.9468, lng: -60.6393 },
    'rosario': { lat: -32.9468, lng: -60.6393 },
    'mendoza': { lat: -32.8895, lng: -68.8458 },
    'formosa': { lat: -26.1852, lng: -58.1756 },
    'chaco': { lat: -27.4514, lng: -58.9866 },
    'resistencia': { lat: -27.4514, lng: -58.9866 },
    'corrientes': { lat: -27.4698, lng: -58.8306 },
    'tucumán': { lat: -26.8241, lng: -65.2226 },
    'tucuman': { lat: -26.8241, lng: -65.2226 },
    'salta': { lat: -24.7821, lng: -65.4232 },
    'misiones': { lat: -27.3621, lng: -55.8966 },
    'posadas': { lat: -27.3621, lng: -55.8966 },
    'entre ríos': { lat: -31.7333, lng: -60.5333 },
    'entre rios': { lat: -31.7333, lng: -60.5333 },
    'neuquén': { lat: -38.9516, lng: -68.0591 },
    'neuquen': { lat: -38.9516, lng: -68.0591 }
};

function getCoordinatesForSede(s) {
    if (s.latitud != null && s.longitud != null && s.latitud !== '' && s.longitud !== '') {
        const lat = parseFloat(s.latitud);
        const lng = parseFloat(s.longitud);
        if (!isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0) {
            return [lat, lng];
        }
    }
    const provKey = (s.provincia || '').toLowerCase().trim();
    if (PROVINCIA_FALLBACK_COORDS[provKey]) {
        return [PROVINCIA_FALLBACK_COORDS[provKey].lat, PROVINCIA_FALLBACK_COORDS[provKey].lng];
    }
    return null;
}

/**
 * Subcomponente de Centrado y Vuelo Suave
 */
function MapController({ targetCenter, targetZoom }) {
    const map = useMap();

    useEffect(() => {
        // Forzar límites de zoom estrictos directamente en la instancia de Leaflet
        map.setMinZoom(3);
        map.setMaxZoom(18);

        // Delimitar al planisferio global sin permitir desplazamiento al vacío exterior
        const worldBounds = [
            [-85.051129, -180],
            [85.051129, 180]
        ];
        map.setMaxBounds(worldBounds);
        map.options.maxBoundsViscosity = 1.0;

        // Si el usuario tenía el mapa alejado al extremo (zoom 0, 1 o 2), restaurar de inmediato
        if (map.getZoom() < 3) {
            map.setView([-38.4161, -63.6167], 4);
        }

        // Listener activo para asegurar que no se aleje por debajo de 3 en ningún escenario
        const clampZoom = () => {
            if (map.getZoom() < 3) {
                map.setZoom(3);
            }
        };
        map.on('zoom', clampZoom);
        map.on('zoomend', clampZoom);

        const timer = setTimeout(() => {
            map.invalidateSize();
        }, 250);
        return () => {
            clearTimeout(timer);
            map.off('zoom', clampZoom);
            map.off('zoomend', clampZoom);
        };
    }, [map]);

    useEffect(() => {
        if (targetCenter && Array.isArray(targetCenter) && targetCenter.length === 2 && targetCenter[0] != null && targetCenter[1] != null) {
            map.flyTo(targetCenter, targetZoom || 13, {
                duration: 1.4,
                easeLinearity: 0.25,
            });
        }
    }, [targetCenter, targetZoom, map]);

    return null;
}

export default function Contact({ auth, sedes = [] }) {
    // Extraer provincias únicas de las sedes de la BD
    const provinciasUnicas = [...new Set(sedes.map(s => s.provincia).filter(Boolean))];

    // Provincia activa seleccionada
    const [selectedProvincia, setSelectedProvincia] = useState(provinciasUnicas.length > 0 ? provinciasUnicas[0] : '');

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

    // Filtrar sedes por la provincia activa
    const sedesFiltradas = sedes.filter(s => s.provincia === selectedProvincia);

    // Sede representativa para usar en el mensaje de éxito y CTAs inferiores
    const activeSedeParaCTAs = sedesFiltradas.length > 0 ? sedesFiltradas[0] : (sedes[0] || {});

    // Preparar sedes con coordenadas válidas para renderizar pines en el mapa
    const sedesConPines = sedes.map(s => ({
        ...s,
        coords: getCoordinatesForSede(s)
    })).filter(s => s.coords !== null);

    // Estado del mapa interactivo
    const [mapCenter, setMapCenter] = useState([-38.4161, -63.6167]);
    const [mapZoom, setMapZoom] = useState(4);
    const [activeMapSede, setActiveMapSede] = useState(null);

    // Sincronizar foco del mapa cuando cambia la provincia seleccionada
    useEffect(() => {
        if (selectedProvincia) {
            const match = sedesConPines.find(s => s.provincia === selectedProvincia);
            if (match && match.coords) {
                setMapCenter(match.coords);
                setMapZoom(13);
                setActiveMapSede(match);
            }
        }
    }, [selectedProvincia]);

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

                    {/* Breadcrumb y Encabezado */}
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

                        {/* COLUMNA IZQUIERDA: Formulario de Admisión */}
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
                                            Gracias por comunicarse con SEJ Consultora. Su caso ha sido asignado al equipo de triaje técnico para la sede de <strong>{activeSedeParaCTAs?.provincia || 'Central'}</strong>. Un especialista senior se comunicará a la brevedad.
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
                                                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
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
                                                    onChange={(e) => setFormData({ ...formData, apellidos: e.target.value })}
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
                                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                                                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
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
                                                onChange={(e) => setFormData({ ...formData, servicio: e.target.value })}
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
                                                onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                                                placeholder="Describa brevemente su situación para asignar al especialista adecuado..."
                                                className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                            ></textarea>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={enviando}
                                            className="w-full bg-sej-primary text-white font-bold py-4 px-6 rounded-xl hover:bg-opacity-95 transition shadow-md flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
                                        >
                                            <svg className="w-4 h-4 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                            </svg>
                                            {enviando ? 'Enviando...' : 'Enviar Consulta'}
                                        </button>

                                        <p className="text-[11px] text-gray-400 text-center leading-normal">
                                            Al hacer clic en "Enviar Consulta", acepta nuestra Política de Privacidad y el tratamiento de sus datos para fines profesionales.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* COLUMNA DERECHA: Sedes Provinciales Interactivas */}
                        <div className="lg:col-span-5 space-y-6">

                            {/* Selector de Sedes Provinciales */}
                            <div className="bg-white rounded-2xl shadow-card p-6 border border-gray-100">
                                <span className="badge-gold text-[10px] mb-2">
                                    Jurisdicciones en Argentina
                                </span>
                                <h3 className="text-lg font-bold text-sej-primary mb-3">
                                    Sedes Operativas
                                </h3>

                                {/* Tabs de Selección de Sede */}
                                <div className="inline-flex flex-wrap gap-2 bg-gray-100 p-1.5 rounded-xl mb-6">
                                    {provinciasUnicas.map((provincia, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setSelectedProvincia(provincia)}
                                            className={`py-2 px-2.5 rounded-lg text-xs font-bold transition text-center cursor-pointer ${selectedProvincia === provincia
                                                    ? 'bg-sej-primary text-white shadow-sm'
                                                    : 'text-gray-600 hover:text-sej-primary'
                                                }`}
                                        >
                                            {provincia}
                                        </button>
                                    ))}
                                </div>

                                {/* Fichas de las Sedes de la Provincia Seleccionada */}
                                <div className="space-y-6">
                                    {sedesFiltradas.map((sede) => (
                                        <div key={sede.id} className="space-y-4 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                                            {/* Nombre de la Sede */}
                                            <div className="flex items-start gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0 mt-0.5">
                                                    <Building className="w-4 h-4" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h4 className="font-bold text-sej-primary text-base">
                                                            {sede.nombre}
                                                        </h4>
                                                    </div>
                                                    <p className="text-xs text-gray-600 mt-0.5">Sede operativa de operaciones jurídicas y coordinación.</p>
                                                </div>
                                            </div>

                                            {/* Dirección */}
                                            <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <MapPin className="w-4 h-4" />
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Dirección</span>
                                                    <span className="text-gray-800 font-semibold">{sede.direccion}</span>
                                                    <span className="text-gray-500 block">{sede.provincia}{sede.pais ? `, ${sede.pais}` : ''}</span>
                                                </div>
                                            </div>

                                            {/* Teléfono Directo */}
                                            <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <Phone className="w-4 h-4" />
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Teléfono Directo</span>
                                                    <a href={`tel:${sede.telefono_contacto}`} className="text-sej-primary font-bold hover:text-sej-highlight transition block">
                                                        {sede.telefono_contacto || 'No disponible'}
                                                    </a>
                                                </div>
                                            </div>

                                            {/* Email */}
                                            <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <Mail className="w-4 h-4" />
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Email Institucional</span>
                                                    <a href={`mailto:${sede.email}`} className="text-sej-primary font-medium hover:text-sej-highlight transition block">
                                                        {sede.email || 'No disponible'}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    {sedesFiltradas.length === 0 && (
                                        <p className="text-sm text-gray-500 text-center py-4">No hay sedes registradas para esta provincia.</p>
                                    )}
                                </div>

                                {/* Botón inferior para explorar en el mapa interactivo */}
                                <div className="mt-6 pt-5 border-t border-gray-100">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const el = document.getElementById('mapa-sedes-contacto');
                                            if (el) el.scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        className="w-full py-2.5 px-4 rounded-xl border border-sej-primary/30 text-sej-primary hover:bg-sej-primary hover:text-white transition-all text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm group"
                                    >
                                        <MapPin className="w-3.5 h-3.5 text-sej-highlight group-hover:text-white transition-colors" />
                                        <span>Ver Mapa &darr;</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ============================================================== */}
                    {/* MAPA INTERACTIVO DE SEDES (Ubicado debajo del formulario)      */}
                    {/* ============================================================== */}
                    <div id="mapa-sedes-contacto" className="mt-14 scroll-mt-8">
                        <div className="card-sej p-6 sm:p-8 bg-white border border-gray-100 rounded-3xl shadow-card overflow-hidden">

                            {/* Encabezado del Mapa */}
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
                                <div>
                                    <span className="badge-gold text-[10px] mb-2 inline-flex items-center gap-1.5">
                                        <MapPin className="w-3 h-3 text-sej-accent" />
                                        Red Federal de Sedes
                                    </span>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-sej-primary tracking-tight">
                                        Nuestras Sedes en el Mapa
                                    </h3>
                                    <p className="text-xs sm:text-sm text-gray-500 mt-1 max-w-2xl leading-relaxed">
                                        Consulte visualmente la localización de nuestras oficinas en Argentina. Haga clic en cualquiera de los pines para conocer la dirección exacta, teléfonos y opciones de contacto directo.
                                    </p>
                                </div>

                                {/* Botones de Navegación Rápida por Sede */}
                                <div className="flex flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMapCenter([-38.4161, -63.6167]);
                                            setMapZoom(4);
                                            setActiveMapSede(null);
                                        }}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${mapZoom === 4
                                                ? 'bg-sej-primary text-white shadow-sm'
                                                : 'bg-gray-100 text-gray-600 hover:text-sej-primary hover:bg-gray-200'
                                            }`}
                                    >
                                        <Compass className="w-3.5 h-3.5" />
                                        Vista País
                                    </button>
                                    {sedesConPines.map((sede) => (
                                        <button
                                            key={sede.id}
                                            type="button"
                                            onClick={() => {
                                                setMapCenter(sede.coords);
                                                setMapZoom(14);
                                                setActiveMapSede(sede);
                                                if (sede.provincia) setSelectedProvincia(sede.provincia);
                                            }}
                                            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${activeMapSede?.id === sede.id
                                                    ? 'bg-sej-highlight text-white shadow-sm'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                                }`}
                                        >
                                            <MapPin className="w-3.5 h-3.5 text-sej-accent" />
                                            {sede.nombre}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Contenedor del Mapa Leaflet */}
                            <div className="h-[440px] sm:h-[500px] w-full rounded-2xl overflow-hidden border border-gray-200 shadow-inner relative z-0 bg-[#aad3df]">
                                <MapContainer
                                    key="mapa-contacto-sedes-v3"
                                    center={mapCenter}
                                    zoom={mapZoom}
                                    minZoom={3}
                                    maxZoom={18}
                                    maxBounds={[
                                        [-85.051129, -180],
                                        [85.051129, 180]
                                    ]}
                                    maxBoundsViscosity={1.0}
                                    scrollWheelZoom={false}
                                    style={{ backgroundColor: '#aad3df' }}
                                    className="h-full w-full"
                                >
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                        noWrap={true}
                                        minZoom={3}
                                        maxZoom={18}
                                        bounds={[
                                            [-85.051129, -180],
                                            [85.051129, 180]
                                        ]}
                                    />

                                    {/* Subcomponente animador flyTo */}
                                    <MapController targetCenter={mapCenter} targetZoom={mapZoom} />

                                    {/* Pines de todas las sedes registradas */}
                                    {sedesConPines.map((sede) => (
                                        <Marker
                                            key={sede.id}
                                            position={sede.coords}
                                            icon={customMarkerIcon}
                                            eventHandlers={{
                                                click: () => {
                                                    setActiveMapSede(sede);
                                                    if (sede.provincia) setSelectedProvincia(sede.provincia);
                                                }
                                            }}
                                        >
                                            <Popup>
                                                <div className="p-1 font-sans text-slate-800 max-w-[240px]">
                                                    {sede.imagen_url && (
                                                        <img
                                                            src={sede.imagen_url}
                                                            alt={sede.nombre}
                                                            className="w-full h-24 object-cover rounded-lg mb-2 border border-slate-100"
                                                        />
                                                    )}
                                                    <div className="flex items-center gap-1.5 mb-1">
                                                        <Building className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                                        <h5 className="font-bold text-[13px] text-slate-900 leading-tight">
                                                            {sede.nombre}
                                                        </h5>
                                                    </div>
                                                    <p className="text-[11px] text-slate-600 leading-snug">
                                                        {sede.direccion || 'Dirección central'}
                                                    </p>
                                                    <p className="text-[11px] text-slate-500 font-semibold mt-0.5">
                                                        {sede.provincia}{sede.pais ? `, ${sede.pais}` : ''}
                                                    </p>

                                                    <div className="mt-2 pt-2 border-t border-slate-100 space-y-1 text-[11px]">
                                                        {sede.telefono_contacto && (
                                                            <div className="flex items-center gap-1.5 text-slate-700">
                                                                <Phone className="w-3 h-3 text-emerald-600" />
                                                                <a href={`tel:${sede.telefono_contacto}`} className="hover:underline font-medium">
                                                                    {sede.telefono_contacto}
                                                                </a>
                                                            </div>
                                                        )}
                                                        {sede.email && (
                                                            <div className="flex items-center gap-1.5 text-slate-700">
                                                                <Mail className="w-3 h-3 text-blue-500" />
                                                                <a href={`mailto:${sede.email}`} className="hover:underline truncate max-w-[180px]">
                                                                    {sede.email}
                                                                </a>
                                                            </div>
                                                        )}
                                                    </div>

                                                    <a
                                                        href={`https://maps.google.com/?q=${encodeURIComponent((sede.direccion || sede.nombre) + ', ' + (sede.provincia || '') + ', Argentina')}`}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="mt-2.5 block text-center text-[10px] font-bold text-white bg-slate-900 hover:bg-slate-800 py-1.5 px-3 rounded-md transition shadow-sm"
                                                    >
                                                        Cómo Llegar (Google Maps) &rarr;
                                                    </a>
                                                </div>
                                            </Popup>
                                        </Marker>
                                    ))}
                                </MapContainer>
                            </div>

                            {/* Pie del Mapa con Leyenda y Accesos */}
                            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500 pt-2 border-t border-gray-100">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <span>Mostrando <strong>{sedesConPines.length}</strong> {sedesConPines.length === 1 ? 'sede activa georreferenciada' : 'sedes activas georreferenciadas'}</span>
                                </div>
                                <div className="flex items-center gap-4 text-[11px]">
                                    <span className="inline-flex items-center gap-1 text-gray-600 font-medium">
                                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                                        Haga clic en un pin para ver vías de contacto y cómo llegar
                                    </span>
                                </div>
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
                                        {/* Icono Círculo Azul Oscuro */}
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
                    {/* BANNER DE RESPUESTA URGENTE                                    */}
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
                                    href={`tel:${activeSedeParaCTAs?.telefono_contacto}`}
                                    className="bg-white text-sej-primary hover:bg-gray-100 font-bold px-6 py-3 rounded-xl transition text-xs shadow inline-flex items-center gap-2"
                                >
                                    <Phone className="w-4 h-4 text-sej-primary" />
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
