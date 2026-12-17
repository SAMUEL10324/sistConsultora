import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { Transition } from '@headlessui/react';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { ShieldCheck, Lock, Key, Info, Eye, EyeOff } from 'lucide-react';

export default function UpdatePasswordForm({ className = '' }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const [showPasswords, setShowPasswords] = useState(false);

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route('password.update'), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset('password', 'password_confirmation');
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset('current_password');
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    const inputType = showPasswords ? "text" : "password";

    return (
        <section className={className}>
            <header className="flex items-start gap-4">
                <div className="flex-shrink-0 p-3 bg-yellow-50 text-yellow-600 rounded-lg">
                    <ShieldCheck size={24} />
                </div>
                <div>
                    <h2 className="text-lg font-medium text-gray-900">
                        Actualización de contraseña
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Asegúrese de que su cuenta esté utilizando una contraseña larga y aleatoria para mantenerse segura.
                    </p>
                </div>
            </header>

            <form onSubmit={updatePassword} className="mt-8 space-y-6">
                <div>
                    <div className="flex items-center gap-1.5 mb-2">
                        <InputLabel
                            htmlFor="current_password"
                            value="CONTRASEÑA ACTUAL"
                            className="text-xs font-semibold text-gray-600 uppercase"
                        />
                        <IconoAyuda text="Ingrese la contraseña que utiliza actualmente para validar su identidad." />
                    </div>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-gray-400" />
                        </div>
                        <TextInput
                            id="current_password"
                            ref={currentPasswordInput}
                            value={data.current_password}
                            onChange={(e) =>
                                setData('current_password', e.target.value)
                            }
                            type={inputType}
                            className="pl-10 block w-full border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            autoComplete="current-password"
                        />
                    </div>
                    <InputError
                        message={errors.current_password}
                        className="mt-2"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <InputLabel htmlFor="password" value="NUEVA CONTRASEÑA" className="text-xs font-semibold text-gray-600 uppercase" />
                            <IconoAyuda text="Mínimo 8 caracteres; se recomienda incluir mayúsculas, números y símbolos especiales." />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Key className="h-5 w-5 text-gray-400" />
                            </div>
                            <TextInput
                                id="password"
                                ref={passwordInput}
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                type={inputType}
                                className="pl-10 block w-full border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                autoComplete="new-password"
                            />
                        </div>
                        <InputError message={errors.password} className="mt-2" />
                    </div>

                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <InputLabel
                                htmlFor="password_confirmation"
                                value="CONFIRMAR NUEVA CONTRASEÑA"
                                className="text-xs font-semibold text-gray-600 uppercase"
                            />
                            <IconoAyuda text="Vuelva a escribir la nueva contraseña exactamente igual para evitar errores." />
                        </div>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Key className="h-5 w-5 text-gray-400" />
                            </div>
                            <TextInput
                                id="password_confirmation"
                                value={data.password_confirmation}
                                onChange={(e) =>
                                    setData('password_confirmation', e.target.value)
                                }
                                type={inputType}
                                className="pl-10 block w-full border-gray-200 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                autoComplete="new-password"
                            />
                        </div>
                        <InputError
                            message={errors.password_confirmation}
                            className="mt-2"
                        />
                    </div>
                </div>

                {/* Info Box */}
                <div className="bg-gray-50 border border-gray-100 rounded-lg p-4 flex gap-3">
                    <Info className="h-5 w-5 text-blue-500 flex-shrink-0" />
                    <p className="text-sm text-gray-600">
                        La contraseña debe tener al menos 8 caracteres, incluir una letra mayúscula, un número y un símbolo especial.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
                    <label className="flex items-center cursor-pointer">
                        <Tooltip text={showPasswords ? 'Ocultar contraseñas escritas.' : 'Mostrar temporalmente las contraseñas escritas.'} position="top">
                            <button
                                type="button"
                                onClick={() => setShowPasswords(!showPasswords)}
                                className="mr-2 text-gray-400 hover:text-gray-600 focus:outline-none"
                            >
                                {showPasswords ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                            </button>
                        </Tooltip>
                        <span className="text-sm text-gray-600">Mostrar contraseñas</span>
                    </label>

                    <div className="flex items-center justify-end gap-4 w-full sm:w-auto">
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
                            text={processing ? 'Actualizando contraseña...' : 'Guardar la nueva contraseña para esta cuenta.'}
                            position="top"
                            className="w-full sm:w-auto"
                        >
                            <button
                                disabled={processing}
                                className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 sm:py-2 bg-[#0B1B3D] border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-900 focus:bg-blue-900 active:bg-blue-950 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                            >
                                Actualizar contraseña
                            </button>
                        </Tooltip>
                    </div>
                </div>
            </form>
        </section>
    );
}
