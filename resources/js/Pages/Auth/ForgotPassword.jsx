import { Head, Link, useForm } from '@inertiajs/react';
import AuthSplitLayout from '@/Layouts/AuthSplitLayout';
import InputError from '@/Components/InputError';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, ShieldAlert } from 'lucide-react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <AuthSplitLayout
            headlineWhite="Recuperá tu"
            headlineGold="acceso."
            description="Te ayudamos a restablecer tu contraseña para que puedas volver a ingresar al sistema de forma segura."
            topRightText="RECUPERACIÓN"
        >
            <Head title="Recuperar Contraseña - SEJ Consultora" />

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
                    ¿Olvidaste tu<br />
                    contraseña?
                </h2>
                <p className="mt-2.5 text-sm text-gray-500 font-normal">
                    No te preocupes. Ingresá tu correo electrónico y te enviaremos un enlace seguro para crear una nueva.
                </p>
            </div>

            {/* Mensaje de Estado / Éxito */}
            {status && (
                <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm font-medium text-emerald-800 animate-fade-in-up-stagger animation-delay-100 flex items-start gap-3 shadow-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 mt-0.5 shrink-0" />
                    <div>
                        <strong className="block font-semibold text-emerald-900 mb-0.5">Correo Enviado</strong>
                        <span className="text-emerald-700 text-sm font-normal">
                            {status === 'passwords.sent' ? 'Te enviamos por correo el enlace para restablecer tu contraseña. Revisá tu bandeja de entrada o spam.' : status}
                        </span>
                    </div>
                </div>
            )}

            {/* Alerta de Límite de Intentos (Rate Limiting) */}
            {errors.throttle && (
                <div
                    role="alert"
                    className="mb-6 rounded-xl bg-red-50 border border-red-200 border-l-4 border-l-red-600 p-4 text-sm text-red-800 animate-fade-in-up-stagger flex items-start gap-3 shadow-sm"
                >
                    <ShieldAlert className="w-5 h-5 text-red-600 mt-0.5 shrink-0 stroke-[2]" />
                    <div>
                        <strong className="block font-semibold text-red-900 mb-0.5">
                            Límite de solicitudes alcanzado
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
                        <IconoAyuda text="Ingrese el correo electrónico asociado a su cuenta para recibir el enlace de restablecimiento." />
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
                            autoFocus
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        <Mail className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[1.8] pointer-events-none" />
                    </div>

                    <InputError message={errors.email} className="mt-1.5" />
                </div>

                {/* Botón Principal */}
                <Tooltip
                    text={processing ? 'Enviando enlace...' : 'Enviar un enlace seguro de recuperación a su casilla de correo.'}
                    position="top"
                    className="w-full mt-6"
                >
                    <button
                        type="submit"
                        disabled={processing}
                        className="group w-full bg-[#0A2342] hover:bg-[#071930] text-white py-3.5 px-6 rounded-lg font-semibold text-sm flex items-center justify-center gap-2.5 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer animate-fade-in-up-stagger animation-delay-200"
                    >
                        {processing ? (
                            <span>Enviando enlace...</span>
                        ) : (
                            <>
                                <span>Enviar enlace de recuperación</span>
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
