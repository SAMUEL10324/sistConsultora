import React, { useEffect, useState, useRef } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, Building, Phone, MapPin, Info, Image as ImageIcon, Upload, Search, Loader2, Navigation, Globe, Check } from 'lucide-react';
import { useForm } from '@inertiajs/react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';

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
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

// Coordenadas iniciales para vista general de Argentina/Sudamérica (zoom 4)
const DEFAULT_CENTER = [-38.4161, -63.6167];
const DEFAULT_ZOOM = 4;

/**
 * Subcomponente de Centrado Dinámico
 * Ejecuta map.flyTo cuando cambian las coordenadas válidas de latitud/longitud
 * y gestiona map.invalidateSize() para renderizar tiles correctamente dentro de modales.
 */
function MapUpdater({ center }) {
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
        }, 300);
        return () => {
            clearTimeout(timer);
            map.off('zoom', clampZoom);
            map.off('zoomend', clampZoom);
        };
    }, [map]);

    useEffect(() => {
        if (
            center &&
            Array.isArray(center) &&
            center.length === 2 &&
            center[0] != null &&
            center[1] != null &&
            !isNaN(center[0]) &&
            !isNaN(center[1])
        ) {
            map.flyTo(center, 15, {
                duration: 1.2,
                easeLinearity: 0.25,
            });
        }
    }, [center, map]);

    return null;
}

/**
 * Subcomponente de Click en el Mapa
 * Permite clavar el pin haciendo clic directamente en cualquier punto del mapa.
 */
function MapClickHandler({ onLocationSelect }) {
    useMapEvents({
        click(e) {
            onLocationSelect(e.latlng.lat, e.latlng.lng);
        }
    });
    return null;
}

/**
 * Extractor inteligente de País, Provincia y Dirección desde respuestas de Nominatim
 */
function extractLocationInfo(result) {
    const address = result?.address || {};
    const displayName = result?.display_name || '';
    const parts = displayName.split(',').map(s => s.trim()).filter(Boolean);

    // 1. País
    let pais = address.country || '';
    if (!pais && parts.length > 0) {
        pais = parts[parts.length - 1];
    }
    if (!pais) pais = 'Argentina';

    // 2. Provincia
    let provincia = address.state || address.province || address.region || '';
    if (!provincia && address.state_district) {
        provincia = address.state_district;
    }
    if (!provincia && address.city && address.city.toLowerCase().includes('buenos aires')) {
        provincia = 'Ciudad Autónoma de Buenos Aires';
    }
    if (!provincia && parts.length >= 2) {
        provincia = parts[parts.length - 2];
    }
    if (!provincia) provincia = 'Buenos Aires';

    // 3. Dirección
    let direccion = '';
    if (address.road) {
        direccion = `${address.road}${address.house_number ? ' ' + address.house_number : ''}`;
    } else if (parts.length > 0) {
        direccion = parts[0];
    }

    return { pais, provincia, direccion };
}

/**
 * Generador de ubicaciones simuladas para fallback offline
 */
function getSimulatedPlaces(query) {
    const q = (query || '').toLowerCase();
    const defaults = [
        {
            place_id: 'sim-pilar',
            display_name: 'Pilar, Provincia de Buenos Aires, Argentina',
            lat: -34.4586,
            lon: -58.9142,
            address: { road: 'Av. Tratado del Pilar 450', state: 'Buenos Aires', country: 'Argentina' }
        },
        {
            place_id: 'sim-caba',
            display_name: 'Ciudad Autónoma de Buenos Aires, Argentina',
            lat: -34.6037,
            lon: -58.3816,
            address: { road: 'Av. Corrientes 1200', state: 'Ciudad Autónoma de Buenos Aires', country: 'Argentina' }
        },
        {
            place_id: 'sim-cordoba',
            display_name: 'Córdoba Capital, Provincia de Córdoba, Argentina',
            lat: -31.4201,
            lon: -64.1888,
            address: { road: 'Av. Colón 800', state: 'Córdoba', country: 'Argentina' }
        },
        {
            place_id: 'sim-rosario',
            display_name: 'Rosario, Provincia de Santa Fe, Argentina',
            lat: -32.9468,
            lon: -60.6393,
            address: { road: 'Bv. Oroño 500', state: 'Santa Fe', country: 'Argentina' }
        },
        {
            place_id: 'sim-mendoza',
            display_name: 'Mendoza Capital, Provincia de Mendoza, Argentina',
            lat: -32.8895,
            lon: -68.8458,
            address: { road: 'Av. San Martín 1100', state: 'Mendoza', country: 'Argentina' }
        }
    ];

    const filtered = defaults.filter(d => d.display_name.toLowerCase().includes(q));
    if (filtered.length > 0) return filtered;

    return [
        {
            place_id: `sim-custom-${Date.now()}`,
            display_name: `${query}, Argentina`,
            lat: -34.6037 + (Math.random() - 0.5) * 0.05,
            lon: -58.3816 + (Math.random() - 0.5) * 0.05,
            address: { road: query, state: 'Buenos Aires', country: 'Argentina' }
        }
    ];
}

export default function ModalSede({ isOpen, onClose, sede }) {
    const isEditing = !!sede;

    // Directiva 1: Estado useForm con latitud, longitud, direccion, provincia y pais
    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        nombre: '',
        direccion: '',
        provincia: '',
        pais: '',
        latitud: '',
        longitud: '',
        telefono_contacto: '',
        email: '',
        estado: true,
        imagen: null,
        _method: isEditing ? 'put' : 'post'
    });

    const [imagePreview, setImagePreview] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const autocompleteRef = useRef(null);

    // Click outside handler para cerrar sugerencias del buscador
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (autocompleteRef.current && !autocompleteRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Sincronización del formulario al abrir o cambiar la sede seleccionada
    useEffect(() => {
        if (isOpen) {
            const hasCoords = sede?.latitud != null && sede?.longitud != null && sede?.latitud !== '' && sede?.longitud !== '';
            setData({
                nombre: sede?.nombre || '',
                direccion: sede?.direccion || '',
                provincia: sede?.provincia || '',
                pais: sede?.pais || '',
                latitud: hasCoords ? parseFloat(sede.latitud) : '',
                longitud: hasCoords ? parseFloat(sede.longitud) : '',
                telefono_contacto: sede?.telefono_contacto || '',
                email: sede?.email || '',
                estado: sede ? !!sede.estado : true,
                imagen: null,
                _method: isEditing ? 'put' : 'post'
            });
            setImagePreview(sede?.imagen_url || null);
            setSearchQuery(
                sede?.provincia 
                    ? (sede?.direccion ? `${sede.direccion}, ${sede.provincia}` : sede.provincia)
                    : ''
            );
            clearErrors();
        }
    }, [isOpen, sede]);

    // Buscador Global con Nominatim y fallback simulado
    useEffect(() => {
        if (!searchQuery || searchQuery.trim().length < 3) {
            setSuggestions([]);
            return;
        }

        const isAlreadySelected = data.provincia && searchQuery.includes(data.provincia);
        if (isAlreadySelected && !showSuggestions) return;

        const delayDebounceFn = setTimeout(async () => {
            setIsSearching(true);
            try {
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&addressdetails=1&limit=5`
                );
                const results = await response.json();
                if (Array.isArray(results) && results.length > 0) {
                    setSuggestions(results);
                } else {
                    setSuggestions(getSimulatedPlaces(searchQuery));
                }
                setShowSuggestions(true);
            } catch (error) {
                console.warn("Error en consulta Nominatim, utilizando simulación de coordenadas:", error);
                setSuggestions(getSimulatedPlaces(searchQuery));
                setShowSuggestions(true);
            } finally {
                setIsSearching(false);
            }
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);

    // Manejador cuando se selecciona una sugerencia del buscador de texto
    const handleSelectLocation = (place) => {
        const lat = place.lat != null ? parseFloat(place.lat) : -34.6037;
        const lng = place.lon != null ? parseFloat(place.lon) : -58.3816;

        const { pais, provincia, direccion } = extractLocationInfo(place);

        setData(prev => ({
            ...prev,
            direccion: direccion || prev.direccion,
            provincia: provincia,
            pais: pais,
            latitud: lat,
            longitud: lng
        }));

        setSearchQuery(place.display_name);
        setShowSuggestions(false);
    };

    // Geocodificación inversa: cuando se hace clic en el mapa o se arrastra el pin
    const handleMapPointSelected = async (lat, lng) => {
        // Fijar de inmediato las coordenadas para mover el pin sin latencia
        setData(prev => ({
            ...prev,
            latitud: lat,
            longitud: lng
        }));

        setIsSearching(true);
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&addressdetails=1`
            );
            const result = await response.json();

            if (result) {
                const { pais, provincia, direccion } = extractLocationInfo(result);

                setData(prev => ({
                    ...prev,
                    latitud: lat,
                    longitud: lng,
                    provincia: provincia || prev.provincia,
                    pais: pais || prev.pais,
                    direccion: direccion || prev.direccion
                }));

                if (result.display_name) {
                    setSearchQuery(result.display_name);
                }
            }
        } catch (error) {
            console.warn("Error en reverse geocoding:", error);
        } finally {
            setIsSearching(false);
        }
    };

    if (!isOpen) return null;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData('imagen', file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const url = isEditing ? route('dashboard.sedes.editar', sede.id) : route('dashboard.sedes.crear');

        post(url, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    // Validación numérica de coordenadas para Leaflet
    const parsedLat = data.latitud !== '' && data.latitud != null ? parseFloat(data.latitud) : null;
    const parsedLng = data.longitud !== '' && data.longitud != null ? parseFloat(data.longitud) : null;
    const hasValidCoords = parsedLat !== null && parsedLng !== null && !isNaN(parsedLat) && !isNaN(parsedLng);

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
                {/* Overlay */}
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                    onClick={onClose}
                ></div>

                {/* Modal Panel */}
                <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-xl mx-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-200 flex flex-col max-h-[90dvh]">
                    {/* Header */}
                    <div className="flex items-start justify-between p-4 sm:p-6 pb-3.5 sm:pb-4 border-b border-slate-100 shrink-0">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200/60">
                                <Building className="w-5 h-5 text-slate-600" />
                            </div>
                            <div>
                                <h2 className="text-[19px] font-bold text-slate-900 leading-tight">
                                    {isEditing ? 'Editar Sede' : 'Registro de Sede'}
                                </h2>
                                <p className="text-[13px] text-slate-500 mt-1 font-medium">
                                    Haz clic en el mapa o busca para autocompletar la provincia, país y coordenadas.
                                </p>
                            </div>
                        </div>
                        <Tooltip text="Cerrar formulario sin guardar cambios." position="left">
                            <button
                                type="button"
                                onClick={onClose}
                                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Body */}
                    <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto sleek-scrollbar flex-1">
                            {/* Subida de Imagen */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                        IMAGEN DE LA SEDE
                                    </label>
                                    <IconoAyuda text="Cargue una fotografía representativa de la fachada u oficina de la sede (formatos de imagen estándar)." />
                                </div>
                                <div className="relative group rounded-lg overflow-hidden border-2 border-dashed border-slate-200 hover:border-slate-300 transition-colors bg-slate-50 flex items-center justify-center h-32">
                                    {imagePreview ? (
                                        <>
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <span className="text-white text-xs font-bold px-3 py-1.5 bg-slate-900/60 rounded-md backdrop-blur-sm flex items-center gap-1.5">
                                                    <Upload className="w-3.5 h-3.5" />
                                                    Cambiar Imagen
                                                </span>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="text-center p-4">
                                            <ImageIcon className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                                            <p className="text-[12px] font-medium text-slate-500">Haz clic para subir una foto</p>
                                        </div>
                                    )}
                                    <input
                                        type="file"
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                </div>
                                {errors.imagen && <p className="text-red-500 text-xs mt-1">{errors.imagen}</p>}
                            </div>

                            {/* Nombre de la Sede */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <label htmlFor="sede_nombre" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                        NOMBRE DE LA SEDE
                                    </label>
                                    <IconoAyuda text="Ingrese el nombre identificatorio oficial de la sede (por ejemplo, denominación regional o provincial)." />
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Building className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <input
                                        id="sede_nombre"
                                        type="text"
                                        className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                        placeholder=""
                                        value={data.nombre}
                                        onChange={e => setData('nombre', e.target.value)}
                                        required
                                    />
                                </div>
                                {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
                            </div>

                            {/* Buscador Global y Mapa de Confirmación Visual */}
                            <div ref={autocompleteRef} className="space-y-2.5">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-1.5">
                                        <label htmlFor="sede_buscador" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                            UBICACIÓN / BUSCADOR GLOBAL
                                        </label>
                                        <IconoAyuda text="Busque una dirección o ciudad, o haga clic en el mapa para fijar el pin y completar automáticamente provincia, país y coordenadas." />
                                    </div>
                                    {hasValidCoords && (
                                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/70">
                                            <Check className="w-3 h-3 text-emerald-600" />
                                            Pin fijado ({data.provincia || 'Ubicación'})
                                        </span>
                                    )}
                                </div>

                                {/* Input del Buscador con Autocomplete */}
                                <div className="relative z-30">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Search className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <input
                                        id="sede_buscador"
                                        type="text"
                                        className="block w-full pl-9 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                        placeholder="Buscar..."
                                        value={searchQuery}
                                        onChange={e => {
                                            setSearchQuery(e.target.value);
                                            setShowSuggestions(true);
                                        }}
                                        onFocus={() => {
                                            if (suggestions.length > 0) setShowSuggestions(true);
                                        }}
                                        autoComplete="off"
                                    />
                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                        {isSearching ? (
                                            <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
                                        ) : (
                                            <MapPin className="h-4 w-4 text-slate-400" />
                                        )}
                                    </div>

                                    {/* Menú flotante de sugerencias */}
                                    {showSuggestions && suggestions.length > 0 && (
                                        <ul className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-xl max-h-52 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200 divide-y divide-slate-100">
                                            {suggestions.map((place) => (
                                                <li
                                                    key={place.place_id}
                                                    onClick={() => handleSelectLocation(place)}
                                                    className="px-4 py-2.5 hover:bg-slate-50 cursor-pointer flex items-start gap-3 transition-colors text-left"
                                                >
                                                    <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                                                    <span className="text-[13px] text-slate-700 leading-tight">
                                                        {place.display_name}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>

                                {/* Integración del Mapa de Leaflet con detección por click y drag */}
                                <div className="space-y-1.5">
                                    <div className="h-52 sm:h-64 rounded-xl border border-slate-200 shadow-inner overflow-hidden relative z-0 cursor-crosshair group bg-[#aad3df]">
                                        <MapContainer
                                            key="modal-sede-map-v3"
                                            center={hasValidCoords ? [parsedLat, parsedLng] : DEFAULT_CENTER}
                                            zoom={hasValidCoords ? 15 : DEFAULT_ZOOM}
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

                                            {/* Subcomponente interno de animación y centrado */}
                                            <MapUpdater center={hasValidCoords ? [parsedLat, parsedLng] : null} />

                                            {/* Manejador de clic en el mapa para colocar el pin */}
                                            <MapClickHandler onLocationSelect={handleMapPointSelected} />

                                            {/* Marcador reactivo y arrastrable */}
                                            {hasValidCoords && (
                                                <Marker 
                                                    position={[parsedLat, parsedLng]} 
                                                    icon={customMarkerIcon}
                                                    draggable={true}
                                                    eventHandlers={{
                                                        dragend: (e) => {
                                                            const { lat, lng } = e.target.getLatLng();
                                                            handleMapPointSelected(lat, lng);
                                                        }
                                                    }}
                                                >
                                                    <Popup>
                                                        <div className="p-1 font-sans text-slate-800">
                                                            <p className="font-bold text-[13px] text-slate-900 leading-tight">
                                                                {data.nombre || 'Sede'}
                                                            </p>
                                                            <p className="text-[12px] text-slate-600 mt-1">
                                                                {data.direccion || data.provincia || 'Ubicación seleccionada'}
                                                            </p>
                                                            {data.provincia && (
                                                                <p className="text-[11px] text-blue-600 font-semibold mt-0.5">
                                                                    {data.provincia}, {data.pais || 'Argentina'}
                                                                </p>
                                                            )}
                                                            <div className="mt-1.5 pt-1 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                                                                <span>{parsedLat.toFixed(4)}, {parsedLng.toFixed(4)}</span>
                                                                <span className="text-emerald-600 font-semibold font-sans">Arrastrable</span>
                                                            </div>
                                                        </div>
                                                    </Popup>
                                                </Marker>
                                            )}
                                        </MapContainer>
                                    </div>

                                    {/* Pie informativo del mapa con feedback en tiempo real */}
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1 text-[11px] text-slate-500 font-medium">
                                        {isSearching ? (
                                            <span className="text-blue-600 font-medium inline-flex items-center gap-1.5 animate-pulse">
                                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                                Detectando provincia y país de las coordenadas...
                                            </span>
                                        ) : hasValidCoords ? (
                                            <>
                                                <span className="font-mono text-slate-600">
                                                    {parsedLat.toFixed(5)}, {parsedLng.toFixed(5)} ({data.provincia || 'S/D'})
                                                </span>
                                                <span className="text-slate-400">Haz clic o arrastra el pin para moverlo</span>
                                            </>
                                        ) : (
                                            <span className="text-slate-400 italic">
                                                💡 Haz clic en cualquier lugar del mapa para clavar el pin y detectar la provincia.
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {errors.provincia && <p className="text-red-500 text-xs mt-1">{errors.provincia}</p>}
                                {errors.latitud && <p className="text-red-500 text-xs mt-1">{errors.latitud}</p>}
                                {errors.longitud && <p className="text-red-500 text-xs mt-1">{errors.longitud}</p>}
                            </div>

                            {/* Dirección */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <label htmlFor="sede_direccion" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                        DIRECCIÓN ESPECÍFICA
                                    </label>
                                    <IconoAyuda text="Indique calle, altura, piso u oficina de la sede física." />
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Navigation className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <input
                                        id="sede_direccion"
                                        type="text"
                                        className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                        placeholder=""
                                        value={data.direccion}
                                        onChange={e => setData('direccion', e.target.value)}
                                    />
                                </div>
                                {errors.direccion && <p className="text-red-500 text-xs mt-1">{errors.direccion}</p>}
                            </div>

                            {/* Provincia y País en Grid de 2 columnas */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <label htmlFor="sede_provincia" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                            PROVINCIA / JURISDICCIÓN
                                        </label>
                                        <IconoAyuda text="Se completa automáticamente al ubicar el pin en el mapa o puede ingresarla manualmente." />
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <MapPin className="h-4 w-4 text-slate-400" />
                                        </div>
                                        <input
                                            id="sede_provincia"
                                            type="text"
                                            className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                            placeholder=""
                                            value={data.provincia}
                                            onChange={e => setData('provincia', e.target.value)}
                                            required
                                        />
                                    </div>
                                    {errors.provincia && <p className="text-red-500 text-xs mt-1">{errors.provincia}</p>}
                                </div>

                                <div>
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <label htmlFor="sede_pais" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                            PAÍS
                                        </label>
                                        <IconoAyuda text="Indique el país donde opera la sede; también se detecta al seleccionar la ubicación en el mapa." />
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Globe className="h-4 w-4 text-slate-400" />
                                        </div>
                                        <input
                                            id="sede_pais"
                                            type="text"
                                            className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                            placeholder=""
                                            value={data.pais}
                                            onChange={e => setData('pais', e.target.value)}
                                        />
                                    </div>
                                    {errors.pais && <p className="text-red-500 text-xs mt-1">{errors.pais}</p>}
                                </div>
                            </div>

                            {/* Contacto: Teléfono y Correo */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div>
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <label htmlFor="sede_telefono" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                            TELÉFONO DE CONTACTO
                                        </label>
                                        <IconoAyuda text="Número telefónico institucional de la sede con código de área (opcionalmente con código de país)." />
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Phone className="h-4 w-4 text-slate-400" />
                                        </div>
                                        <input
                                            id="sede_telefono"
                                            type="text"
                                            className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                            placeholder=""
                                            value={data.telefono_contacto}
                                            onChange={e => setData('telefono_contacto', e.target.value)}
                                        />
                                    </div>
                                    {errors.telefono_contacto && <p className="text-red-500 text-xs mt-1">{errors.telefono_contacto}</p>}
                                </div>

                                <div>
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <label htmlFor="sede_email" className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                                            CORREO ELECTRÓNICO
                                        </label>
                                        <IconoAyuda text="Casilla de correo electrónico oficial asignada a esta sede para consultas." />
                                    </div>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <input
                                            id="sede_email"
                                            type="email"
                                            className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                            placeholder=""
                                            value={data.email}
                                            onChange={e => setData('email', e.target.value)}
                                        />
                                    </div>
                                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                </div>
                            </div>

                            {/* Estado de Operación */}
                            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 bg-slate-50 border border-slate-200 rounded-lg">
                                <div>
                                    <div className="flex items-center gap-1.5">
                                        <p className="text-[13px] font-bold text-slate-800">ESTADO DE OPERACIÓN</p>
                                        <IconoAyuda text="Define si la sede se encuentra operativa y visible en el portal y en las asignaciones." />
                                    </div>
                                    <p className="text-[12px] text-slate-500 font-medium">La sede está actualmente operativa</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-[11px] font-bold text-slate-900 tracking-wider">{data.estado ? 'ACTIVA' : 'INACTIVA'}</span>
                                    <Tooltip text={data.estado ? 'Marcar sede como inactiva' : 'Marcar sede como activa'} position="left">
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                className="sr-only peer"
                                                checked={data.estado}
                                                onChange={e => setData('estado', e.target.checked)}
                                            />
                                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-900"></div>
                                        </label>
                                    </Tooltip>
                                </div>
                            </div>

                            {/* Alerta Informativa */}
                            <div className="flex gap-3 p-4 bg-blue-50/50 border border-blue-100 rounded-lg">
                                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                                <p className="text-[13px] text-blue-800/80 font-medium leading-relaxed">
                                    Asegúrese de que la dirección, provincia y el pin en el mapa correspondan a la ubicación exacta de la sede.
                                </p>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50 border-t border-slate-200/60 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 sm:gap-3 shrink-0">
                            <Tooltip text="Descartar cambios y cerrar este formulario." position="top" className="w-full sm:w-auto">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="w-full sm:w-auto px-4 py-2.5 bg-white border border-slate-200 text-slate-700 text-[14px] font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
                                    disabled={processing}
                                >
                                    Cancelar
                                </button>
                            </Tooltip>
                            <Tooltip
                                text={
                                    processing
                                        ? 'Guardando los datos de la sede...'
                                        : isEditing
                                        ? 'Guardar las modificaciones de esta sede.'
                                        : 'Registrar la nueva sede en el sistema.'
                                }
                                position="top"
                                className="w-full sm:w-auto"
                            >
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="w-full sm:w-auto justify-center px-5 py-2.5 bg-[#1e293b] text-white text-[14px] font-semibold rounded-lg hover:bg-[#0f172a] transition-all active:scale-95 shadow-sm inline-flex items-center gap-2 disabled:opacity-50"
                                >
                                    {processing ? 'Guardando...' : 'Guardar Sede'}
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                </div>
            </div>
        </ModalPortal>
    );
}
