import React, { useState } from 'react';
import { ShieldCheck, UserPlus, Plus, Search, Home, ChevronRight } from 'lucide-react';
import TablaPerfiles from './Components/TablaPerfiles';
import TablaModulos from './Components/TablaModulos';
import TablaAsignaciones from './Components/TablaAsignaciones';
import ModalDinamico from './Components/ModalDinamico';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head } from '@inertiajs/react';

// Mock Data solicitada
const mockProfiles = [
    { name: 'Titular', idString: 'TI', description: 'Acceso total sin restricciones en todos los módulos del sistema.', users: 2, status: 'ACTIVO' },
    { name: 'Contador de Área', idString: 'CO', description: 'Perfil especializado en el módulo de facturación y reportes financieros.', users: 4, status: 'ACTIVO' },
    { name: 'Responsable Técnico', idString: 'RE', description: 'Gestión operativa de clientes y seguimiento de tareas diarias.', users: 12, status: 'ACTIVO' },
    { name: 'Auditor Externo', idString: 'AU', description: 'Permisos de solo lectura para revisión de procesos y cumplimiento.', users: 1, status: 'INACTIVO' },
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

export default function PerfilesIndex({ auth }) {
    const [tab, setTab] = useState('profiles');
    const [modal, setModal] = useState(null);

    // Renderiza el contenido según la pestaña activa
    const renderContent = () => {
        if (tab === 'modules') {
            return (
                <div className="bg-white border border-gray-100 rounded-b-xl shadow-sm p-6">
                    <TablaModulos
                        modules={mockModules}
                        onNew={() => setModal('module')}
                    />
                </div>
            );
        }
        if (tab === 'users') {
            return (
                <div className="bg-white border border-gray-100 rounded-b-xl shadow-sm p-6">
                    <TablaAsignaciones
                        users={mockUsers}
                        onManage={() => setModal('assign')}
                    />
                </div>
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
        <>
            <Head title="Perfiles y Permisos" />

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">

                {/* Header de la Página */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-6">
                    <div>
                        <div className="flex items-center text-[#0056b3] text-xs font-bold tracking-wider mb-2 uppercase">
                            <ShieldCheck className="h-4 w-4 mr-1.5" />
                            Administración de Accesos
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Perfiles y Permisos</h2>
                    </div>

                    <div className="flex items-center gap-3 mt-4 md:mt-0">
                        <button
                            onClick={() => setModal('profile')}
                            className="flex items-center justify-center rounded-lg bg-[#0056b3] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
                        >
                            <Plus className="h-4 w-4 mr-2" />
                            Nuevo Perfil
                        </button>
                    </div>
                </div>

                {/* Tabs y Búsqueda */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-200 mb-0">
                    <div className="flex space-x-8">
                        {[
                            { id: 'profiles', label: 'Perfiles de Rol' },
                            { id: 'modules', label: 'Módulos del Sistema' },
                            { id: 'users', label: 'Asignación a Usuarios' }
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setTab(item.id)}
                                className={`pb-4 pt-2 text-sm font-medium border-b-2 transition-colors ${tab === item.id
                                        ? 'border-[#0056b3] text-[#0056b3]'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="relative mb-3 sm:mb-0 w-full sm:w-auto">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Buscar en esta vista..."
                            className="block w-full sm:w-64 pl-9 pr-3 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:ring-[#0056b3] focus:border-[#0056b3] outline-none shadow-sm transition-colors"
                        />
                    </div>
                </div>

                {/* Contenido Dinámico */}
                <div className="mt-6">
                    {renderContent()}
                </div>

                {/* Modales */}
                {modal && (
                    <ModalDinamico
                        type={modal}
                        onClose={() => setModal(null)}
                        profiles={mockProfiles}
                    />
                )}
            </div>
        </>
    );
}

PerfilesIndex.layout = page => (
    <DashboardLayout 
        titulo="Perfiles y Permisos" 
        migas="Gestión → Perfiles y permisos"
    >
        {page}
    </DashboardLayout>
);
