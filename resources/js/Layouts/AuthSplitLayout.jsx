import React from 'react';
import { Link } from '@inertiajs/react';

export default function AuthSplitLayout({
    children,
    badge = 'SEJ / CONSULTORA',
    headlineWhite = 'Ideas que',
    headlineGold = 'transforman.',
    description = 'Acompañamos a organizaciones y equipos a construir decisiones con visión y propósito.',
    footerTag = 'CONSULTORÍA ESTRATÉGICA  |  SEJ 2026',
    topRightText = 'ACCESO SEGURO',
    topLeftText = 'PORTAL DE GESTIÓN',
}) {
    return (
        <div className="min-h-screen w-full flex flex-col lg:flex-row font-sans bg-white">
            {/* Panel Izquierdo - Identidad de Marca SEJ Consultora */}
            <div className="relative hidden lg:flex lg:w-1/2 bg-[#06152B] text-white flex-col justify-between p-12 xl:p-16 overflow-hidden select-none">
                {/* Cuadrícula sutil técnica de fondo */}
                <div
                    className="absolute inset-0 opacity-[0.035] pointer-events-none"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, #ffffff 1px, transparent 1px),
                            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
                        `,
                        backgroundSize: '48px 48px',
                    }}
                />

                {/* Resplandor radial de luz ambiental (Aura esmeralda / dorada) */}
                <div
                    className="absolute top-1/3 left-1/3 w-[550px] h-[550px] rounded-full pointer-events-none blur-3xl opacity-35 animate-pulse-subtle"
                    style={{
                        background: 'radial-gradient(circle, rgba(34, 139, 115, 0.45) 0%, rgba(201, 161, 68, 0.25) 45%, transparent 70%)',
                    }}
                />

                {/* Órbitas vectoriales SVG geométricas */}
                <svg
                    className="absolute inset-0 w-full h-full pointer-events-none opacity-30"
                    viewBox="0 0 700 700"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <g className="animate-spin-slow">
                        <ellipse
                            cx="380"
                            cy="360"
                            rx="310"
                            ry="170"
                            transform="rotate(-28 380 360)"
                            stroke="#C9A144"
                            strokeWidth="1.2"
                            strokeDasharray="4 4"
                        />
                    </g>
                    <g className="animate-spin-reverse-slow">
                        <ellipse
                            cx="360"
                            cy="340"
                            rx="350"
                            ry="210"
                            transform="rotate(-15 360 340)"
                            stroke="#94A3B8"
                            strokeWidth="1"
                        />
                    </g>
                    <g className="animate-spin-slow">
                        <ellipse
                            cx="340"
                            cy="330"
                            rx="260"
                            ry="140"
                            transform="rotate(-40 340 330)"
                            stroke="#C9A144"
                            strokeWidth="1"
                        />
                    </g>
                </svg>

                {/* Espaciador superior para mantener el centrado vertical con justify-between */}
                <div className="relative z-10" />

                {/* Contenido Central: Logo Oficial, Gran Titular y Párrafo */}
                <div className="relative z-10 max-w-lg my-auto py-8">
                    <div className="mb-6 animate-fade-in-up-stagger">
                        <Link href="/" className="inline-block group">
                            <img
                                src="/images/logo-sej.png"
                                alt="SEJ Consultora"
                                className="w-28 h-28 rounded-full object-cover shadow-xl transition-transform duration-300 group-hover:scale-105"
                            />
                        </Link>
                    </div>

                    <div className="inline-block mb-6 animate-fade-in-up-stagger">
                        <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#C9A144]">
                            {badge}
                        </span>
                    </div>

                    <h1 className="text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.08] text-white animate-fade-in-up-stagger animation-delay-150">
                        {headlineWhite}{' '}
                        <span className="text-[#C9A144] block">
                            {headlineGold}
                        </span>
                    </h1>

                    <p className="mt-7 text-slate-300 text-base xl:text-lg leading-relaxed font-normal max-w-md animate-fade-in-up-stagger animation-delay-250">
                        {description}
                    </p>
                </div>

                {/* Pie Inferior Izquierdo: Etiqueta Institucional */}
                <div className="relative z-10 flex items-center gap-3 animate-fade-in-up-stagger animation-delay-300">
                    <span className="w-2 h-2 rounded-full bg-[#C9A144] shadow-[0_0_6px_#C9A144]" />
                    <span className="text-xs font-semibold tracking-[0.25em] text-[#C9A144] uppercase">
                        {footerTag}
                    </span>
                </div>
            </div>

            {/* Panel Derecho - Formulario Interactivo */}
            <div className="w-full lg:w-1/2 min-h-screen flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-16 bg-white">
                {/* Barra Superior */}
                <div className="w-full max-w-md mx-auto flex items-center justify-between pb-4 border-b border-gray-100 animate-fade-in-up-stagger">
                    <span className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
                        {topLeftText}
                    </span>
                    <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#C9A144]">
                        {topRightText}
                    </span>
                </div>

                {/* Contenido Principal (Formulario Inyectado) */}
                <div className="w-full max-w-md mx-auto my-auto py-8">
                    {children}
                </div>

                {/* Pie Legal Inferior */}
                <div className="w-full max-w-md mx-auto pt-6 text-center text-xs text-gray-400 animate-fade-in-up-stagger animation-delay-300">
                    Al continuar, aceptás nuestros{' '}
                    <a
                        href={route('terminos.legales')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-gray-500 hover:text-[#0A2342] underline transition-colors"
                    >
                        Términos
                    </a>{' '}
                    y{' '}
                    <a
                        href={route('politica.privacidad')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-gray-500 hover:text-[#0A2342] underline transition-colors"
                    >
                        Política de privacidad
                    </a>
                    .
                </div>
            </div>
        </div>
    );
}
