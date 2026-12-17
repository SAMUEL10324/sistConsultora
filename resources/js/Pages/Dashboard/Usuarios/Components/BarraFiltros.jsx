import React, { useState, useEffect } from 'react';
import { Search, MapPin, LayoutGrid, Filter, Download } from 'lucide-react';
import { router } from '@inertiajs/react';
import SelectorPicker from '@/Components/SelectorPicker';
import { IconoAyuda } from '@/Components/Tooltip';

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
        <div className="flex flex-col xl:flex-row gap-3 sm:gap-4 mb-5 sm:mb-6 items-stretch xl:items-center">
            <div className="flex items-center gap-2 flex-1 w-full xl:max-w-md">
                <div className="relative flex-1">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Buscar..."
                        className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow hover:bg-white"
                    />
                </div>
                <IconoAyuda
                    text="Busque usuarios escribiendo su nombre o apellido."
                    position="top"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 xl:flex gap-2.5 sm:gap-3 w-full xl:w-auto xl:ml-auto items-center">
                <IconoAyuda
                    text="Filtre el listado por sede provincial, área técnica o estado de la cuenta."
                    position="top"
                    className="hidden xl:inline-flex"
                />
                <SelectorPicker
                    width=""
                    className="w-full xl:w-48"
                    icon={<MapPin className="h-4 w-4 text-gray-500" />}
                    value={sedeId}
                    onChange={(val) => handleSelectChange('sede_id', val)}
                    placeholder="Todas las Sedes"
                    options={[
                        { value: '', label: 'Todas las Sedes' },
                        ...(sedes || []).map(sede => ({ value: sede.id, label: sede.nombre })),
                    ]}
                    triggerClassName="py-2 px-3 text-sm rounded-lg border-gray-200 bg-white"
                />

                <SelectorPicker
                    width=""
                    className="w-full xl:w-48"
                    icon={<LayoutGrid className="h-4 w-4 text-gray-500" />}
                    value={areaId}
                    onChange={(val) => handleSelectChange('area_id', val)}
                    placeholder="Todas las Áreas"
                    options={[
                        { value: '', label: 'Todas las Áreas' },
                        ...(areas || []).map(area => ({ value: area.id, label: area.nombre })),
                    ]}
                    triggerClassName="py-2 px-3 text-sm rounded-lg border-gray-200 bg-white"
                />

                <SelectorPicker
                    width=""
                    className="w-full xl:w-36"
                    icon={<Filter className="h-4 w-4 text-gray-500" />}
                    value=""
                    placeholder="Todos"
                    options={[
                        { value: '', label: 'Todos' },
                        { value: 'activo', label: 'Activo' },
                        { value: 'inactivo', label: 'Inactivo' },
                    ]}
                    triggerClassName="py-2 px-3 text-sm rounded-lg border-gray-200 bg-white"
                />
            </div>
        </div>
    );
}
