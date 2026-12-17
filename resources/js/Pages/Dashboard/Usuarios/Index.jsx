import React, { useEffect, useState } from 'react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, usePage, router } from '@inertiajs/react';
import BarraFiltros from './Components/BarraFiltros';
import TablaUsuarios from './Components/TablaUsuarios';
import ModalFormularioUsuario from './Components/ModalFormularioUsuario';
import ModalDeConfirmacion from '@/Components/ModalDeConfirmacion';
import Tooltip from '@/Components/Tooltip';
import { toastError, toastExito, toastInfo } from '@/composables/useToast';

export default function Index({ auth }) {
    const { usuarios, filters, sedes, areas, perfiles, flash } = usePage().props;
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [usuarioAConfirmar, setUsuarioAConfirmar] = useState(null);
    const [procesandoEstado, setProcesandoEstado] = useState(false);
    const usuarioAutenticadoId = auth?.user?.id;

    useEffect(() => {
        if (flash?.error) {
            toastError(flash.error, 'Gestión de Usuarios');
        } else if (flash?.warning) {
            toastInfo(flash.warning, 'Aviso');
        } else if (flash?.success) {
            toastExito(flash.success, 'Gestión de Usuarios');
        }
    }, [flash]);

    const handleCreate = () => {
        setSelectedUser(null);
        setIsFormModalOpen(true);
    };

    const handleEdit = (usuario) => {
        setSelectedUser(usuario);
        setIsFormModalOpen(true);
    };

    const handleToggleStatus = (usuario) => {
        if (Number(usuario.id) === Number(usuarioAutenticadoId)) {
            toastError('No puede deshabilitar su propia cuenta mientras se encuentra en sesión.', 'Acción no permitida');
            return;
        }

        setUsuarioAConfirmar(usuario);
    };

    const handleConfirmarCambioEstado = () => {
        if (!usuarioAConfirmar) return;

        setProcesandoEstado(true);
        router.patch(route('admin.usuarios.cambiar_estado', usuarioAConfirmar.id), {}, {
            preserveScroll: true,
            onFinish: () => {
                setProcesandoEstado(false);
                setUsuarioAConfirmar(null);
            },
        });
    };

    return (
        <>
            <Head title="Gestión de Usuarios" />

            <div className="max-w-7xl mx-auto space-y-5">

                {/* Header de la Página */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 sm:p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">Gestión de Usuarios</h2>
                        <p className="mt-1 text-xs sm:text-sm text-gray-500 font-medium">
                            Administre el personal interno, asigne perfiles técnicos y controle el acceso por sedes.
                        </p>
                    </div>
                    <Tooltip
                        text="Abrir formulario para dar de alta a un nuevo usuario interno de la consultora."
                        position="bottom"
                        className="w-full sm:w-auto shrink-0"
                    >
                        <button
                            onClick={handleCreate}
                            className="w-full sm:w-auto flex items-center justify-center rounded-lg bg-[#0056b3] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all sm:hover:-translate-y-0.5"
                        >
                            + Nuevo usuario
                        </button>
                    </Tooltip>
                </div>

                {/* Contenido Principal */}
                <div className="bg-white p-4 sm:p-6 rounded-xl shadow-sm border border-gray-100">
                    <BarraFiltros filters={filters} sedes={sedes} areas={areas} />

                    <TablaUsuarios
                        usuarios={usuarios}
                        onEdit={handleEdit}
                        onToggleStatus={handleToggleStatus}
                        usuarioAutenticadoId={usuarioAutenticadoId}
                    />
                </div>
            </div>

            <ModalFormularioUsuario
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                usuario={selectedUser}
                sedes={sedes}
                areas={areas}
                perfiles={perfiles}
            />

            <ModalDeConfirmacion
                isOpen={Boolean(usuarioAConfirmar)}
                onClose={() => setUsuarioAConfirmar(null)}
                onConfirm={handleConfirmarCambioEstado}
                procesando={procesandoEstado}
                variante={usuarioAConfirmar?.estado ? 'peligro' : 'exito'}
                titulo={usuarioAConfirmar?.estado ? 'Deshabilitar usuario' : 'Reactivar usuario'}
                mensaje={
                    usuarioAConfirmar ? (
                        <>
                            ¿Está seguro de {usuarioAConfirmar.estado ? 'deshabilitar' : 'reactivar'} a{' '}
                            <span className="font-semibold text-slate-900">
                                {usuarioAConfirmar.name} {usuarioAConfirmar.apellido}
                            </span>
                            ?
                        </>
                    ) : ''
                }
                detalle={
                    usuarioAConfirmar?.estado
                        ? 'Se suspenderá su acceso al sistema sin eliminar su registro ni su historial.'
                        : 'El usuario volverá a tener acceso al sistema con sus perfiles asignados.'
                }
                textoConfirmar={usuarioAConfirmar?.estado ? 'Deshabilitar' : 'Reactivar'}
            />
        </>
    );
}

Index.layout = page => (
    <DashboardLayout
        titulo="Gestión de Usuarios"
        migas="Gestión → Usuarios"
    >
        {page}
    </DashboardLayout>
);
