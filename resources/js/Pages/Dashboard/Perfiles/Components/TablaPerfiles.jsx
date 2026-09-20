import React from 'react';
import { PencilSquareIcon, NoSymbolIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export default function TablaPerfiles({ perfiles, onEdit, onAssign, onDelete }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr>
                            <th className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider py-4 px-6">Nombre del perfil</th>
                            <th className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider py-4 px-6">Descripción</th>
                            <th className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider py-4 px-6">Usuarios asignados</th>
                            <th className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider py-4 px-6">Estado</th>
                            <th className="bg-gray-50 border-b border-gray-200 text-xs font-semibold text-gray-500 uppercase tracking-wider py-4 px-6 text-right">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {perfiles.map((p, idx) => {
                            const isActivo = p.estado === true || p.estado === 1 || p.estado === 'Activo';
                            const estadoText = isActivo ? 'Activo' : 'Inactivo';
                            const userCount = p.usuarios_count || 0;
                            return (
                                <tr key={p.id || idx} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 align-middle">
                                        <div className="text-sm font-semibold text-sej-primary">{p.nombre}</div>
                                    </td>
                                    <td className="py-4 px-6 align-middle">
                                        <div className="text-sm text-gray-500">{p.descripcion}</div>
                                    </td>
                                    <td className="py-4 px-6 align-middle">
                                        <span className="text-sm font-semibold text-sej-primary">{userCount}</span>{' '}
                                        <span className="text-sm text-gray-500">usuario{userCount !== 1 ? 's' : ''}</span>
                                    </td>
                                    <td className="py-4 px-6 align-middle">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${isActivo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${isActivo ? 'bg-green-500' : 'bg-gray-400'}`}></span>
                                            {estadoText}
                                        </span>
                                    </td>
                                    <td className="py-4 px-6 align-middle text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button 
                                                onClick={() => onAssign(p)}
                                                className="p-1.5 text-gray-400 hover:text-sej-highlight hover:bg-blue-50 rounded-lg transition-colors group relative"
                                                title="Configurar Permisos"
                                            >
                                                <ShieldCheckIcon className="w-5 h-5" />
                                            </button>
                                            <button 
                                                onClick={() => onEdit(p)}
                                                className="p-1.5 text-gray-400 hover:text-sej-highlight hover:bg-blue-50 rounded-lg transition-colors"
                                                title="Editar Perfil"
                                            >
                                                <PencilSquareIcon className="w-5 h-5" />
                                            </button>
                                            <button 
                                                onClick={() => onDelete(p)}
                                                className={`p-1.5 rounded-lg transition-colors ${userCount > 0 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-400 hover:text-red-600 hover:bg-red-50'}`}
                                                title={userCount > 0 ? "No se puede deshabilitar (usuarios asignados)" : "Deshabilitar Perfil"}
                                                disabled={userCount > 0}
                                            >
                                                <NoSymbolIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })}
                        {perfiles.length === 0 && (
                            <tr>
                                <td colSpan="5" className="py-8 text-center text-gray-500 text-sm">
                                    No hay perfiles registrados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
