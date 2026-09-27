import React from 'react';
import { Ban, Plus, Edit, RefreshCcw } from 'lucide-react';
import { router } from '@inertiajs/react';

export default function TablaPerfiles({ profiles, onNew, onEdit }) {
    const handleToggleState = (item) => {
        if (item.estado) {
            if (confirm('¿Estás seguro de que deseas deshabilitar este perfil?')) {
                router.delete(route('admin.perfiles.deshabilitar', item.id));
            }
        } else {
            if (confirm('¿Estás seguro de que deseas reactivar este perfil?')) {
                router.patch(route('admin.perfiles.reactivar', item.id));
            }
        }
    };

    return (
        <section className="content-card">
            <div className="table-toolbar">
                <div>
                    <h2>Perfiles</h2>
                    <p>Roles del sistema con sus módulos y permisos asignados</p>
                </div>
            </div>
            <div className="table-wrap">
                <table className="data-table">
                    <thead className="bg-gray-50/80">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-1/4">NOMBRE DEL PERFIL</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider w-1/3">DESCRIPCIÓN</th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">USUARIOS ASIGNADOS</th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">ESTADO</th>
                            <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">ACCIONES</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-50">
                        {profiles.map((item, index) => (
                            <tr key={item.id || index} className="hover:bg-gray-50/50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="flex items-center">
                                        <div
                                            className={`flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl font-bold text-white shadow-sm ${item.estado ? 'bg-[#0056b3]' : 'bg-gray-300'
                                                }`}
                                        >
                                            {item.nombre ? item.nombre.substring(0, 2).toUpperCase() : 'NA'}
                                        </div>
                                        <div className="ml-4">
                                            <div className="text-sm font-bold text-gray-900">{item.nombre}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-500">{item.descripcion}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <span className="text-sm font-bold text-[#0056b3]">{item.usuarios_count}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-wide ${item.estado
                                        ? 'bg-green-100/80 text-green-700'
                                        : 'bg-gray-100 text-gray-600'
                                        }`}>
                                        {item.estado ? 'Activo' : 'Inactivo'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button
                                            onClick={() => onEdit && onEdit(item)}
                                            className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none"
                                            title="Editar perfil"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => handleToggleState(item)}
                                            className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none"
                                            title={item.estado ? "Deshabilitar perfil" : "Reactivar perfil"}
                                        >
                                            {item.estado ? (
                                                <Ban className="w-4 h-4" />
                                            ) : (
                                                <RefreshCcw className="w-4 h-4" />
                                            )}
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
