import React, { useState } from 'react';
import { ShieldCheck, UserPlus, Plus, Search, Home, ChevronRight } from 'lucide-react';
import TablaPerfiles from './Components/TablaPerfiles';
import TablaModulos from './Components/TablaModulos';
import TablaAsignaciones from './Components/TablaAsignaciones';
import ModalDinamico from './Components/ModalDinamico';
import GestorPermisos from './Components/GestorPermisos';
import ModalFormularioPerfil from './Components/ModalFormularioPerfil';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, usePage } from '@inertiajs/react';



export default function PerfilesIndex({ auth }) {
    const { perfiles, modulos, usuarios, funcionalidades_disponibles } = usePage().props;
    const [tab, setTab] = useState('profiles');
    const [modal, setModal] = useState(null);
    const [selectedItem, setSelectedItem] = useState(null);

    // Renderiza el contenido según la pestaña activa
    const renderContent = () => {
        if (tab === 'modules') {
            return (
                <TablaModulos
                    modules={modulos}
                    onNew={() => {
                        setSelectedItem(null);
                        setModal('module');
                    }}
                    onEdit={(modulo) => {
                        setSelectedItem(modulo);
                        setModal('module');
                    }}
                />
            );
        }
        if (tab === 'users') {
            return (
                <TablaAsignaciones
                    users={usuarios}
                    onManage={(user) => {
                        setSelectedItem(user);
                        setModal('assign');
                    }}
                />
            );
        }
        return (
            <TablaPerfiles
                profiles={perfiles}
                onNew={() => {
                    setSelectedItem(null);
                    setModal('profile');
                }}
                onEdit={(perfil) => {
                    setSelectedItem(perfil);
                    setModal('profile');
                }}
                onConfig={(perfil) => {
                    setSelectedItem(perfil);
                    setModal('profile');
                }}
            />
        );
    };

    return (
        <>
            <Head title="Perfiles y Permisos" />

            <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">



                {/* Tabs y Búsqueda */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div className="flex bg-white border border-gray-200 rounded-xl p-1 shadow-sm w-full sm:w-auto overflow-x-auto">
                        {[
                            { id: 'profiles', label: 'Perfiles' },
                            { id: 'modules', label: 'Módulos' },
                            { id: 'users', label: 'Asignar perfiles a usuarios' }
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setTab(item.id)}
                                className={`px-6 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${tab === item.id
                                        ? 'bg-[#0056b3] text-white'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="relative mb-3 sm:mb-0 w-full sm:w-auto flex items-center justify-end">
                        {tab === 'profiles' && (
                            <button
                                onClick={() => {
                                    setSelectedItem(null);
                                    setModal('profile');
                                }}
                                className="flex items-center justify-center rounded-lg bg-[#cc9900] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#b38600] transition-colors"
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Nuevo perfil
                            </button>
                        )}
                        {tab === 'modules' && (
                            <button
                                onClick={() => {
                                    setSelectedItem(null);
                                    setModal('module');
                                }}
                                className="flex items-center justify-center rounded-lg bg-[#cc9900] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#b38600] transition-colors"
                            >
                                <Plus className="h-4 w-4 mr-2" />
                                Nuevo módulo
                            </button>
                        )}
                    </div>
                </div>

                {/* Contenido Dinámico */}
                <div className="mt-6">
                    {renderContent()}
                </div>

                {/* Modales */}
                {modal === 'profile' && (
                    <ModalFormularioPerfil
                        isOpen={true}
                        onClose={() => {
                            setModal(null);
                            setSelectedItem(null);
                        }}
                        perfil={selectedItem}
                        modulos={modulos}
                    />
                )}
                {(modal === 'module' || modal === 'assign') && (
                    <ModalDinamico
                        type={modal}
                        onClose={() => {
                            setModal(null);
                            setSelectedItem(null);
                        }}
                        item={selectedItem}
                        profiles={perfiles}
                        modules={modulos}
                        funcionalidades={funcionalidades_disponibles}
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
