import React from 'react';
import { Users } from 'lucide-react';

export default function TablaAsignaciones({ users, onManage }) {
    return (
        <section className="content-card">
            <div className="table-toolbar">
                <div>
                    <h2>Usuarios y sus perfiles</h2>
                    <p>Gestioná los perfiles asignados a cada usuario</p>
                </div>
            </div>
            <div className="table-wrap">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>USUARIO</th>
                            <th>PERFILES ASIGNADOS</th>
                            <th>ACCIONES</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((item, index) => (
                            <tr key={item.id || index}>
                                <td>
                                    <div className="person">
                                        <div className="avatar">
                                            {item.name ? item.name.charAt(0).toUpperCase() : 'U'}
                                        </div>
                                        <div>
                                            <b>{item.name} {item.apellido || ''}</b>
                                            <small>{item.email}</small>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="role-badges">
                                        {item.perfiles && item.perfiles.length > 0 ? (
                                            item.perfiles.map((role) => (
                                                <span key={role.id}>{role.nombre}</span>
                                            ))
                                        ) : (
                                            <span className="text-gray-400">Sin perfil</span>
                                        )}
                                    </div>
                                </td>
                                <td>
                                    <button className="outline-button" onClick={() => onManage(item)}>
                                        Gestionar perfiles
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}
