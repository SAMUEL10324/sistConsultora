import React, { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import TarjetaArea from './TarjetaArea';
import SelectorPicker from '@/Components/SelectorPicker';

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
            <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Buscar por departamento o área..."
                        className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 placeholder-slate-400 text-slate-700 transition-all"
                    />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                        Filtrar estado:
                    </span>
                    <SelectorPicker
                        value={statusFilter}
                        onChange={(val) => setStatusFilter(val)}
                        options={[
                            { value: 'ALL', label: 'Todos los estados' },
                            { value: 'ACTIVO', label: 'Activos' },
                            { value: 'INACTIVO', label: 'Inactivos' },
                        ]}
                        width="170px"
                        triggerClassName="py-2 px-3 text-sm rounded-xl border-slate-200 bg-white"
                    />
                </div>
            </div>

            {/* Grid de Tarjetas */}
            {filteredAreas.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
