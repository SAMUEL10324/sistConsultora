import DangerButton from '@/Components/DangerButton';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import Modal from '@/Components/Modal';
import SecondaryButton from '@/Components/SecondaryButton';
import TextInput from '@/Components/TextInput';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { useForm } from '@inertiajs/react';
import { useRef, useState } from 'react';
import { AlertCircle } from 'lucide-react';

export default function DeleteUserForm({ className = '' }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: '',
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route('profile.destroy'), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);

        clearErrors();
        reset();
    };

    return (
        <section className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}>
            <div className="flex items-start sm:items-center gap-4">
                <div className="flex-shrink-0 p-3 bg-red-50 text-red-600 rounded-lg">
                    <AlertCircle size={24} />
                </div>
                <div>
                    <h2 className="text-base font-semibold text-gray-900">
                        Eliminar cuenta
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Acción permanente. Todos sus datos serán borrados del sistema.
                    </p>
                </div>
            </div>

            <Tooltip text="Iniciar el proceso irreversible para eliminar esta cuenta." position="left" className="self-end sm:self-auto shrink-0">
                <button
                    type="button"
                    onClick={confirmUserDeletion}
                    className="text-red-600 font-semibold text-sm hover:text-red-800 transition-colors whitespace-nowrap"
                >
                    Solicitar baja
                </button>
            </Tooltip>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form onSubmit={deleteUser} className="p-6">
                    <h2 className="text-lg font-medium text-gray-900">
                        ¿Estás seguro de que quieres eliminar tu cuenta?
                    </h2>

                    <p className="mt-1 text-sm text-gray-600">
                        Una vez que tu cuenta sea eliminada, todos sus recursos y datos serán eliminados permanentemente. Por favor, introduce tu contraseña para confirmar que deseas eliminar tu cuenta de forma permanente.
                    </p>

                    <div className="mt-6">
                        <div className="flex items-center gap-1.5 mb-1.5">
                            <InputLabel
                                htmlFor="password"
                                value="Contraseña actual"
                                className="text-xs font-semibold text-gray-600 uppercase"
                            />
                            <IconoAyuda text="Ingrese su contraseña actual para confirmar la eliminación definitiva de la cuenta." />
                        </div>

                        <TextInput
                            id="password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) =>
                                setData('password', e.target.value)
                            }
                            className="mt-1 block w-full sm:w-3/4"
                            isFocused
                            placeholder=""
                        />

                        <InputError
                            message={errors.password}
                            className="mt-2"
                        />
                    </div>

                    <div className="mt-6 flex justify-end gap-3">
                        <Tooltip text="Cancelar y mantener activa la cuenta." position="top">
                            <SecondaryButton onClick={closeModal}>
                                Cancelar
                            </SecondaryButton>
                        </Tooltip>

                        <Tooltip text="Confirmar eliminación permanente de la cuenta y sus datos." position="top">
                            <DangerButton disabled={processing}>
                                Eliminar Cuenta
                            </DangerButton>
                        </Tooltip>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
