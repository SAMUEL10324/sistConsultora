import { useState, useEffect } from 'react';
import { Building, MapPin, Phone, Mail, Compass } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';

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
        map.setMinZoom(3);
        map.setMaxZoom(18);

        const worldBounds = [
            [-85.051129, -180],
            [85.051129, 180]
        ];
        map.setMaxBounds(worldBounds);
        map.options.maxBoundsViscosity = 1.0;

        if (map.getZoom() < 3) {
            map.setView([-38.4161, -63.6167], 4);
        }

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

/**
 * Mapa interactivo de sedes activas con selección rápida y pines georreferenciados.
 */
export default function MapaSedes({ sedes = [] }) {
    const sedesConPines = sedes
        .map(s => ({
            ...s,
            coords: getCoordinatesForSede(s)
        }))
        .filter(s => s.coords !== null);

    const [mapCenter, setMapCenter] = useState(
        sedesConPines.length > 0 ? sedesConPines[0].coords : [-38.4161, -63.6167]
    );
    const [mapZoom, setMapZoom] = useState(sedesConPines.length > 0 ? 13 : 4);
    const [activeMapSede, setActiveMapSede] = useState(
        sedesConPines.length > 0 ? sedesConPines[0] : null
    );

    return (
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
                    key="mapa-sedes-v3"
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
    );
}

