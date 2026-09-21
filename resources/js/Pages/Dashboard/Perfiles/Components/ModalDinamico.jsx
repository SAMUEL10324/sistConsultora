import React, { useState } from 'react';
import { X, Search, ChevronDown, ShieldCheck } from 'lucide-react';

export default function ModalDinamico({ type, onClose, profiles = [] }) {
    const [open, setOpen] = useState('Admisión');

    if (type === 'assign') {
        return (
            <div className="modal-backdrop">
                <div className="custom-modal assign-modal">
                    <div className="modal-head">
                        <div>
                            <span className="eyebrow">ASIGNACIÓN DE PERFILES</span>
                            <h2>Gestionar perfiles</h2>
                        </div>
                        <button onClick={onClose} className="close-button">
                            <X />
                        </button>
                    </div>
                    <div className="selected-user">
                        <div className="avatar">SB</div>
                        <div>
                            <b>Sergio Brites</b>
                            <span>sergio.brites@sej.com.ar</span>
                        </div>
                    </div>
                    <div className="modal-section">
                        <h3>PERFILES DISPONIBLES</h3>
                        {profiles.map((p, i) => (
                            <label className="profile-option" key={p.name}>
                                <input type="checkbox" defaultChecked={i === 0} />
                                <span>
                                    <b>{p.name}</b>
                                    <small>{p.description}</small>
                                </span>
                            </label>
                        ))}
                    </div>
                    <p className="hint">Los cambios se aplican al próximo inicio de sesión del usuario.</p>
                    <div className="modal-footer">
                        <button className="outline-button" onClick={onClose}>Cancelar</button>
                        <button className="gold-button" onClick={onClose}>Guardar cambios</button>
                    </div>
                </div>
            </div>
        );
    }

    const isModule = type === 'module';
    const items = isModule
        ? ['Registrar clientes', 'Asignar profesional', 'Editar información', 'Consultar historial', 'Exportar reportes']
        : ['Admisión', 'Cartera de Clientes', 'Servicios y Honorarios', 'Seguridad y Accesos'];

    return (
        <div className="modal-backdrop">
            <div className="custom-modal">
                <div className="modal-head">
                    <div>
                        <span className="eyebrow">
                            {isModule ? 'CONFIGURACIÓN DE MÓDULO' : 'CONFIGURACIÓN DE PERFIL'}
                        </span>
                        <h2>{isModule ? 'Nuevo módulo' : 'Nuevo perfil'}</h2>
                    </div>
                    <button onClick={onClose} className="close-button">
                        <X />
                    </button>
                </div>
                
                <div className="form-grid">
                    <label>
                        <span>{isModule ? 'Nombre del módulo' : 'Nombre del perfil'}</span>
                        <input placeholder={isModule ? 'Ej. Admisión' : 'Ej. Supervisor'} />
                    </label>
                    <label>
                        <span>Descripción</span>
                        <input placeholder="Agrega una descripción breve" />
                    </label>
                </div>

                {isModule && (
                    <label className="select-label">
                        <span>Sección en el menú</span>
                        <select>
                            <option>Menú principal</option>
                            <option>Configuración</option>
                        </select>
                    </label>
                )}

                <label className="toggle-row">
                    <span>
                        <b>{isModule ? 'Módulo activo' : 'Perfil activo'}</b>
                        <small>Disponible para asignar y utilizar</small>
                    </span>
                    <input type="checkbox" defaultChecked />
                    <i />
                </label>

                <div className="accordion-section">
                    <h3>
                        {isModule ? 'FUNCIONALIDADES DISPONIBLES' : 'MÓDULOS HABILITADOS Y PERMISOS'}
                    </h3>
                    
                    {isModule && (
                        <div className="search-input">
                            <Search />
                            <input placeholder="Buscar funcionalidad" />
                        </div>
                    )}
                    
                    {items.map((item) => (
                        <div className="accordion-item" key={item}>
                            <button onClick={() => setOpen(open === item ? '' : item)}>
                                <span>
                                    {isModule ? (
                                        <input type="checkbox" defaultChecked onClick={(e) => e.stopPropagation()} />
                                    ) : (
                                        <ShieldCheck />
                                    )}
                                    {item}
                                </span>
                                {!isModule && (
                                    <ChevronDown className={open === item ? 'rotate' : ''} />
                                )}
                            </button>
                            
                            {!isModule && open === item && (
                                <div className="permissions">
                                    {['Ver', 'Crear', 'Editar', 'Deshabilitar'].map((permission) => (
                                        <label key={permission}>
                                            <input type="checkbox" defaultChecked={permission === 'Ver'} />
                                            {permission}
                                        </label>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="modal-footer">
                    <button className="outline-button" onClick={onClose}>Cancelar</button>
                    <button className="gold-button" onClick={onClose}>Guardar cambios</button>
                </div>
            </div>
        </div>
    );
}
