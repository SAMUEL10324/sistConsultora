import React, { useRef, useEffect } from 'react';
import { Filter, X, Check } from 'lucide-react';
import SelectorPicker from '@/Components/SelectorPicker';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';

export default function FiltrosPopover({ 
    isOpen, 
    onClose, 
    filtroPrioridad, 
    setFiltroPrioridad, 
    filtroServicio, 
    setFiltroServicio,
    onLimpiar 
}) {
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                onClose();
            }
        };
        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isOpen]);

    if (!isOpen) return null;

    const servicios = [
        'Todos',
        'Asesoría Impositiva',
        'Auditoría Técnica',
        'Gestión de Habilitaciones',
        'Consultoría Legal'
    ];

    const prioridades = [
        { id: 'todas', label: 'Todas las prioridades' },
        { id: 'ALTA', label: 'Alta prioridad' },
        { id: 'MEDIA', label: 'Media prioridad' },
        { id: 'BAJA', label: 'Baja prioridad' }
    ];

    return (
        <div 
            ref={ref}
            className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 z-40 animate-in fade-in zoom-in-95 duration-150"
        >
            <div className="flex items-center justify-between pb-3 border-b border-gray-100 mb-3">
                <span className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Filter className="w-3.5 h-3.5 text-blue-600" />
                    Filtros Avanzados
                </span>
                <Tooltip text="Cerrar panel de filtros." position="left">
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1 text-gray-400 hover:text-gray-600 rounded-md"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </Tooltip>
            </div>

            {/* Prioridad */}
            <div className="mb-4">
                <div className="flex items-center gap-1.5 mb-2">
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        Prioridad
                    </label>
                    <IconoAyuda text="Filtre las solicitudes según su nivel de urgencia asignado." />
                </div>
                <div className="space-y-1">
                    {prioridades.map((p) => (
                        <button
                            key={p.id}
                            type="button"
                            onClick={() => setFiltroPrioridad(p.id)}
                            className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                                filtroPrioridad === p.id 
                                    ? 'bg-blue-50 text-blue-700 font-semibold' 
                                    : 'text-gray-600 hover:bg-gray-50'
                            }`}
                        >
                            <span>{p.label}</span>
                            {filtroPrioridad === p.id && <Check className="w-3.5 h-3.5 text-blue-600" />}
                        </button>
                    ))}
                </div>
            </div>

            {/* Servicio */}
            <div className="mb-4">
                <div className="flex items-center gap-1.5 mb-1.5">
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                        Servicio
                    </label>
                    <IconoAyuda text="Filtre solicitudes por tipo de servicio profesional requerido." />
                </div>
                <SelectorPicker
                    width="100%"
                    value={filtroServicio}
                    onChange={(val) => setFiltroServicio(val)}
                    options={servicios.map((s) => ({ value: s, label: s }))}
                    triggerClassName="py-1.5 px-3 text-xs border-gray-200 rounded-lg bg-white"
                />
            </div>

            {/* Acciones */}
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                <Tooltip text="Quitar los filtros avanzados aplicados." position="top">
                    <button
                        type="button"
                        onClick={onLimpiar}
                        className="text-xs text-gray-500 hover:text-gray-800 underline"
                    >
                        Restablecer
                    </button>
                </Tooltip>
                <Tooltip text="Aplicar filtros y cerrar este panel." position="top">
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs"
                    >
                        Aplicar
                    </button>
                </Tooltip>
            </div>
        </div>
    );
}
