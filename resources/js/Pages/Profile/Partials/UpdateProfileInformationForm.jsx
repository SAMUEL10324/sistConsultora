import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { Transition } from '@headlessui/react';
import { Link, useForm, usePage } from '@inertiajs/react';
import { User, Mail, Phone, IdCard, Save } from 'lucide-react';

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = '',
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name || '',
            email: user.email || '',
            telefono: user.telefono || '',
            matricula: user.matricula || '',
        });

    const submit = (e) => {
        e.preventDefault();

        patch(route('profile.update'));
    };

    return (
        <section className={className}>
            <header className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-blue-50 text-blue-600 rounded-lg">
                    <User size={24} />
                </div>
                <div>
                    <h2 className="text-lg font-medium text-gray-900">
                        Información del perfil
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Actualice la información de su cuenta y dirección de correo electrónico institucional.
                    </p>
                </div>
            </header>

            <form onSubmit={submit} className="mt-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nombre */}
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <InputLabel htmlFor="name" value="NOMBRE COMPLETO" className="text-xs font-semibold text-gray-600 uppercase" />
                            <IconoAyuda text="Nombre oficial asociado a su cuenta institucional." />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User className="h-5 w-5 text-gray-400" />
                            </div>
                            <TextInput
                                id="name"
                                className="pl-10 block w-full border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                required
                                autoComplete="name"
                            />
                        </div>
                        <InputError className="mt-2" message={errors.name} />
                    </div>

                    {/* Correo Electrónico */}
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <InputLabel htmlFor="email" value="CORREO ELECTRÓNICO" className="text-xs font-semibold text-gray-600 uppercase" />
                            <IconoAyuda text="Dirección de correo electrónico corporativo utilizada para acceder y recibir notificaciones." />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Mail className="h-5 w-5 text-gray-400" />
                            </div>
                            <TextInput
                                id="email"
                                type="email"
                                className="pl-10 block w-full border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                required
                                autoComplete="username"
                            />
                        </div>
                        <InputError className="mt-2" message={errors.email} />
                    </div>

                    {/* Teléfono / Celular */}
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <InputLabel htmlFor="telefono" value="TELÉFONO / CELULAR" className="text-xs font-semibold text-gray-600 uppercase" />
                            <IconoAyuda text="Número telefónico de contacto con código de área (opcionalmente código de país)." />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Phone className="h-5 w-5 text-gray-400" />
                            </div>
                            <TextInput
                                id="telefono"
                                className="pl-10 block w-full border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                value={data.telefono}
                                onChange={(e) => setData('telefono', e.target.value)}
                                placeholder=""
                            />
                        </div>
                        <InputError className="mt-2" message={errors.telefono} />
                    </div>

                    {/* Matrícula Profesional */}
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <InputLabel htmlFor="matricula" value="MATRÍCULA PROFESIONAL" className="text-xs font-semibold text-gray-600 uppercase" />
                            <IconoAyuda text="Código o número de matrícula profesional requerido para la firma de reportes técnicos." />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <IdCard className="h-5 w-5 text-gray-400" />
                            </div>
                            <TextInput
                                id="matricula"
                                className="pl-10 block w-full border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                value={data.matricula}
                                onChange={(e) => setData('matricula', e.target.value)}
                                placeholder=""
                            />
                        </div>
                        <InputError className="mt-2" message={errors.matricula} />
                    </div>
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <p className="mt-2 text-sm text-gray-800">
                            Your email address is unverified.
                            <Link
                                href={route('verification.send')}
                                method="post"
                                as="button"
                                className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                            >
                                Click here to re-send the verification email.
                            </Link>
                        </p>

                        {status === 'verification-link-sent' && (
                            <div className="mt-2 text-sm font-medium text-green-600">
                                A new verification link has been sent to your
                                email address.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center justify-end gap-4 mt-8">
                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out duration-300"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out duration-300"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm text-gray-600">
                            Guardado.
                        </p>
                    </Transition>
                    
                    <Tooltip
                        text={processing ? 'Guardando cambios del perfil...' : 'Actualizar y guardar los datos de su cuenta.'}
                        position="top"
                        className="w-full sm:w-auto"
                    >
                        <button
                            disabled={processing}
                            className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 sm:py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 focus:bg-blue-700 active:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                        >
                            <Save className="h-4 w-4 mr-2" />
                            Guardar cambios
                        </button>
                    </Tooltip>
                </div>
            </form>
        </section>
    );
}
