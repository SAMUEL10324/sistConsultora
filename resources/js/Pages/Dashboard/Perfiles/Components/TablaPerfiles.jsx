import React from 'react';
import { Pencil, EyeOff, Plus, Users } from 'lucide-react';

function Status() {
    return <span className="status"><i />Activo</span>;
}

export default function TablaPerfiles({ profiles, onNew }) {
    return (
        <section className="content-card">
            <div className="table-toolbar">
                <div>
                    <h2>Perfiles configurados</h2>
                    <p>Define los niveles de acceso y permisos de tu equipo.</p>
                </div>
                <button className="gold-button" onClick={onNew}>
                    <Plus className="w-4 h-4 mr-1" /> Nuevo perfil
                </button>
            </div>
            <div className="table-wrap">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>NOMBRE DEL PERFIL</th>
                            <th>DESCRIPCIÓN</th>
                            <th>USUARIOS ASIGNADOS</th>
                            <th>ESTADO</th>
                            <th>ACCIONES</th>
                        </tr>
                    </thead>
                    <tbody>
                        {profiles.map((item) => (
                            <tr key={item.name}>
                                <td><b>{item.name}</b></td>
                                <td>{item.description}</td>
                                <td>
                                    <span className="user-count">
                                        <Users /> {item.users} {item.users === 1 ? 'usuario' : 'usuarios'}
                                    </span>
                                </td>
                                <td><Status /></td>
                                <td>
                                    <div className="row-actions">
                                        <button aria-label={`Editar ${item.name}`} onClick={onNew}>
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
