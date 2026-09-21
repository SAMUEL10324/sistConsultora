import React from 'react';
import { Pencil, EyeOff, Plus } from 'lucide-react';

function Status() {
    return <span className="status"><i />Activo</span>;
}

export default function TablaModulos({ modules, onNew }) {
    return (
        <section className="content-card">
            <div className="table-toolbar">
                <div>
                    <h2>Módulos del sistema</h2>
                    <p>Administra los módulos y funcionalidades disponibles.</p>
                </div>
                <button className="gold-button" onClick={onNew}>
                    <Plus className="w-4 h-4 mr-1" /> Nuevo módulo
                </button>
            </div>
            <div className="table-wrap">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>MÓDULO</th>
                            <th>DESCRIPCIÓN</th>
                            <th>FUNCIONALIDADES</th>
                            <th>ESTADO</th>
                            <th>ACCIONES</th>
                        </tr>
                    </thead>
                    <tbody>
                        {modules.map((item) => (
                            <tr key={item.name}>
                                <td><b>{item.name}</b></td>
                                <td>{item.description}</td>
                                <td>
                                    <span className="feature-count">{item.features} funcionalidades</span>
                                </td>
                                <td><Status /></td>
                                <td>
                                    <div className="row-actions">
                                        <button aria-label={`Editar ${item.name}`}>
                                            <Pencil />
                                        </button>
                                        <button aria-label={`Deshabilitar ${item.name}`}>
                                            <EyeOff />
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
