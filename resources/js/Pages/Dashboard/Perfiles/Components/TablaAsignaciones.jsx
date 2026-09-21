import React from 'react';
import { Users } from 'lucide-react';

export default function TablaAsignaciones({ users, onManage }) {
    return (
        <section className="content-card">
            <div className="table-toolbar">
                <div>
                    <h2>Usuarios y sus perfiles</h2>
                    <p>Gestiona los perfiles asignados a cada usuario.</p>
                </div>
                <div className="toolbar-note">
                    <Users /> {users.length} usuarios activos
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
                        {users.map((item) => (
                            <tr key={item.email}>
                                <td>
                                    <div className="person">
                                        <div className="avatar">
                                            {item.name.split(' ').map((n) => n[0]).join('')}
                                        </div>
                                        <div>
                                            <b>{item.name}</b>
                                            <small>{item.email}</small>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="role-badges">
                                        {item.roles.map((role) => (
                                            <span key={role}>{role}</span>
                                        ))}
                                    </div>
                                </td>
                                <td>
                                    <button className="outline-button" onClick={() => onManage(item.name)}>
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
