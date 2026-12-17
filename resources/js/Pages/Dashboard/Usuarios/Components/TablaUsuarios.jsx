import React from 'react';
import { MapPin, Mail, Phone, ChevronLeft, ChevronRight, Edit, Ban, CheckCircle, Shield, Briefcase } from 'lucide-react';
import { Link } from '@inertiajs/react';
import Tooltip from '@/Components/Tooltip';

export default function TablaUsuarios({ usuarios, onEdit, onToggleStatus, usuarioAutenticadoId }) {
    const listaUsuarios = usuarios?.data || [];

    return (
        <div className="border border-gray-200 rounded-xl bg-white shadow-sm overflow-hidden flex flex-col">
            {/* Vista Mobile en Tarjetas (< md) */}
            <div className="md:hidden divide-y divide-gray-100">
                {listaUsuarios.length > 0 ? (
                    listaUsuarios.map((usuario) => {
                        const esUsuarioActual = Number(usuario.id) === Number(usuarioAutenticadoId);
                        const perfilesTexto =
                            usuario.perfiles && usuario.perfiles.length > 0
                                ? usuario.perfiles.map((p) => p.nombre).join(', ')
                                : 'Sin perfil';

                        return (
                            <div key={usuario.id} className="p-4 space-y-3 hover:bg-gray-50/40 transition-colors">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <img
                                            className="h-10 w-10 rounded-full object-cover border border-gray-100 shrink-0"
                                            src={`https://ui-avatars.com/api/?name=${usuario.name}+${usuario.apellido}&background=random`}
                                            alt=""
                                        />
                                        <div className="min-w-0">
                                            <div className="text-sm font-bold text-gray-900 truncate">
                                                {usuario.name} {usuario.apellido}
                                            </div>
                                            {usuario.matricula && (
                                                <div className="text-xs text-gray-500 truncate">{usuario.matricula}</div>
                                            )}
                                        </div>
                                    </div>

                                    <span
                                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold shrink-0 border ${
                                            usuario.estado
                                                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                                : 'bg-gray-100 text-gray-600 border-gray-200'
                                        }`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${
                                                usuario.estado ? 'bg-emerald-500' : 'bg-gray-400'
                                            }`}
                                        />
                                        {usuario.estado ? 'Activo' : 'Inactivo'}
                                    </span>
                                </div>

                                <div className="bg-slate-50/80 rounded-xl p-3 border border-slate-100 space-y-1.5 text-xs">
                                    <div className="flex items-center gap-2 text-gray-600 min-w-0">
                                        <Mail className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                                        <span className="truncate">{usuario.email}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-500">
                                        <Phone className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                                        <span>{usuario.telefono || 'Sin teléfono'}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 pt-1.5 mt-1.5 border-t border-slate-200/70">
                                        <div className="flex items-center gap-1.5 text-gray-700 min-w-0">
                                            <Briefcase className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                                            <span className="truncate font-medium">
                                                {usuario.area ? usuario.area.nombre : 'Sin área'}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5 text-gray-700 min-w-0">
                                            <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                                            <span className="truncate font-medium">
                                                {usuario.sede ? usuario.sede.nombre : 'Sin sede'}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between gap-2 pt-0.5">
                                    <div className="flex items-center gap-1.5 text-xs text-slate-600 min-w-0">
                                        <Shield className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                                        <span className="font-semibold truncate">{perfilesTexto}</span>
                                    </div>

                                    <div className="flex items-center gap-2 shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => onEdit(usuario)}
                                            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-xs font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                                        >
                                            <Edit className="w-3.5 h-3.5 text-gray-500" />
                                            <span>Editar</span>
                                        </button>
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
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="px-4 py-8 text-center text-gray-500 text-sm">
                        No se encontraron usuarios que coincidan con la búsqueda.
                    </div>
                )}
            </div>

            {/* Vista Tablet / Escritorio en Tabla (>= md) */}
            <div className="hidden md:block table-wrap sleek-scrollbar flex-1">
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
                        {listaUsuarios.map((usuario) => {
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
                        {listaUsuarios.length === 0 && (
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
            <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between bg-gray-50/50 gap-3 mt-auto">
                <div className="text-xs sm:text-sm text-gray-600 text-center sm:text-left">
                    Mostrando <span className="font-semibold text-gray-900">{usuarios.from || 0}</span> a <span className="font-semibold text-gray-900">{usuarios.to || 0}</span> de <span className="font-semibold text-gray-900">{usuarios.total || 0}</span> usuarios
                </div>
                <div className="flex flex-wrap items-center justify-center gap-1">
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
                                className={`px-2.5 sm:px-3 py-1 rounded-md text-xs sm:text-sm transition-colors ${link.active ? 'font-semibold bg-yellow-500 text-white shadow-sm hover:scale-105 transition-transform' : 'font-medium text-gray-600 hover:bg-gray-200'} ${!link.url ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}`}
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
