import React from 'react';
import { Search, MapPin, LayoutGrid, Filter, Download } from 'lucide-react';

export default function BarraFiltros() {
    return (
        <div className="flex flex-col lg:flex-row gap-4 mb-6 items-center">
            <div className="relative flex-1 w-full lg:max-w-md">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input
                    type="text"
                    placeholder="Buscar por nombre, apellido o correo..."
                    className="block w-full pl-9 pr-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-sm focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow hover:bg-white"
                />
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto lg:ml-auto">
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MapPin className="h-4 w-4 text-gray-500" />
                    </div>
                    <select className="block w-full sm:w-44 pl-9 pr-8 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors">
                        <option>Todas las Sedes</option>
                        <option>Buenos Aires</option>
                        <option>Córdoba</option>
                        <option>Santa Fe</option>
                        <option>Mendoza</option>
                        <option>Tucumán</option>
                    </select>
                </div>
                
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <LayoutGrid className="h-4 w-4 text-gray-500" />
                    </div>
                    <select className="block w-full sm:w-44 pl-9 pr-8 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors">
                        <option>Todas las Áreas</option>
                        <option>Recursos Humanos</option>
                        <option>Ingeniería Civil</option>
                        <option>Impacto Ambiental</option>
                        <option>Geotecnia</option>
                        <option>Legal & Técnica</option>
                    </select>
                </div>

                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Filter className="h-4 w-4 text-gray-500" />
                    </div>
                    <select className="block w-full sm:w-36 pl-9 pr-8 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:ring-blue-500 focus:border-blue-500 appearance-none text-gray-700 outline-none cursor-pointer hover:bg-gray-50 transition-colors">
                        <option>Todos</option>
                        <option>Activo</option>
                        <option>Inactivo</option>
                        <option>Pendiente</option>
                    </select>
                </div>

                <button className="flex items-center justify-center p-2 border border-gray-200 rounded-lg bg-white text-gray-700 hover:bg-gray-50 transition-colors shadow-sm w-full sm:w-auto outline-none focus:ring-2 focus:ring-blue-500">
                    <Download className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
