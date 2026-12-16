import React from 'react';
import { MapPin, Mail, Phone, ChevronLeft, ChevronRight, Edit, Ban, CheckCircle } from 'lucide-react';
import { Link } from '@inertiajs/react';
import Tooltip from '@/Components/Tooltip';

export default function TablaUsuarios({ usuarios, onEdit, onToggleStatus, usuarioAutenticadoId }) {
    return (
        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden flex flex-col">
            <div className="table-wrap flex-1">
                <table className="data-table">
                    <thead className="bg-gray-50/80">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">USUARIO</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">CONTACTO</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ÁREA TÉCNICA</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">SEDE</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">PERFIL</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ESTADO</th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">ACCIONES</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {usuarios.data && usuarios.data.map((usuario) => {
                            const esUsuarioActual = Number(usuario.id) === Number(usuarioAutenticadoId);

                            return (
                            <tr key={usuario.id} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div className="flex-shrink-0 h-10 w-10">
                                            <img className="h-10 w-10 rounded-full object-cover border border-gray-100" src={`https://ui-avatars.com/api/?name=${usuario.name}+${usuario.apellido}&background=random`} alt="" />
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-semibold text-gray-900">{usuario.name} {usuario.apellido}</div>
                                            {usuario.matricula && <div className="text-xs text-gray-500">{usuario.matricula}</div>}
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
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <Tooltip text="Editar datos personales, área y sede del usuario." position="top">
                                            <button
                                                onClick={() => onEdit(usuario)}
                                                className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </button>
                                        </Tooltip>
                                        <Tooltip
                                            text={
                                                esUsuarioActual
                                                    ? 'No puede deshabilitar su propia cuenta mientras se encuentra en sesión.'
                                                    : usuario.estado
                                                        ? 'Deshabilitar acceso del usuario sin eliminar su registro.'
                                                        : 'Reactivar acceso del usuario al sistema.'
                                            }
                                            position="top"
                                        >
                                            <button
                                                type="button"
                                                disabled={esUsuarioActual}
                                                aria-disabled={esUsuarioActual}
                                                onClick={() => !esUsuarioActual && onToggleStatus(usuario)}
                                                className={`p-1.5 border border-gray-200 rounded-lg transition-colors focus:outline-none ${
                                                    esUsuarioActual
                                                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed'
                                                        : usuario.estado
                                                            ? 'text-red-500 hover:bg-red-50'
                                                            : 'text-green-500 hover:bg-green-50'
                                                }`}
                                            >
                                                {usuario.estado ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                                            </button>
                                        </Tooltip>
                                    </div>
                                </td>
                            </tr>
                            );
                        })}
                        {(!usuarios.data || usuarios.data.length === 0) && (
                            <tr>
                                <td colSpan="7" className="px-6 py-8 text-center text-gray-500 text-sm">
                                    No se encontraron usuarios que coincidan con la búsqueda.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            
            {/* Paginación Dinámica */}
            <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between bg-gray-50/50 gap-4 mt-auto">
                <div className="text-sm text-gray-600">
                    Mostrando <span className="font-semibold text-gray-900">{usuarios.from || 0}</span> a <span className="font-semibold text-gray-900">{usuarios.to || 0}</span> de <span className="font-semibold text-gray-900">{usuarios.total || 0}</span> usuarios
                </div>
                <div className="flex items-center space-x-1">
                    {usuarios.links && usuarios.links.map((link, index) => {
                        if (index === 0) {
                            return (
                                <Tooltip key={index} text="Ir a la página anterior." position="top">
                                    <Link
                                        href={link.url || '#'}
                                        preserveScroll
                                        className={`p-1 rounded-md transition-colors flex items-center justify-center ${link.url ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-200' : 'text-gray-300 cursor-not-allowed pointer-events-none'}`}
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </Link>
                                </Tooltip>
                            );
                        }

                        if (index === usuarios.links.length - 1) {
                            return (
                                <Tooltip key={index} text="Ir a la página siguiente." position="top">
                                    <Link
                                        href={link.url || '#'}
                                        preserveScroll
                                        className={`p-1 rounded-md transition-colors flex items-center justify-center ${link.url ? 'text-gray-500 hover:text-gray-700 hover:bg-gray-200' : 'text-gray-300 cursor-not-allowed pointer-events-none'}`}
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </Link>
                                </Tooltip>
                            );
                        }
                        
                        return (
                            <Link 
                                key={index} 
                                href={link.url || '#'} 
                                preserveScroll 
                                className={`px-3 py-1 rounded-md text-sm transition-colors ${link.active ? 'font-semibold bg-yellow-500 text-white shadow-sm hover:scale-105 transition-transform' : 'font-medium text-gray-600 hover:bg-gray-200'} ${!link.url ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
