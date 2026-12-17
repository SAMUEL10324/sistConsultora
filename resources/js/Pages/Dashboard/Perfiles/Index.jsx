import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import TablaPerfiles from './Components/TablaPerfiles';
import TablaModulos from './Components/TablaModulos';
import TablaAsignaciones from './Components/TablaAsignaciones';
import ModalDinamico from './Components/ModalDinamico';
import ModalFormularioPerfil from './Components/ModalFormularioPerfil';
import DashboardLayout from '@/Layouts/DashboardLayout';
import Tooltip from '@/Components/Tooltip';
import { Head, usePage } from '@inertiajs/react';

export default function PerfilesIndex({ auth }) {
    const { perfiles = [], modulos = [], usuarios = [], funcionalidades_disponibles = [] } = usePage().props;
    const [tab, setTab] = useState('profiles'); // 'profiles' | 'modules' | 'users'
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

            <div className="max-w-7xl mx-auto space-y-5">
                {/* Cabecera Principal */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Perfiles y Permisos
                        </h1>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                        {tab === 'profiles' && (
                            <Tooltip
                                text="Crear un nuevo perfil de rol con permisos específicos por módulo."
                                position="bottom"
                                className="w-full sm:w-auto"
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedItem(null);
                                        setModal('profile');
                                    }}
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0052cc] hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm shadow-sm transition cursor-pointer w-full sm:w-auto"
                                >
                                    <Plus className="w-4 h-4 stroke-[2.5]" />
                                    <span>Nuevo Perfil</span>
                                </button>
                            </Tooltip>
                        )}
                        {tab === 'modules' && (
                            <Tooltip
                                text="Registrar un nuevo módulo del sistema y asociarle funcionalidades."
                                position="bottom"
                                className="w-full sm:w-auto"
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSelectedItem(null);
                                        setModal('module');
                                    }}
                                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0052cc] hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm shadow-sm transition cursor-pointer w-full sm:w-auto"
                                >
                                    <Plus className="w-4 h-4 stroke-[2.5]" />
                                    <span>Nuevo Módulo</span>
                                </button>
                            </Tooltip>
                        )}
                    </div>
                </div>

                {/* Pestañas de Navegación */}
                <div className="border-b border-gray-200">
                    <div className="flex items-center gap-5 sm:gap-8 overflow-x-auto no-scrollbar w-full -mb-px">
                        {[
                            { id: 'profiles', label: 'Perfiles de Rol' },
                            { id: 'modules', label: 'Módulos del Sistema' },
                            { id: 'users', label: 'Asignación a Usuarios' }
                        ].map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setTab(item.id)}
                                className={`pb-3 text-sm font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer relative ${
                                    tab === item.id
                                        ? 'text-[#0052cc]'
                                        : 'text-gray-500 hover:text-gray-800'
                                }`}
                            >
                                {item.label}
                                {tab === item.id && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0052cc] rounded-full animate-tab-indicator" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Contenido Dinámico según pestaña con animación de transición */}
                <div key={tab} className="animate-tab-enter">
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
        migas="Administración → Perfiles y Permisos"
    >
        {page}
    </DashboardLayout>
);
