import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import TablaPerfiles from './Components/TablaPerfiles';
import TablaModulos from './Components/TablaModulos';
import TablaAsignaciones from './Components/TablaAsignaciones';
import ModalDinamico from './Components/ModalDinamico';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

// Mock Data solicitada
const mockProfiles = [
    { name: 'Titular', description: 'Acceso total', users: 1 },
    { name: 'Contador de Área', description: 'Gestión contable y financiera', users: 4 },
    { name: 'Especialista Externo', description: 'Acceso a servicios asignados', users: 12 },
    { name: 'Responsable de Sede', description: 'Administración de una sede', users: 3 },
];

const mockModules = [
    { name: 'Admisión', description: 'Gestión del ingreso de clientes', features: 4 },
    { name: 'Cartera de Clientes', description: 'Seguimiento y gestión de clientes', features: 6 },
    { name: 'Servicios y Honorarios', description: 'Control de servicios profesionales', features: 5 },
    { name: 'Seguridad y Accesos', description: 'Usuarios, perfiles y permisos', features: 4 },
];

const mockUsers = [
    { name: 'Sergio Brites', email: 'sergio.brites@sej.com.ar', roles: ['Titular'] },
    { name: 'Mariana López', email: 'mariana.lopez@sej.com.ar', roles: ['Contador de Área'] },
    { name: 'Carlos Méndez', email: 'carlos.mendez@sej.com.ar', roles: ['Especialista Externo'] },
    { name: 'Ana Rodríguez', email: 'ana.rodriguez@sej.com.ar', roles: ['Responsable de Sede'] },
];

export default function PerfilesIndex() {
    const [tab, setTab] = useState('profiles');
    const [modal, setModal] = useState(null);

    // Renderiza el contenido según la pestaña activa
    const renderContent = () => {
        if (tab === 'modules') {
            return (
                <TablaModulos 
                    modules={mockModules} 
                    onNew={() => setModal('module')} 
                />
            );
        }
        if (tab === 'users') {
            return (
                <TablaAsignaciones 
                    users={mockUsers} 
                    onManage={() => setModal('assign')} 
                />
            );
        }
        return (
            <TablaPerfiles 
                profiles={mockProfiles} 
                onNew={() => setModal('profile')} 
            />
        );
    };

    return (
        <AuthenticatedLayout>
            <div className="page custom-scrollbar">
                {/* Encabezado de la página */}
                <div className="page-heading">
                    <div>
                        <span className="eyebrow">ADMINISTRACIÓN</span>
                        <h1>Perfiles y permisos</h1>
                        <p>Gestiona el acceso de los usuarios a los módulos de SEJ Consultora.</p>
                    </div>
                    <div className="help-chip">
                        <ShieldCheck /> Control de accesos
                    </div>
                </div>

                {/* Pestañas (Tabs) */}
                <div className="tabs" role="tablist">
                    {[
                        ['profiles', 'Perfiles'],
                        ['modules', 'Módulos'],
                        ['users', 'Asignar perfiles a usuarios']
                    ].map(([id, label]) => (
                        <button
                            key={id}
                            role="tab"
                            aria-selected={tab === id}
                            className={tab === id ? 'tab-active' : ''}
                            onClick={() => setTab(id)}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {/* Contenido Dinámico */}
                {renderContent()}

                {/* Modales */}
                {modal && (
                    <ModalDinamico 
                        type={modal} 
                        onClose={() => setModal(null)}
                        profiles={mockProfiles}
                    />
                )}
            </div>
        </AuthenticatedLayout>
    );
}
