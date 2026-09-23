import React, { useState, useEffect } from 'react';
import { Search, MapPin, LayoutGrid, Filter, Download } from 'lucide-react';
import { router } from '@inertiajs/react';

export default function BarraFiltros({ filters, sedes, areas }) {
    const [search, setSearch] = useState(filters?.search || '');
    const [sedeId, setSedeId] = useState(filters?.sede_id || '');
    const [areaId, setAreaId] = useState(filters?.area_id || '');

    // Para la búsqueda se puede usar debounce (opcional, pero útil)
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            if (search !== (filters?.search || '')) {
                router.get(route('admin.usuarios.ver'), { search, sede_id: sedeId, area_id: areaId }, {
                    preserveState: true,
                    preserveScroll: true,
                    replace: true
                });
            }
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [search]);

    const handleSelectChange = (key, value) => {
        if (key === 'sede_id') setSedeId(value);
        if (key === 'area_id') setAreaId(value);
        
        let newFilters = { search, sede_id: sedeId, area_id: areaId, [key]: value };

        router.get(route('admin.usuarios.ver'), newFilters, {
            preserveState: true,
            preserveScroll: true,
            replace: true
        });
    };

    return (
        <div className="flex flex-col lg:flex-row gap-4 mb-6 items-center">
            <div className="relative flex-1 w-full lg:max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por nombre o apellido..."
                    className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow hover:bg-white"
                />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:ml-auto">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-4 w-4 text-gray-500" />
                    </div>
                    <select 
                        value={sedeId}
                        onChange={(e) => handleSelectChange('sede_id', e.target.value)}
                        className="block w-full sm:w-44 pl-9 pr-8 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                        <option value="">Todas las Sedes</option>
                        {sedes && sedes.map(sede => (
                            <option key={sede.id} value={sede.id}>{sede.nombre}</option>
                        ))}
                    </select>
                </div>
                
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <LayoutGrid className="h-4 w-4 text-gray-500" />
                    </div>
                    <select 
                        value={areaId}
                        onChange={(e) => handleSelectChange('area_id', e.target.value)}
                        className="block w-full sm:w-44 pl-9 pr-8 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                        <option value="">Todas las Áreas</option>
                        {areas && areas.map(area => (
                            <option key={area.id} value={area.id}>{area.nombre}</option>
                        ))}
                    </select>
                </div>

                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Filter className="h-4 w-4 text-gray-500" />
                    </div>
                    <select className="block w-full sm:w-36 pl-9 pr-8 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors">
                        <option value="">Todos</option>
                        <option value="activo">Activo</option>
                        <option value="inactivo">Inactivo</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
