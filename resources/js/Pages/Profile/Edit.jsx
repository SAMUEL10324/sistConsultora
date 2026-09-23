import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Settings } from 'lucide-react';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <DashboardLayout
            titulo="Mi Cuenta"
        >
            <Head title="Configuración de Cuenta" />

            <div className="max-w-5xl space-y-6">
                {/* Header Section */}
                <div className="flex flex-col gap-1 mb-8">
                    <div className="flex items-center gap-2 text-blue-600 font-semibold text-xs uppercase tracking-wider">
                        <Settings size={14} />
                        <span>Mi Cuenta</span>
                    </div>
                    <h2 className="text-2xl font-bold leading-tight text-gray-900">
                        Configuración de Cuenta
                    </h2>
                    <p className="text-sm text-gray-500">
                        Gestione sus datos personales, información profesional y la seguridad de su acceso al sistema CorpAdmin Nexus.
                    </p>
                </div>
                    {/* Información del Perfil */}
                    <div className="bg-white shadow-sm sm:rounded-xl border border-gray-100 p-4 sm:p-8">
                        <UpdateProfileInformationForm
                            mustVerifyEmail={mustVerifyEmail}
                            status={status}
                            className="max-w-full"
                        />
                    </div>

                    {/* Actualización de Contraseña */}
                    <div className="bg-white shadow-sm sm:rounded-xl border border-gray-100 p-4 sm:p-8">
                        <UpdatePasswordForm className="max-w-full" />
                    </div>

                    {/* Eliminar Cuenta */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Dummy transparent div to push delete to the right, or we can just make it full width. 
                            Let's make it span 1 col to match the 50% width of the original design, or just left-aligned. */}
                        <div className="bg-white shadow-sm sm:rounded-xl border border-gray-100 border-l-4 border-l-red-500 p-4 sm:p-6 md:col-span-1">
                            <DeleteUserForm className="w-full" />
                        </div>
                    </div>
                </div>
        </DashboardLayout>
    );
}
