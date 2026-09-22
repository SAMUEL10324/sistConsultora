import React, { useState, useEffect, useRef } from 'react';
import { MoreHorizontal, MapPin, Mail, Phone, ChevronLeft, ChevronRight } from 'lucide-react';

export default function TablaUsuarios({ usuarios, onViewDetails, onEdit, onToggleStatus }) {
    const [openMenuId, setOpenMenuId] = useState(null);
    const menuRef = useRef(null);

    const toggleMenu = (id) => {
        if (openMenuId === id) {
            setOpenMenuId(null);
        } else {
            setOpenMenuId(id);
        }
    };

    // Close menu when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setOpenMenuId(null);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuRef]);

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-visible">
            <div className="overflow-x-auto overflow-y-visible">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50/80">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">USUARIO</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">CONTACTO</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ÁREA TÉCNICA</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">SEDE</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">PERFIL</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">ESTADO</th>
                            <th className="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider"></th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {usuarios.map((usuario) => (
                            <tr key={usuario.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-10 w-10">
                                            <img className="h-10 w-10 rounded-full object-cover border border-gray-100" src={`https://ui-avatars.com/api/?name=${usuario.name}+${usuario.apellido}&background=random`} alt="" />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-semibold text-gray-900">{usuario.name} {usuario.apellido}</div>
                                            <div className="text-xs text-gray-500">{usuario.matricula || `USR-${usuario.id.toString().padStart(3, '0')}`}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center text-sm text-gray-600 mb-1">
                                        <Mail className="h-3.5 w-3.5 mr-2 text-gray-400" />
                                        {usuario.email}
                                    </div>
                                    <div className="flex items-center text-xs text-gray-500">
                                        <Phone className="h-3.5 w-3.5 mr-2 text-gray-400" />
                                        {usuario.telefono || 'Sin teléfono'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-200 shadow-sm">
                                        {usuario.area ? usuario.area.nombre : 'Sin área'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center text-sm text-gray-900">
                                        <MapPin className="h-4 w-4 mr-1.5 text-gray-400" />
                                        {usuario.sede ? usuario.sede.nombre : 'Sin sede'}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                                    {usuario.perfiles && usuario.perfiles.length > 0 
                                        ? usuario.perfiles.map(p => p.nombre).join(', ') 
                                        : 'Sin perfil'}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <span className={`h-2 w-2 rounded-full mr-2 ${
                                            usuario.estado ? 'bg-green-500' : 'bg-gray-400'
                                        }`}></span>
                                        <span className="text-sm text-gray-700">{usuario.estado ? 'Activo' : 'Inactivo'}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium relative">
                                    <button 
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            toggleMenu(usuario.id);
                                        }}
                                        className="text-gray-400 hover:text-gray-600 focus:outline-none p-1.5 rounded-md hover:bg-gray-100 transition-colors"
                                    >
                                        <MoreHorizontal className="h-5 w-5" />
                                    </button>
                                    
                                    {openMenuId === usuario.id && (
                                        <div ref={menuRef} className="absolute right-8 top-10 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-100 z-50 py-1 text-left">
                                            <button
                                                onClick={() => { onViewDetails(usuario); setOpenMenuId(null); }}
                                                className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 text-left transition-colors"
                                            >
                                                Ver Detalle
                                            </button>
                                            <button
                                                onClick={() => { onEdit(usuario); setOpenMenuId(null); }}
                                                className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 text-left transition-colors"
                                            >
                                                Editar
                                            </button>
                                            <button
                                                onClick={() => { onToggleStatus(usuario); setOpenMenuId(null); }}
                                                className="block w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-blue-600 text-left transition-colors"
                                            >
                                                Cambiar Estado
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            
            {/* Paginación */}
            <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between bg-gray-50/50 gap-4">
                <div className="text-sm text-gray-600">
                    Mostrando <span className="font-semibold text-gray-900">5</span> de <span className="font-semibold text-gray-900">5</span> usuarios
                </div>
                <div className="flex items-center space-x-1">
                    <button className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors disabled:opacity-50">
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button className="px-3 py-1 rounded-md text-sm font-semibold bg-yellow-500 text-white shadow-sm transition-transform hover:scale-105">
                        1
                    </button>
                    <button className="px-3 py-1 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors">
                        2
                    </button>
                    <button className="px-3 py-1 rounded-md text-sm font-medium text-gray-600 hover:bg-gray-200 transition-colors">
                        3
                    </button>
                    <button className="p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors disabled:opacity-50">
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
