import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Home, ChevronRight } from 'lucide-react';
import BarraFiltros from './Components/BarraFiltros';
import TablaUsuarios from './Components/TablaUsuarios';
import ModalFormularioUsuario from './Components/ModalFormularioUsuario';
import SlideDetalleUsuario from './Components/SlideDetalleUsuario';

export default function Index({ auth }) {
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isSlideOpen, setIsSlideOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    // Mock de los 5 usuarios según la imagen y plan
    const mockUsuarios = [
        {
            id: 1,
            avatar: 'https://ui-avatars.com/api/?name=Elena+Rivera&background=random',
            nombre: 'Elena Rivera',
            codigo: 'USR-001',
            correo: 'e.rivera@sejconsultora.com',
            telefono: '+54 11 4567-8901',
            area: 'Recursos Humanos',
            sede: 'Buenos Aires',
            perfil: 'Administrador',
            estado: 'Activo'
        },
        {
            id: 2,
            avatar: 'https://ui-avatars.com/api/?name=Carlos+Mendoza&background=random',
            nombre: 'Carlos Mendoza',
            codigo: 'USR-002',
            correo: 'c.mendoza@sejconsultora.com',
            telefono: '+54 351 234-5678',
            area: 'Ingeniería Civil',
            sede: 'Córdoba',
            perfil: 'Supervisor Técnico',
            estado: 'Activo'
        },
        {
            id: 3,
            avatar: 'https://ui-avatars.com/api/?name=Lucia+Torres&background=random',
            nombre: 'Lucía Torres',
            codigo: 'USR-003',
            correo: 'l.torres@sejconsultora.com',
            telefono: '+54 341 987-6543',
            area: 'Impacto Ambiental',
            sede: 'Santa Fe',
            perfil: 'Consultor Senior',
            estado: 'Inactivo'
        },
        {
            id: 4,
            avatar: 'https://ui-avatars.com/api/?name=Ricardo+Gomez&background=random',
            nombre: 'Ricardo Gómez',
            codigo: 'USR-004',
            correo: 'r.gomez@sejconsultora.com',
            telefono: '+54 261 555-0192',
            area: 'Geotecnia',
            sede: 'Mendoza',
            perfil: 'Analista de Datos',
            estado: 'Activo'
        },
        {
            id: 5,
            avatar: 'https://ui-avatars.com/api/?name=Mariana+Paz&background=random',
            nombre: 'Mariana Paz',
            codigo: 'USR-005',
            correo: 'm.paz@sejconsultora.com',
            telefono: '+54 381 444-2233',
            area: 'Legal & Técnica',
            sede: 'Tucumán',
            perfil: 'Auditor Externo',
            estado: 'Pendiente'
        }
    ];

    const handleCreate = () => {
        setSelectedUser(null);
        setIsFormModalOpen(true);
    };

    const handleEdit = (usuario) => {
        setSelectedUser(usuario);
        setIsFormModalOpen(true);
    };

    const handleViewDetails = (usuario) => {
        setSelectedUser(usuario);
        setIsSlideOpen(true);
    };

    const handleToggleStatus = (usuario) => {
        // En una implementación real, se llamaría a la API
        alert(`Cambiar estado de ${usuario.nombre}`);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={null} // Omitido porque se agregará dentro del contenido principal para tener más control visual
        >
            <Head title="Gestión de Usuarios" />

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                
                {/* Breadcrumbs */}
                <div className="flex items-center text-sm text-gray-500 mb-6">
                    <a href="#" className="flex items-center hover:text-gray-900 transition-colors font-medium">
                        <Home className="h-4 w-4 mr-1.5" />
                        Dashboard
                    </a>
                    <ChevronRight className="h-4 w-4 mx-2 text-gray-400" />
                    <span className="font-semibold text-gray-900">Gestión de Usuarios</span>
                </div>

                {/* Header de la Página */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Gestión de Usuarios</h2>
                        <p className="mt-1.5 text-sm text-gray-500 font-medium">
                            Administre el personal interno, asigne perfiles técnicos y controle el acceso por sedes.
                        </p>
                    </div>
                    <button
                        onClick={handleCreate}
                        className="mt-5 md:mt-0 flex items-center justify-center rounded-lg bg-[#0056b3] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all hover:-translate-y-0.5"
                    >
                        + Registrar Usuario Interno
                    </button>
                </div>

                {/* Contenido Principal */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <BarraFiltros />
                    
                    <TablaUsuarios 
                        usuarios={mockUsuarios}
                        onViewDetails={handleViewDetails}
                        onEdit={handleEdit}
                        onToggleStatus={handleToggleStatus}
                    />
                </div>
            </div>

            <ModalFormularioUsuario
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                usuario={selectedUser}
            />

            <SlideDetalleUsuario
                isOpen={isSlideOpen}
                onClose={() => setIsSlideOpen(false)}
                usuario={selectedUser}
            />
        </AuthenticatedLayout>
    );
}
