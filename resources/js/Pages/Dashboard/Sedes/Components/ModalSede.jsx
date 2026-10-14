import React, { useEffect, useState, useRef } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import { X, Building, Phone, MapPin, Info, Image as ImageIcon, Upload, Search, Loader2, Navigation } from 'lucide-react';
import { useForm } from '@inertiajs/react';

export default function ModalSede({ isOpen, onClose, sede }) {
    const isEditing = !!sede;

    const { data, setData, post, processing, errors, reset, clearErrors } = useForm({
        nombre: '',
        direccion: '',
        provincia: '',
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

    // Click outside handler for autocomplete
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (autocompleteRef.current && !autocompleteRef.current.contains(event.target)) {
                setShowSuggestions(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Async Autocomplete Fetch (Nominatim API)
    useEffect(() => {
        if (!searchQuery || searchQuery.length < 3) {
            setSuggestions([]);
            return;
        }

        // Si el usuario ya seleccionó algo y no ha modificado el texto, evitamos re-buscar
        const isAlreadySelected = data.provincia && searchQuery.includes(data.provincia);
        if (isAlreadySelected && !showSuggestions) return;

        const delayDebounceFn = setTimeout(async () => {
            setIsSearching(true);
            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&addressdetails=1&limit=5`);
                const results = await response.json();
                setSuggestions(results);
                setShowSuggestions(true);
            } catch (error) {
                console.error("Error al buscar ubicación:", error);
            } finally {
                setIsSearching(false);
            }
        }, 400);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);

    const handleSelectLocation = (place) => {
        setData({
            ...data,
            provincia: place.display_name
        });

        setSearchQuery(place.display_name);
        setShowSuggestions(false);
    };

    useEffect(() => {
        if (isOpen) {
            setData({
                nombre: sede?.nombre || '',
                direccion: sede?.direccion || '',
                provincia: sede?.provincia || '',
                telefono_contacto: sede?.telefono_contacto || '',
                email: sede?.email || '',
                estado: sede ? !!sede.estado : true,
                imagen: null,
                _method: isEditing ? 'put' : 'post'
            });
            setImagePreview(sede?.imagen_url || null);
            setSearchQuery(sede?.provincia || '');
            clearErrors();
        }
    }, [isOpen, sede]);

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

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
                {/* Overlay */}
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                    onClick={onClose}
                ></div>

                {/* Modal Panel */}
                <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[480px] mx-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-200 flex flex-col max-h-[90vh]">
                    {/* Header */}
                    <div className="flex items-start justify-between p-6 pb-4 border-b border-slate-100 shrink-0">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200/60">
                                <Building className="w-5 h-5 text-slate-600" />
                            </div>
                            <div>
                                <h2 className="text-[19px] font-bold text-slate-900 leading-tight">{isEditing ? 'Editar Sede' : 'Registro de Sede'}</h2>
                                <p className="text-[13px] text-slate-500 mt-1 font-medium">Complete los datos para {isEditing ? 'editar' : 'crear'} la información de la sede provincial.</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Body */}
                    <form onSubmit={handleSubmit} className="overflow-y-auto sleek-scrollbar">
                    <div className="p-6 space-y-5">
                        {/* Image Upload */}
                        <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                                IMAGEN DE LA SEDE
                            </label>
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

                        <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                                NOMBRE DE LA SEDE
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Building className="h-4 w-4 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                    placeholder="Ej: Sede Regional Norte"
                                    value={data.nombre}
                                    onChange={e => setData('nombre', e.target.value)}
                                    required
                                />
                            </div>
                            {errors.nombre && <p className="text-red-500 text-xs mt-1">{errors.nombre}</p>}
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                                DIRECCIÓN
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Navigation className="h-4 w-4 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                    placeholder="Ej: Av. San Martín 1234, Piso 2"
                                    value={data.direccion}
                                    onChange={e => setData('direccion', e.target.value)}
                                />
                            </div>
                            {errors.direccion && <p className="text-red-500 text-xs mt-1">{errors.direccion}</p>}
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                                TELÉFONO DE CONTACTO
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Phone className="h-4 w-4 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                    placeholder="+54 11 4567-8900"
                                    value={data.telefono_contacto}
                                    onChange={e => setData('telefono_contacto', e.target.value)}
                                />
                            </div>
                            {errors.telefono_contacto && <p className="text-red-500 text-xs mt-1">{errors.telefono_contacto}</p>}
                        </div>

                        <div>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                                CORREO ELECTRÓNICO
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <svg className="h-4 w-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <input
                                    type="email"
                                    className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                    placeholder="correo@sejconsultora.com"
                                    value={data.email}
                                    onChange={e => setData('email', e.target.value)}
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>

                        <div ref={autocompleteRef}>
                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                                UBICACIÓN
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Search className="h-4 w-4 text-slate-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-9 pr-10 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                    placeholder="Ej: Pilar, Buenos Aires..."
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
                                        <Loader2 className="h-4 w-4 text-slate-400 animate-spin" />
                                    ) : (
                                        <MapPin className="h-4 w-4 text-slate-400" />
                                    )}
                                </div>

                                {/* Floating Suggestions Menu */}
                                {showSuggestions && suggestions.length > 0 && (
                                    <ul className="absolute z-50 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-md max-h-60 overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
                                        {suggestions.map((place) => (
                                            <li
                                                key={place.place_id}
                                                onClick={() => handleSelectLocation(place)}
                                                className="px-4 py-3 hover:bg-slate-50 cursor-pointer flex items-start gap-3 border-b border-slate-100 last:border-0 transition-colors"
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
                            {errors.provincia && <p className="text-red-500 text-xs mt-1">{errors.provincia}</p>}
                        </div>

                        <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg">
                            <div>
                                <p className="text-[13px] font-bold text-slate-800">ESTADO DE OPERACIÓN</p>
                                <p className="text-[12px] text-slate-500 font-medium">La sede está actualmente operativa</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-[11px] font-bold text-slate-900 tracking-wider">ACTIVA</span>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={data.estado}
                                        onChange={e => setData('estado', e.target.checked)}
                                    />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-900"></div>
                                </label>
                            </div>
                        </div>

                        <div className="flex gap-3 p-4 bg-blue-50/50 border border-blue-100 rounded-lg">
                            <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                            <p className="text-[13px] text-blue-800/80 font-medium leading-relaxed">
                                Asegúrese de que la dirección y el teléfono sean correctos antes de guardar. Estos datos serán visibles para los consultores externos.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/60 flex items-center justify-end gap-3 shrink-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 text-[14px] font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
                            disabled={processing}
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className="px-5 py-2.5 bg-[#1e293b] text-white text-[14px] font-semibold rounded-lg hover:bg-[#0f172a] transition-all active:scale-95 shadow-sm inline-flex items-center gap-2 disabled:opacity-50"
                        >
                            {processing ? 'Guardando...' : 'Guardar Sede'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </ModalPortal>
    );
}
