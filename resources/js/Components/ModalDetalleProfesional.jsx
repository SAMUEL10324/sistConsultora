import React, { useEffect } from 'react';
import { Link } from '@inertiajs/react';
import {
    X,
    ArrowLeft,
    MapPin,
    Award,
    Briefcase,
    GraduationCap,
    CheckCircle2,
    Clock,
    Globe,
    Calendar,
    ShieldCheck,
    Sparkles,
    Send,
    TrendingUp,
} from 'lucide-react';

export default function ModalDetalleProfesional({
    profesional,
    especialista,
    isOpen,
    onClose,
    esVistaPrevia = false,
}) {
    const prof = profesional || especialista;

    // Cerrar con Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen || !prof) return null;

    // Respetar toggles de visibilidad (por defecto true si no están definidos)
    const vis = prof.visibilidad || {};
    const mostrarExperiencia = vis.mostrarExperiencia !== false;
    const mostrarCasosExito = vis.mostrarCasosExito !== false;
    const mostrarPosgrados = vis.mostrarPosgrados !== false;
    const mostrarMetricas = vis.mostrarMetricas !== false;
    const mostrarDisponibilidad = vis.mostrarDisponibilidad !== false;

    // Tags de especialidades
    const tags = Array.isArray(prof.tags)
        ? prof.tags
        : typeof prof.tags === 'string'
            ? prof.tags
                .split(',')
                .map((t) => t.trim())
                .filter(Boolean)
            : [];

    // Posgrados
    const posgrados = prof.posgrados || [];

    // Casos de éxito
    const casosExito = prof.casosExito || [];

    return (
        <div
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-sm flex justify-center items-start p-3 sm:p-6 lg:p-8 animate-fadeIn"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="bg-white w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden my-4 sm:my-6 border border-slate-100 relative text-slate-800">
                {/* Banner de Vista Previa si aplica */}
                {esVistaPrevia && (
                    <div className="bg-amber-500 text-white px-6 py-2.5 flex items-center justify-between text-xs font-semibold shadow-inner">
                        <div className="flex items-center gap-2">
                            <Sparkles className="w-4 h-4 animate-spin" />
                            <span>
                                VISTA PREVIA EN VIVO: Así se visualiza su perfil en la landing pública respetando sus toggles de privacidad.
                            </span>
                        </div>
                        <span className="bg-amber-700/50 px-2.5 py-0.5 rounded-full text-[11px] uppercase tracking-wider font-bold">
                            Modo Simulador
                        </span>
                    </div>
                )}

                {/* Barra Superior de Navegación y Cierre */}
                <div className="bg-slate-50/80 border-b border-slate-200/80 px-6 py-3.5 flex items-center justify-between backdrop-blur-md sticky top-0 z-10">
                    <button
                        onClick={onClose}
                        className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-blue-600 transition cursor-pointer group"
                    >
                        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        <span>Volver al Directorio</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                            Validado por SEJ Consultora
                        </span>

                        <button
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-600 hover:text-slate-900 flex items-center justify-center transition cursor-pointer"
                            aria-label="Cerrar modal"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Contenido en Rejilla 12 Columnas */}
                <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* COLUMNA IZQUIERDA: Tarjeta Personal y Datos Clave */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white rounded-2xl p-6 text-center border border-slate-200 shadow-sm relative overflow-hidden">
                            {/* Accent decorativo superior */}
                            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-amber-500" />

                            {/* Foto de Perfil */}
                            <div className="relative inline-block mt-2 mb-4">
                                <img
                                    src={
                                        prof.image ||
                                        'https://images.unsplash.com/photo-1560250097-0b93528c311a?fit=crop&w=400&h=400&q=80'
                                    }
                                    alt={prof.name}
                                    className="w-32 h-32 rounded-2xl mx-auto object-cover shadow-md border-4 border-white ring-2 ring-slate-100"
                                />
                                {prof.destacado && (
                                    <span
                                        className="absolute -top-1 -right-1 w-7 h-7 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs shadow-md border-2 border-white font-bold"
                                        title="Profesional Senior Destacado"
                                    >
                                        ★
                                    </span>
                                )}
                            </div>

                            <h3 className="text-xl font-bold text-slate-900 leading-tight">
                                {prof.name}
                            </h3>
                            <p className="text-xs font-semibold text-blue-600 mt-1 mb-2">
                                {prof.role}
                            </p>

                            {/* Sede de Adscripción */}
                            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium mb-4">
                                <MapPin className="w-3.5 h-3.5 text-blue-600" />
                                <span>{prof.sede || 'Sede Central - Ciudad de Buenos Aires'}</span>
                            </div>

                            {/* Ficha técnica lateral */}
                            <div className="text-left space-y-3.5 pt-4 border-t border-slate-100 text-xs">
                                {mostrarExperiencia && (
                                    <div className="flex items-center justify-between py-1 border-b border-slate-50">
                                        <span className="font-semibold text-slate-500 flex items-center gap-1.5">
                                            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                                            Experiencia
                                        </span>
                                        <span className="font-bold text-slate-800 bg-blue-50 px-2 py-0.5 rounded text-blue-700">
                                            {prof.experience || '15+ años'}
                                        </span>
                                    </div>
                                )}

                                {prof.matricula && (
                                    <div className="flex items-center justify-between py-1 border-b border-slate-50">
                                        <span className="font-semibold text-slate-500 flex items-center gap-1.5">
                                            <Award className="w-3.5 h-3.5 text-slate-400" />
                                            Matrícula
                                        </span>
                                        <span className="font-semibold text-slate-700">
                                            {prof.matricula}
                                        </span>
                                    </div>
                                )}

                                {prof.idiomas && (
                                    <div className="flex items-center justify-between py-1 border-b border-slate-50">
                                        <span className="font-semibold text-slate-500 flex items-center gap-1.5">
                                            <Globe className="w-3.5 h-3.5 text-slate-400" />
                                            Idiomas
                                        </span>
                                        <span className="font-semibold text-slate-700">
                                            {prof.idiomas}
                                        </span>
                                    </div>
                                )}

                                {mostrarDisponibilidad && (
                                    <div className="pt-1">
                                        <span className="font-bold text-slate-400 block uppercase tracking-wider text-[10px] mb-1">
                                            Disponibilidad para Consultas
                                        </span>
                                        <span className="font-semibold text-slate-700 flex items-center gap-1.5">
                                            <Calendar className="w-3.5 h-3.5 text-blue-600" />
                                            {prof.disponibilidad || 'Próxima cita disponible: Lunes a Viernes'}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Botones de Acción */}
                            <div className="space-y-2.5 pt-6">
                                <Link
                                    href={`/contacto?profesional=${encodeURIComponent(prof.name)}&area=${encodeURIComponent(prof.area || '')}`}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 text-sm group"
                                >
                                    <span>Agendar Consulta</span>
                                    <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>

                                <Link
                                    href="/contacto"
                                    className="w-full border border-slate-300 text-slate-700 font-semibold py-2.5 px-4 rounded-xl hover:bg-slate-50 transition block text-center text-xs"
                                >
                                    Enviar Mensaje a Bandeja
                                </Link>
                            </div>

                            {/* Indicador de Disponibilidad en Vivo */}
                            {mostrarDisponibilidad && (
                                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-center gap-2 text-xs text-emerald-700 font-semibold bg-emerald-50/60 py-2 rounded-xl">
                                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <span>
                                        {prof.estado || 'Activo ahora'} • {prof.tiempoRespuesta || 'Responde en < 2h'}
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* COLUMNA DERECHA: Bio, Etiquetas, Casos de Éxito, Posgrados */}
                    <div className="lg:col-span-8 space-y-7">
                        {/* 1. Sobre el Profesional / Resumen Curricular */}
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 uppercase tracking-wider">
                                    Perfil Curricular
                                </span>
                                <span className="text-xs text-slate-400">•</span>
                                <span className="text-xs font-semibold text-slate-500">
                                    {prof.area || 'Área Técnica Corporativa'}
                                </span>
                            </div>

                            <h2 className="text-2xl font-extrabold text-slate-900 mt-1 mb-3 leading-snug">
                                {prof.sobreTitulo || 'Excelencia técnica y compromiso estratégico con cada cliente.'}
                            </h2>

                            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                                {prof.sobreTexto ||
                                    prof.shortBio ||
                                    'Profesional con destacada solvencia en el ámbito contable, legal e impositivo corporativo.'}
                            </p>
                        </div>

                        {/* 2. Etiquetas de Especialización Técnica */}
                        {tags.length > 0 && (
                            <div>
                                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                                    Especialidades Técnicas Clave
                                </h4>
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 border border-slate-200/80 rounded-lg text-xs font-semibold text-slate-700 transition shadow-2xs"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 3. Estadísticas / Métricas de Impacto */}
                        {mostrarMetricas && prof.stats && prof.stats.length > 0 && (
                            <div className="grid grid-cols-3 gap-4 p-4 rounded-2xl bg-gradient-to-r from-slate-50 to-blue-50/40 border border-slate-200/80 text-center">
                                {prof.stats.map((st, i) => (
                                    <div key={i} className="py-1">
                                        <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 tracking-tight">
                                            {st.valor}
                                        </div>
                                        <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider mt-0.5">
                                            {st.etiqueta}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* 4. Casos de Éxito y Resoluciones Relevantes */}
                        {mostrarCasosExito && (
                            <div>
                                <div className="flex items-center justify-between mb-3 border-b border-slate-100 pb-2">
                                    <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                        <TrendingUp className="w-4 h-4 text-emerald-600" />
                                        Casos de Éxito e Intervenciones Destacadas
                                    </h4>
                                    <span className="text-xs font-semibold text-slate-400">
                                        {casosExito.length} caso{casosExito.length !== 1 ? 's' : ''} documentado
                                        {casosExito.length !== 1 ? 's' : ''}
                                    </span>
                                </div>

                                {casosExito.length === 0 ? (
                                    <p className="text-xs text-slate-500 italic p-3 bg-slate-50 rounded-xl">
                                        No se han cargado casos de éxito destacados para este profesional.
                                    </p>
                                ) : (
                                    <div className="space-y-3.5">
                                        {casosExito.map((caso, idx) => (
                                            <div
                                                key={caso.id || idx}
                                                className="p-4 rounded-xl border border-slate-200/90 bg-white hover:border-blue-200 hover:shadow-xs transition"
                                            >
                                                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                                                    <h5 className="font-bold text-slate-900 text-sm">{caso.titulo}</h5>
                                                    {caso.cliente && (
                                                        <span className="text-[11px] font-medium text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                                                            {caso.cliente}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-xs text-slate-600 leading-relaxed mb-2.5">
                                                    {caso.descripcion}
                                                </p>
                                                {caso.resultado && (
                                                    <div className="flex items-start gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50/80 p-2 rounded-lg border border-emerald-100">
                                                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                                                        <span>
                                                            <strong>Resultado:</strong> {caso.resultado}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* 5. Formación Académica, Posgrados y Certificaciones */}
                        {mostrarPosgrados && (
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
                                    <GraduationCap className="w-4 h-4 text-blue-600" />
                                    Posgrados y Formación Superior
                                </h4>

                                {posgrados.length === 0 ? (
                                    <p className="text-xs text-slate-500 italic p-3 bg-slate-50 rounded-xl">
                                        Sin posgrados cargados actualmente.
                                    </p>
                                ) : (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {posgrados.map((pos, idx) => (
                                            <div
                                                key={pos.id || idx}
                                                className="p-3.5 rounded-xl border border-slate-200/90 bg-slate-50/60"
                                            >
                                                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                                                    <span className="font-semibold text-blue-600 uppercase text-[10px] tracking-wider">
                                                        {pos.tipo || 'Posgrado'}
                                                    </span>
                                                    <span>{pos.anio}</span>
                                                </div>
                                                <h5 className="font-bold text-slate-800 text-xs leading-snug mb-1">
                                                    {pos.titulo}
                                                </h5>
                                                <p className="text-[11px] text-slate-500">{pos.institucion}</p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* 6. Trayectoria Profesional (Timeline) */}
                        {prof.trayectoria && prof.trayectoria.length > 0 && (
                            <div>
                                <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-2 border-b border-slate-100 pb-2">
                                    <Clock className="w-4 h-4 text-slate-600" />
                                    Trayectoria Institucional y Laboral
                                </h4>
                                <div className="space-y-3">
                                    {prof.trayectoria.map((tray, i) => (
                                        <div
                                            key={i}
                                            className="p-3.5 rounded-xl border border-slate-100 bg-white shadow-2xs"
                                        >
                                            <div className="flex justify-between items-center text-xs mb-1">
                                                <span className="font-bold text-blue-600">{tray.periodo}</span>
                                                <span className="text-slate-400 font-medium text-[11px]">
                                                    {tray.entidad}
                                                </span>
                                            </div>
                                            <h5 className="font-bold text-slate-800 text-xs mb-0.5">{tray.cargo}</h5>
                                            <p className="text-[11px] text-slate-600">{tray.descripcion}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 7. Banner de Conversión Directa */}
                        <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
                            <div>
                                <h4 className="text-base font-bold text-white">
                                    ¿Desea asesoramiento directo con {prof.name}?
                                </h4>
                                <p className="text-xs text-slate-300 mt-1">
                                    Inicie una consulta formal. Su requerimiento será derivado directamente a su bandeja especializada.
                                </p>
                            </div>
                            <Link
                                href={`/contacto?profesional=${encodeURIComponent(prof.name)}`}
                                className="shrink-0 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-5 rounded-xl transition text-xs shadow-md whitespace-nowrap"
                            >
                                Contactar Ahora
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

