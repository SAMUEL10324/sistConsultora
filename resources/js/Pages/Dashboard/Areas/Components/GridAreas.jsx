import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import TarjetaArea from './TarjetaArea';
import SelectorPicker from '@/Components/SelectorPicker';
import { IconoAyuda } from '@/Components/Tooltip';

export default function GridAreas({ areas = [], onOpenCatalogos, onEditArea, onToggleStatus }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const filteredAreas = useMemo(() => {
        return areas.filter((area) => {
            const term = searchTerm.toLowerCase().trim();
            const matchesSearch =
                !term ||
                (area.nombre && area.nombre.toLowerCase().includes(term)) ||
                (area.descripcion && area.descripcion.toLowerCase().includes(term));

            const isActivo = area.estado === 'ACTIVO' || area.estado === true;
            const matchesStatus =
                statusFilter === 'ALL' ||
                (statusFilter === 'ACTIVO' && isActivo) ||
                (statusFilter === 'INACTIVO' && !isActivo);

            return matchesSearch && matchesStatus;
        });
    }, [areas, searchTerm, statusFilter]);

    return (
        <div className="space-y-6">
            {/* Barra de Búsqueda y Filtro */}
            <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <div className="flex items-center gap-2 w-full sm:max-w-sm md:w-96">
                    <div className="relative flex-1">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Buscar..."
                            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 placeholder-slate-400 text-slate-700 transition-all"
                        />
                    </div>
                    <IconoAyuda
                        text="Filtre las áreas escribiendo su nombre o palabras clave de su descripción."
                        position="top"
                    />
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 whitespace-nowrap">
                        Filtrar estado:
                        <IconoAyuda
                            text="Permite visualizar todas las áreas, únicamente las activas o las deshabilitadas."
                            position="top"
                        />
                    </span>
                    <SelectorPicker
                        value={statusFilter}
                        onChange={(val) => setStatusFilter(val)}
                        options={[
                            { value: 'ALL', label: 'Todos los estados' },
                            { value: 'ACTIVO', label: 'Activos' },
                            { value: 'INACTIVO', label: 'Inactivos' },
                        ]}
                        width=""
                        className="flex-1 sm:flex-initial sm:w-44"
                        triggerClassName="py-2 px-3 text-sm rounded-xl border-slate-200 bg-white"
                    />
                </div>
            </div>

            {/* Grid de Tarjetas */}
            {filteredAreas.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                    {filteredAreas.map((area) => (
                        <TarjetaArea
                            key={area.id}
                            area={area}
                            onOpenCatalogos={onOpenCatalogos}
                            onEditArea={onEditArea}
                            onToggleStatus={onToggleStatus}
                        />
                    ))}
                </div>
            ) : (
                <div className="bg-white rounded-2xl p-12 border border-slate-100 shadow-sm text-center">
                    <p className="text-slate-500 font-medium">
                        No se encontraron departamentos que coincidan con los filtros aplicados.
                    </p>
                </div>
            )}
        </div>
    );
}
