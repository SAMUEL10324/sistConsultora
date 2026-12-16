import { useState } from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import AuthSplitLayout from '@/Layouts/AuthSplitLayout';
import InputError from '@/Components/InputError';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, EyeOff, ShieldAlert } from 'lucide-react';

export default function Login({ status, canResetPassword }) {
    const { props } = usePage();
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
    });

    const [showPassword, setShowPassword] = useState(false);

    const mensajeThrottle = errors.throttle || props.errors?.throttle;
    const mensajeCuentaDeshabilitada =
        errors.cuenta ||
        props.errors?.cuenta ||
        (!mensajeThrottle ? props.flash?.error : null);

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <AuthSplitLayout>
            <Head title="Ingresar - SEJ Consultora" />

            {/* Encabezado del Formulario */}
            <div className="mb-8 animate-fade-in-up-stagger">
                <img
                    src="/images/logo-sej.png"
                    alt="SEJ Consultora"
                    className="w-16 h-16 rounded-full object-cover shadow-md mb-4 lg:hidden"
                />
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A2342] tracking-tight leading-tight">
                    Ingresá a SEJ<br />
                    Consultora
                </h2>
                <p className="mt-2.5 text-sm text-gray-500 font-normal">
                    Continuá exactamente donde lo dejaste.
                </p>
            </div>

            {/* Mensaje de Estado de Sesión (ej. recuperación de contraseña exitosa) */}
            {status && (
                <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm font-medium text-emerald-800 animate-fade-in-up-stagger animation-delay-100 flex items-start gap-3 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                        <strong className="block font-semibold text-emerald-900 mb-0.5">Contraseña Actualizada</strong>
                        <span className="text-emerald-700 text-sm font-normal">
                            {status === 'passwords.reset' ? '¡Tu contraseña ha sido restablecida con éxito! Ya podés ingresar al sistema.' : status}
                        </span>
                    </div>
                </div>
            )}

            {/* Alerta de Cuenta Deshabilitada (Expulsión o Bloqueo en Login) */}
            {mensajeCuentaDeshabilitada && (
                <div
                    role="alert"
                    className="mb-6 rounded-xl bg-red-50 border border-red-200 border-l-4 border-l-red-600 p-4 text-sm text-red-800 animate-fade-in-up-stagger flex items-start gap-3 shadow-sm"
                >
                    <ShieldAlert className="w-5 h-5 text-red-600 mt-0.5 shrink-0 stroke-[2]" />
                    <div>
                        <strong className="block font-semibold text-red-900 mb-0.5">
                            Cuenta deshabilitada
                        </strong>
                        <span className="text-red-700 text-sm font-normal leading-relaxed">
                            {mensajeCuentaDeshabilitada}
                        </span>
                    </div>
                </div>
            )}

            {/* Alerta de Límite de Intentos (Rate Limiting) */}
            {mensajeThrottle && (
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
                            {mensajeThrottle}
                        </span>
                    </div>
                </div>
            )}

            {/* Formulario de Login */}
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
                        <IconoAyuda text="Ingrese el correo electrónico corporativo registrado en su cuenta de SEJ Consultora." />
                    </div>

                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        placeholder=""
                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:border-[#0A2342] focus:ring-2 focus:ring-[#0A2342]/10 transition-all outline-none bg-white"
                        autoComplete="username"
                        autoFocus
                        onChange={(e) => setData('email', e.target.value)}
                        required
                    />

                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                {/* Campo: Contraseña con Toggle SHOW / HIDE */}
                <div className="animate-fade-in-up-stagger animation-delay-200">
                    <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-1.5">
                            <label
                                htmlFor="password"
                                className="text-sm font-semibold text-gray-700"
                            >
                                Contraseña
                            </label>
                            <IconoAyuda text="Ingrese su contraseña personal o temporal asignada para iniciar sesión." />
                        </div>

                        {canResetPassword && (
                            <Link
                                href={route('password.request')}
                                className="text-xs font-semibold text-[#C9A144] hover:text-[#B5903D] transition-colors"
                            >
                                ¿Olvidaste tu contraseña?
                            </Link>
                        )}
                    </div>

                    <div className="relative">
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            name="password"
                            value={data.password}
                            placeholder=""
                            className="w-full rounded-lg border border-gray-200 px-4 py-3 pr-11 text-sm text-gray-800 placeholder-gray-400 focus:border-[#0A2342] focus:ring-2 focus:ring-[#0A2342]/10 transition-all outline-none bg-white"
                            autoComplete="current-password"
                            onChange={(e) => setData('password', e.target.value)}
                            required
                        />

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

                {/* Botón Principal: Ingresar */}
                <Tooltip
                    text={processing ? 'Validando credenciales...' : 'Iniciar sesión en el panel de SEJ Consultora.'}
                    position="top"
                    className="w-full mt-6"
                >
                    <button
                        type="submit"
                        disabled={processing}
                        className="group w-full bg-[#0A2342] hover:bg-[#071930] text-white py-3.5 px-6 rounded-lg font-semibold text-sm flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer animate-fade-in-up-stagger animation-delay-300"
                    >
                        {processing ? (
                            <span>Ingresando...</span>
                        ) : (
                            <>
                                <span>Ingresar</span>
                                <ArrowRight className="w-4 h-4 stroke-[2.2] transition-transform duration-200 group-hover:translate-x-1.5" />
                            </>
                        )}
                    </button>
                </Tooltip>

                {/* Regresar al inicio */}
                <div className="pt-2 text-center animate-fade-in-up-stagger animation-delay-300">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-[#0A2342] transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:-translate-x-1" />
                        <span>Regresar al inicio</span>
                    </Link>
                </div>
            </form>


        </AuthSplitLayout>
    );
}
