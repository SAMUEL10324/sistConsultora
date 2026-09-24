import React from 'react';
import { Edit, Ban, Plus } from 'lucide-react';
import { router } from '@inertiajs/react';

function Status({ activo }) {
    return <span className="status"><i />{activo ? 'Activo' : 'Inactivo'}</span>;
}

export default function TablaModulos({ modules, onNew, onEdit }) {
    const handleDisable = (id) => {
        if (confirm('¿Estás seguro de que deseas deshabilitar este módulo?')) {
            router.delete(route('admin.modulos.deshabilitar', id));
        }
    };

    return (
        <section className="content-card">
            <div className="table-toolbar">
                <div>
                    <h2>Módulos</h2>
                    <p>Agrupaciones funcionales del sistema</p>
                </div>
            </div>
            <div className="table-wrap">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>MÓDULO</th>
                            <th>DESCRIPCIÓN</th>
                            <th>FUNCIONALIDADES</th>
                            <th>ESTADO</th>
                            <th className="text-center">ACCIONES</th>
                        </tr>
                    </thead>
                    <tbody>
                        {modules.map((item, index) => (
                            <tr key={item.id || index}>
                                <td><b>{item.nombre}</b></td>
                                <td>{item.descripcion}</td>
                                <td>
                                    <span className="feature-count">{item.funcionalidades ? item.funcionalidades.length : 0} funcionalidades</span>
                                </td>
                                <td><Status activo={item.estado} /></td>
                                <td className="text-center">
                                    <div className="flex items-center justify-center gap-2">
                                        <button 
                                            onClick={() => onEdit && onEdit(item)}
                                            aria-label={`Editar ${item.nombre}`}
                                            title="Editar módulo"
                                            className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                        <button 
                                            onClick={() => handleDisable(item.id)}
                                            aria-label={`Deshabilitar ${item.nombre}`}
                                            title="Deshabilitar módulo"
                                            className="p-1.5 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50 transition-colors focus:outline-none"
                                        >
                                            <Ban className="w-4 h-4" />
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
