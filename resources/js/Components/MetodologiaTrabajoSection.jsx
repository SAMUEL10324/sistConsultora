import { Settings, FileText, Check } from 'lucide-react';

function ClipboardIllustration() {
    return (
        <svg
            viewBox="0 0 112 124"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 select-none"
            aria-hidden="true"
        >
            {/* Base tablero */}
            <rect
                x="14"
                y="16"
                width="74"
                height="94"
                rx="10"
                fill="#0A2342"
            />
            {/* Hoja interior */}
            <rect
                x="22"
                y="26"
                width="58"
                height="76"
                rx="4"
                fill="#FFFFFF"
            />
            {/* Clip superior */}
            <rect x="36" y="8" width="30" height="16" rx="4" fill="#0A2342" />
            <rect x="44" y="13" width="14" height="5" rx="2.5" fill="#C9A144" />
            {/* Líneas del documento */}
            <rect x="31" y="40" width="40" height="5" rx="2.5" fill="#0A2342" />
            <rect x="31" y="53" width="40" height="5" rx="2.5" fill="#0A2342" opacity="0.85" />
            <rect x="31" y="66" width="34" height="5" rx="2.5" fill="#0A2342" opacity="0.7" />
            <rect x="31" y="79" width="24" height="5" rx="2.5" fill="#0A2342" opacity="0.55" />
            {/* Sello dorado de verificación */}
            <circle
                cx="86"
                cy="96"
                r="19"
                fill="#C9A144"
                stroke="#FFFFFF"
                strokeWidth="3.5"
            />
            <path
                d="M78 96.5L83.5 102L95 90.5"
                stroke="#FFFFFF"
                strokeWidth="3.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function ManualIllustration() {
    return (
        <svg
            viewBox="0 0 124 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-24 h-28 sm:w-28 sm:h-32 shrink-0 select-none"
            aria-hidden="true"
        >
            {/* Carpeta dorada posterior */}
            <rect
                x="14"
                y="22"
                width="74"
                height="94"
                rx="6"
                transform="rotate(-7 14 22)"
                fill="#E3C16F"
                stroke="#C9A144"
                strokeWidth="2"
            />
            {/* Página intermedia */}
            <rect
                x="32"
                y="12"
                width="76"
                height="96"
                rx="6"
                transform="rotate(6 32 12)"
                fill="#F8FAFC"
                stroke="#0A2342"
                strokeWidth="2.5"
            />
            {/* Portada del manual */}
            <g transform="rotate(6 32 12)">
                <rect
                    x="27"
                    y="19"
                    width="76"
                    height="96"
                    rx="6"
                    fill="#FFFFFF"
                    stroke="#0A2342"
                    strokeWidth="3"
                />
                <text
                    x="65"
                    y="43"
                    textAnchor="middle"
                    fill="#0A2342"
                    fontSize="13.5"
                    fontWeight="800"
                    fontFamily="Inter, system-ui, sans-serif"
                    letterSpacing="0.8"
                >
                    MANUAL
                </text>
                <rect x="40" y="53" width="50" height="4.5" rx="2.25" fill="#0A2342" opacity="0.85" />
                <rect x="40" y="64" width="44" height="4.5" rx="2.25" fill="#0A2342" opacity="0.7" />
                <rect x="40" y="75" width="30" height="4.5" rx="2.25" fill="#0A2342" opacity="0.55" />
                {/* Engranaje en la esquina inferior derecha */}
                <g transform="translate(79, 91)">
                    <circle cx="0" cy="0" r="11" fill="#0A2342" />
                    <circle cx="0" cy="0" r="4.5" fill="#FFFFFF" />
                    <rect x="-2" y="-14" width="4" height="5" rx="1" fill="#0A2342" />
                    <rect x="-2" y="9" width="4" height="5" rx="1" fill="#0A2342" />
                    <rect x="-14" y="-2" width="5" height="4" rx="1" fill="#0A2342" />
                    <rect x="9" y="-2" width="5" height="4" rx="1" fill="#0A2342" />
                    <rect x="-2" y="-14" width="4" height="5" rx="1" fill="#0A2342" transform="rotate(45)" />
                    <rect x="-2" y="9" width="4" height="5" rx="1" fill="#0A2342" transform="rotate(45)" />
                    <rect x="-14" y="-2" width="5" height="4" rx="1" fill="#0A2342" transform="rotate(45)" />
                    <rect x="9" y="-2" width="5" height="4" rx="1" fill="#0A2342" transform="rotate(45)" />
                </g>
            </g>
        </svg>
    );
}

export default function MetodologiaTrabajoSection({ bloques = [] }) {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {bloques.map((bloque) => {
                const HeaderIcon = bloque.icono === 'settings' ? Settings : FileText;

                return (
                    <article
                        key={bloque.id}
                        className="bg-white rounded-2xl border border-amber-500/25 shadow-card hover:shadow-xl hover:border-sej-accent/50 transition-all duration-300 overflow-hidden flex flex-col"
                    >
                        {/* Encabezado estilizado azul marino + dorado */}
                        <div className="bg-gradient-to-r from-amber-50 via-amber-50/70 to-white px-6 py-4 border-b border-amber-200/60 flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-full bg-sej-primary text-sej-accent flex items-center justify-center shadow-md ring-2 ring-sej-accent/30 shrink-0">
                                <HeaderIcon className="w-5 h-5" strokeWidth={2} />
                            </div>
                            <h3 className="bg-sej-primary text-white text-sm sm:text-base font-extrabold uppercase tracking-wide px-5 py-2 rounded-xl shadow-sm leading-snug">
                                {bloque.titulo}
                            </h3>
                        </div>

                        {/* Contenido */}
                        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                            <p className="text-sm sm:text-base text-gray-700 leading-relaxed font-medium">
                                {bloque.descripcion}
                            </p>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 flex-1">
                                <ul className="space-y-3 flex-1">
                                    {bloque.items.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-3">
                                            <span className="w-5 h-5 rounded-full bg-sej-accent text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                                                <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                            </span>
                                            <span className="text-sm text-gray-700 leading-snug">
                                                {item}
                                            </span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="hidden sm:block w-px self-stretch bg-gradient-to-b from-transparent via-sej-accent/50 to-transparent" />

                                <div className="self-center sm:self-center">
                                    {bloque.ilustracion === 'clipboard' ? (
                                        <ClipboardIllustration />
                                    ) : (
                                        <ManualIllustration />
                                    )}
                                </div>
                            </div>
                        </div>
                    </article>
                );
            })}
        </div>
    );
}
