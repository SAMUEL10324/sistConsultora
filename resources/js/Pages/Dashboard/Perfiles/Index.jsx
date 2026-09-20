import React, { useState } from 'react';
import { router } from '@inertiajs/react';
import { PlusIcon, UserGroupIcon } from '@heroicons/react/24/outline';
import TablaPerfiles from './Components/TablaPerfiles';
import ModalFormularioPerfil from './Components/ModalFormularioPerfil';
import GestorPermisos from './Components/GestorPermisos';
// import MenuLateral from '@/Components/MenuLateral'; // Descomentar cuando integres Layouts

// Eliminar Mock Data inicial - Ahora usamos los datos reales desde Inertia

export default function PerfilesIndex({ perfiles = [] }) {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isPermisosOpen, setIsPermisosOpen] = useState(false);
    const [perfilSeleccionado, setPerfilSeleccionado] = useState(null);

    const handleCreate = () => {
        setPerfilSeleccionado(null);
        setIsFormOpen(true);
    };

    const handleEdit = (perfil) => {
        setPerfilSeleccionado(perfil);
        setIsFormOpen(true);
    };

    const handleAssignPermisos = (perfil) => {
        setPerfilSeleccionado(perfil);
        setIsPermisosOpen(true);
    };

    const handleDelete = (perfil) => {
        if (confirm(`¿Estás seguro de que deseas deshabilitar el perfil "${perfil.nombre}"?`)) {
            router.delete(`/admin/seguridad/perfiles/${perfil.id}`, {
                preserveScroll: true
            });
        }
    };

    return (
        <div className="min-h-screen bg-sej-surface">
            {/* Header del Dashboard */}
            <header className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-sej-primary/5 rounded-lg">
                            <UserGroupIcon className="w-6 h-6 text-sej-primary" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-sej-primary tracking-tight">Gestión de Perfiles y Permisos</h1>
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mt-0.5">Seguridad y Accesos</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Contenido Principal */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Perfiles del Sistema</h2>
                        <p className="text-sm text-gray-500 mt-1">
                            Administra los roles, define a qué módulos acceden y configura sus permisos.
                        </p>
                    </div>
                    
                    <button
                        onClick={handleCreate}
                        className="inline-flex items-center gap-2 justify-center rounded-lg border border-transparent bg-sej-accent px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-sej-accentHover focus:outline-none focus:ring-2 focus:ring-sej-accent focus:ring-offset-2 transition-colors"
                    >
                        <PlusIcon className="w-5 h-5 stroke-2" />
                        Crear Nuevo Perfil
                    </button>
                </div>

                <TablaPerfiles 
                    perfiles={perfiles} 
                    onEdit={handleEdit}
                    onAssign={handleAssignPermisos}
                    onDelete={handleDelete}
                />

                {/* Componentes Modales (Se renderizan encima del DOM cuando isOpen es true) */}
                <ModalFormularioPerfil 
                    isOpen={isFormOpen} 
                    onClose={() => setIsFormOpen(false)} 
                    perfil={perfilSeleccionado}
                />

                <GestorPermisos 
                    isOpen={isPermisosOpen} 
                    onClose={() => setIsPermisosOpen(false)} 
                    perfil={perfilSeleccionado}
                />
            </main>
        </div>
    );
}
