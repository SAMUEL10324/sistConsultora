import { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AuthSplitLayout from '@/Layouts/AuthSplitLayout';
import InputError from '@/Components/InputError';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { toastExito } from '@/composables/useToast';
import {
    ArrowRight,
    Eye,
    EyeOff,
    Loader2,
    Lock,
    LogOut,
    ShieldAlert,
} from 'lucide-react';

export default function CambiarContrasenaObligatorio() {
    const { auth } = usePage().props;
    const usuario = auth?.user;

    const { data, setData, put, processing, errors, reset } = useForm({
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();

        put(route('password.force.update'), {
            onSuccess: () => {
                toastExito(
                    'Contraseña actualizada correctamente. Ya puede operar en el sistema.',
                    'Seguridad de Cuenta'
                );
            },
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthSplitLayout
            headlineWhite="Definí tu nueva"
            headlineGold="contraseña."
            description="Por políticas de seguridad de SEJ Consultora, establecé una contraseña personal definitiva para comenzar a operar en el sistema."
            topLeftText="SEGURIDAD DE CUENTA"
            topRightText="PRIMER INGRESO"
        >
            <Head title="Cambio Obligatorio de Contraseña - SEJ Consultora" />

            {/* Encabezado */}
            <div className="mb-6 animate-fade-in-up-stagger">
                <img
                    src="/images/logo-sej.png"
                    alt="SEJ Consultora"
                    className="w-16 h-16 rounded-full object-cover shadow-md mb-4 lg:hidden"
                />
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102f56] tracking-tight leading-tight">
                    Cambio Obligatorio de Contraseña
                </h2>
                {usuario?.email && (
                    <p className="mt-2 text-sm text-slate-500">
                        Cuenta:{' '}
                        <span className="font-semibold text-[#102f56]">
                            {usuario.email}
                        </span>
                    </p>
                )}
            </div>

            {/* Banner informativo/de advertencia corporativo */}
            <div className="mb-6 rounded-xl bg-[#fffbeb] border border-[#d4a72c]/40 border-l-4 border-l-[#d4a72c] p-4 shadow-sm animate-fade-in-up-stagger animation-delay-100 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#d4a72c] mt-0.5 shrink-0 stroke-[2]" />
                <p className="text-sm text-[#102f56] leading-relaxed">
                    Por razones de seguridad, ingresó con una contraseña temporal.
                    Debe establecer una nueva contraseña personal antes de acceder
                    al sistema.
                </p>
            </div>

            {/* Alerta de Límite de Intentos (Rate Limiting) */}
            {errors.throttle && (
                <div
                    role="alert"
                    className="mb-6 rounded-xl bg-red-50 border border-red-200 border-l-4 border-l-red-600 p-4 text-sm text-red-800 animate-fade-in-up-stagger flex items-start gap-3 shadow-sm"
                >
                    <ShieldAlert className="w-5 h-5 text-red-600 mt-0.5 shrink-0 stroke-[2]" />
                    <div>
                        <strong className="block font-semibold text-red-900 mb-0.5">
                            Límite de intentos alcanzado
                        </strong>
                        <span className="text-red-700 text-sm font-normal leading-relaxed">
                            {errors.throttle}
                        </span>
                    </div>
                </div>
            )}

            {/* Tarjeta del Formulario */}
            <div className="rounded-xl bg-[#f5f7fb]/60 border border-slate-200/80 p-6 shadow-lg animate-fade-in-up-stagger animation-delay-150">
                <form onSubmit={submit} className="space-y-5">
                    {/* Campo: Nueva Contraseña */}
                    <div>
                        <div className="flex items-center gap-1.5 mb-1.5">
                            <label
                                htmlFor="password"
                                className="block text-sm font-semibold text-[#102f56]"
                            >
                                Nueva Contraseña
                            </label>
                            <IconoAyuda text="Defina una contraseña definitiva de al menos 8 caracteres para reemplazar la clave temporal." />
                        </div>

                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                value={data.password}
                                placeholder=""
                                className="w-full rounded-lg border border-slate-200 px-4 py-3 pl-11 pr-11 text-sm text-slate-800 placeholder-slate-400 focus:border-[#102f56] focus:ring-2 focus:ring-[#102f56]/15 transition-all outline-none bg-white"
                                autoComplete="new-password"
                                autoFocus
                                onChange={(e) => setData('password', e.target.value)}
                                required
                            />
                            <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.8] pointer-events-none" />

                            <Tooltip
                                text={showPassword ? 'Ocultar nueva contraseña.' : 'Mostrar nueva contraseña.'}
                                position="left"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2"
                            >
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="text-slate-400 hover:text-[#102f56] transition-colors p-1 cursor-pointer active:scale-90"
                                    tabIndex={-1}
                                    aria-label={
                                        showPassword
                                            ? 'Ocultar nueva contraseña'
                                            : 'Mostrar nueva contraseña'
                                    }
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5 stroke-[1.8]" />
                                    ) : (
                                        <Eye className="w-5 h-5 stroke-[1.8]" />
                                    )}
                                </button>
                            </Tooltip>
                        </div>

                        <InputError message={errors.password} className="mt-1.5" />
                    </div>

                    {/* Campo: Confirmar Nueva Contraseña */}
                    <div>
                        <div className="flex items-center gap-1.5 mb-1.5">
                            <label
                                htmlFor="password_confirmation"
                                className="block text-sm font-semibold text-[#102f56]"
                            >
                                Confirmar Nueva Contraseña
                            </label>
                            <IconoAyuda text="Vuelva a ingresar exactamente la misma contraseña nueva para confirmarla." />
                        </div>

                        <div className="relative">
                            <input
                                id="password_confirmation"
                                type={showConfirmPassword ? 'text' : 'password'}
                                name="password_confirmation"
                                value={data.password_confirmation}
                                placeholder=""
                                className="w-full rounded-lg border border-slate-200 px-4 py-3 pl-11 pr-11 text-sm text-slate-800 placeholder-slate-400 focus:border-[#102f56] focus:ring-2 focus:ring-[#102f56]/15 transition-all outline-none bg-white"
                                autoComplete="new-password"
                                onChange={(e) =>
                                    setData('password_confirmation', e.target.value)
                                }
                                required
                            />
                            <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.8] pointer-events-none" />

                            <Tooltip
                                text={showConfirmPassword ? 'Ocultar confirmación.' : 'Mostrar confirmación.'}
                                position="left"
                                className="absolute right-3.5 top-1/2 -translate-y-1/2"
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                    className="text-slate-400 hover:text-[#102f56] transition-colors p-1 cursor-pointer active:scale-90"
                                    tabIndex={-1}
                                    aria-label={
                                        showConfirmPassword
                                            ? 'Ocultar confirmación de contraseña'
                                            : 'Mostrar confirmación de contraseña'
                                    }
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff className="w-5 h-5 stroke-[1.8]" />
                                    ) : (
                                        <Eye className="w-5 h-5 stroke-[1.8]" />
                                    )}
                                </button>
                            </Tooltip>
                        </div>

                        <InputError
                            message={errors.password_confirmation}
                            className="mt-1.5"
                        />
                    </div>

                    {/* Botón Principal */}
                    <Tooltip
                        text={processing ? 'Actualizando clave...' : 'Establecer la contraseña definitiva y acceder al sistema.'}
                        position="top"
                        className="w-full mt-2"
                    >
                        <button
                            type="submit"
                            disabled={processing}
                            className="group w-full bg-[#102f56] hover:bg-[#0a2342] text-white py-3.5 px-6 rounded-lg font-semibold text-sm flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Guardando...</span>
                                </>
                            ) : (
                                <>
                                    <span>Guardar Nueva Contraseña</span>
                                    <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-1.5" />
                                </>
                            )}
                        </button>
                    </Tooltip>
                </form>
            </div>

            {/* Enlace discreto de Cerrar sesión */}
            <div className="pt-5 text-center animate-fade-in-up-stagger animation-delay-250">
                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-[#102f56] transition-colors cursor-pointer"
                >
                    <LogOut className="w-4 h-4 stroke-[2]" />
                    <span>Cerrar sesión</span>
                </Link>
            </div>
        </AuthSplitLayout>
    );
}
