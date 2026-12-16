import { useState } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import AuthSplitLayout from '@/Layouts/AuthSplitLayout';
import InputError from '@/Components/InputError';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, ShieldAlert } from 'lucide-react';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const submit = (e) => {
        e.preventDefault();

        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <AuthSplitLayout
            headlineWhite="Definí tu nueva"
            headlineGold="contraseña."
            description="Creá una contraseña segura que cumpla con los estándares de seguridad de SEJ Consultora."
            topRightText="NUEVA CLAVE"
        >
            <Head title="Restablecer Contraseña - SEJ Consultora" />

            {/* Encabezado del Formulario */}
            <div className="mb-8 animate-fade-in-up-stagger">
                <div className="lg:hidden inline-flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-full border border-[#C9A144]/60 flex items-center justify-center">
                        <span className="w-2 h-2 rounded-full bg-[#C9A144] shadow-[0_0_6px_#C9A144]" />
                    </div>
                    <span className="text-xs font-bold tracking-[0.2em] uppercase text-[#C9A144]">
                        SEJ Consultora
                    </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight leading-tight">
                    Restablecé tu<br />
                    contraseña
                </h2>
                <p className="mt-2.5 text-sm text-gray-500 font-normal">
                    Ingresá tu correo electrónico y elegí una nueva contraseña para tu cuenta.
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

            {/* Formulario */}
            <form onSubmit={submit} className="space-y-5">
                {/* Campo: Correo Electrónico */}
                <div className="animate-fade-in-up-stagger animation-delay-100">
                    <div className="flex items-center gap-1.5 mb-1.5">
                        <label
                            htmlFor="email"
                            className="block text-sm font-semibold text-gray-700"
                        >
                            Correo electrónico
                        </label>
                        <IconoAyuda text="Dirección de correo electrónico asociada a la solicitud de recuperación." />
                    </div>

                    <div className="relative">
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={data.email}
                            placeholder=""
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 pl-11 text-sm text-gray-800 placeholder-gray-400 focus:border-[#0A2342] focus:ring-2 focus:ring-[#0A2342]/10 transition-all outline-none bg-white"
                            autoComplete="username"
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        <Mail className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.8] pointer-events-none" />
                    </div>

                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                {/* Campo: Nueva Contraseña */}
                <div className="animate-fade-in-up-stagger animation-delay-150">
                    <div className="flex items-center gap-1.5 mb-1.5">
                        <label
                            htmlFor="password"
                            className="block text-sm font-semibold text-gray-700"
                        >
                            Nueva contraseña
                        </label>
                        <IconoAyuda text="Elija una contraseña segura de al menos 8 caracteres combinando letras y números." />
                    </div>

                    <div className="relative">
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            placeholder=""
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 pl-11 pr-11 text-sm text-gray-800 placeholder-gray-400 focus:border-[#0A2342] focus:ring-2 focus:ring-[#0A2342]/10 transition-all outline-none bg-white"
                            autoComplete="new-password"
                            autoFocus
                            onChange={(e) => setData('password', e.target.value)}
                            required
                        />
                        <Lock className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.8] pointer-events-none" />

                        <Tooltip
                            text={showPassword ? 'Ocultar contraseña.' : 'Mostrar contraseña.'}
                            position="left"
                            className="absolute right-3.5 top-1/2 -translate-y-1/2"
                        >
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="text-gray-400 hover:text-[#0A2342] transition-colors p-1 cursor-pointer active:scale-90"
                                tabIndex={-1}
                                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            >
                                <span className="inline-block transition-transform duration-200 hover:scale-110">
                                    {showPassword ? (
                                        <EyeOff className="w-5 h-5 stroke-[1.8]" />
                                    ) : (
                                        <Eye className="w-5 h-5 stroke-[1.8]" />
                                    )}
                                </span>
                            </button>
                        </Tooltip>
                    </div>

                    <InputError message={errors.password} className="mt-1.5" />
                </div>

                {/* Campo: Confirmar Contraseña */}
                <div className="animate-fade-in-up-stagger animation-delay-200">
                    <div className="flex items-center gap-1.5 mb-1.5">
                        <label
                            htmlFor="password_confirmation"
                            className="block text-sm font-semibold text-gray-700"
                        >
                            Confirmar nueva contraseña
                        </label>
                        <IconoAyuda text="Repita exactamente la nueva contraseña ingresada arriba." />
                    </div>

                    <div className="relative">
                        <input
                            id="password_confirmation"
                            type={showConfirmPassword ? 'text' : 'password'}
                            name="password_confirmation"
                            value={data.password_confirmation}
                            placeholder=""
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 pl-11 pr-11 text-sm text-gray-800 placeholder-gray-400 focus:border-[#0A2342] focus:ring-2 focus:ring-[#0A2342]/10 transition-all outline-none bg-white"
                            autoComplete="new-password"
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            required
                        />
                        <Lock className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.8] pointer-events-none" />

                        <Tooltip
                            text={showConfirmPassword ? 'Ocultar contraseña.' : 'Mostrar contraseña.'}
                            position="left"
                            className="absolute right-3.5 top-1/2 -translate-y-1/2"
                        >
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="text-gray-400 hover:text-[#0A2342] transition-colors p-1 cursor-pointer active:scale-90"
                                tabIndex={-1}
                                aria-label={showConfirmPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                            >
                                <span className="inline-block transition-transform duration-200 hover:scale-110">
                                    {showConfirmPassword ? (
                                        <EyeOff className="w-5 h-5 stroke-[1.8]" />
                                    ) : (
                                        <Eye className="w-5 h-5 stroke-[1.8]" />
                                    )}
                                </span>
                            </button>
                        </Tooltip>
                    </div>

                    <InputError message={errors.password_confirmation} className="mt-1.5" />
                </div>

                {/* Botón Principal */}
                <Tooltip
                    text={processing ? 'Restableciendo contraseña...' : 'Confirmar y guardar su nueva contraseña.'}
                    position="top"
                    className="w-full mt-6"
                >
                    <button
                        type="submit"
                        disabled={processing}
                        className="group w-full bg-[#0A2342] hover:bg-[#071930] text-white py-3.5 px-6 rounded-lg font-semibold text-sm flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer animate-fade-in-up-stagger animation-delay-250"
                    >
                        {processing ? (
                            <span>Guardando cambios...</span>
                        ) : (
                            <>
                                <span>Restablecer contraseña</span>
                                <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-1.5" />
                            </>
                        )}
                    </button>
                </Tooltip>

                {/* Volver al Login */}
                <div className="pt-4 text-center animate-fade-in-up-stagger animation-delay-300">
                    <Link
                        href={route('login')}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#0A2342] transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 stroke-[2]" />
                        <span>Volver a iniciar sesión</span>
                    </Link>
                </div>
            </form>
        </AuthSplitLayout>
    );
}
