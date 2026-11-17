import React, { useEffect, useRef, useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import InputError from '@/Components/InputError';
import { toastError, toastExito, toastInfo } from '@/composables/useToast';
import {
    ArrowDown,
    ArrowUp,
    Briefcase,
    Camera,
    Clock,
    FileText,
    History,
    Info,
    ListChecks,
    Lock,
    Mail,
    Phone,
    Plus,
    RotateCcw,
    Save,
    ShieldCheck,
    Sparkles,
    Trash2,
    Upload,
    User,
} from 'lucide-react';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

const crearItemExperienciaVacio = () => ({
    periodo: '',
    cargo: '',
    institucion: '',
    detalle: '',
});

const normalizarExperiencia = (experiencia) => {
    if (!Array.isArray(experiencia)) return [];

    return experiencia.map((item) => {
        if (typeof item === 'string') {
            return {
                periodo: '',
                cargo: item,
                institucion: '',
                detalle: '',
            };
        }

        if (item && typeof item === 'object') {
            return {
                periodo: item.periodo ?? '',
                cargo: item.cargo ?? '',
                institucion: item.institucion ?? '',
                detalle: item.detalle ?? '',
            };
        }

        return crearItemExperienciaVacio();
    });
};

const resolverUrlFoto = (fotoUrl) => {
    if (!fotoUrl) return null;
    if (
        fotoUrl.startsWith('http://') ||
        fotoUrl.startsWith('https://') ||
        fotoUrl.startsWith('/') ||
        fotoUrl.startsWith('blob:')
    ) {
        return fotoUrl;
    }

    return `/storage/${fotoUrl}`;
};

export default function Index({ perfil = null, profesional = null }) {
    const { auth } = usePage().props;
    const datosUsuario = {
        ...(auth?.user || {}),
        ...(profesional || {}),
    };
    const fileInputRef = useRef(null);

    const construirEstadoInicial = (perfilActual, usuarioActual) => ({
        name: usuarioActual?.name ?? '',
        apellido: usuarioActual?.apellido ?? '',
        telefono: usuarioActual?.telefono ?? '',
        email: usuarioActual?.email ?? '',
        foto: null,
        eliminar_foto: false,
        descripcion: perfilActual?.descripcion ?? '',
        servicios_ofrecidos: perfilActual?.servicios_ofrecidos ?? '',
        experiencia_cronologica: normalizarExperiencia(perfilActual?.experiencia_cronologica),
    });

    const { data, setData, post, processing, errors, clearErrors } = useForm(
        construirEstadoInicial(perfil, datosUsuario)
    );

    const [fotoPreview, setFotoPreview] = useState(resolverUrlFoto(perfil?.foto_url));
    const [errorFotoLocal, setErrorFotoLocal] = useState('');

    useEffect(() => {
        setData((prev) => ({
            ...prev,
            name: datosUsuario?.name ?? '',
            apellido: datosUsuario?.apellido ?? '',
            telefono: datosUsuario?.telefono ?? '',
            email: datosUsuario?.email ?? '',
        }));
    }, [profesional?.name, profesional?.apellido, profesional?.telefono, profesional?.email, auth?.user?.name, auth?.user?.apellido, auth?.user?.telefono, auth?.user?.email]);

    useEffect(() => {
        setFotoPreview(resolverUrlFoto(perfil?.foto_url));
    }, [perfil?.foto_url]);

    useEffect(() => {
        return () => {
            if (fotoPreview && fotoPreview.startsWith('blob:')) {
                URL.revokeObjectURL(fotoPreview);
            }
        };
    }, [fotoPreview]);

    const obtenerIniciales = () => {
        const nombre = (data.name || '').trim().charAt(0);
        const apellido = (data.apellido || '').trim().charAt(0);
        return (nombre + apellido).toUpperCase() || 'PR';
    };

    const formatearUltimaModificacion = (isoDate) => {
        if (!isoDate) return 'Sin modificaciones registradas aún';
        try {
            const fecha = new Date(isoDate);
            if (Number.isNaN(fecha.getTime())) return 'Actualizado recientemente';
            return (
                new Intl.DateTimeFormat('es-AR', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                }).format(fecha) + ' hs'
            );
        } catch {
            return 'Actualizado recientemente';
        }
    };

    const handleSeleccionarFoto = (e) => {
        const archivo = e.target.files?.[0];
        if (!archivo) return;

        setErrorFotoLocal('');

        if (!ALLOWED_MIME_TYPES.includes(archivo.type)) {
            const msg = 'Formato no permitido. Seleccione una imagen JPG, PNG o WebP.';
            setErrorFotoLocal(msg);
            toastError(msg, 'Mi Perfil Profesional');
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
        }

        if (archivo.size > MAX_FILE_SIZE_BYTES) {
            const msg = 'El archivo supera el tamaño máximo permitido de 5MB.';
            setErrorFotoLocal(msg);
            toastError(msg, 'Mi Perfil Profesional');
            if (fileInputRef.current) fileInputRef.current.value = '';
            return;
        }

        const objectUrl = URL.createObjectURL(archivo);
        setFotoPreview(objectUrl);
        setData((prev) => ({
            ...prev,
            foto: archivo,
            eliminar_foto: false,
        }));
    };

    const handleDescartarFotoNueva = () => {
        setErrorFotoLocal('');
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        setData((prev) => ({
            ...prev,
            foto: null,
            eliminar_foto: false,
        }));
        setFotoPreview(resolverUrlFoto(perfil?.foto_url));
    };

    const handleServiciosChange = (e) => {
        const nuevoValor = e.target.value;
        const valorAnterior = data.servicios_ofrecidos || '';

        if (nuevoValor === '•' || (valorAnterior === '• ' && nuevoValor.length < valorAnterior.length)) {
            setData('servicios_ofrecidos', '');
            return;
        }

        if (valorAnterior.trim() === '' && nuevoValor.length > 0 && !nuevoValor.startsWith('•')) {
            setData('servicios_ofrecidos', `• ${nuevoValor}`);
            return;
        }

        setData('servicios_ofrecidos', nuevoValor);
    };

    const handleServiciosKeyDown = (e) => {
        if (e.key !== 'Enter') return;

        e.preventDefault();
        const textarea = e.target;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const valorActual = data.servicios_ofrecidos || '';
        const insercion = valorActual.trim() === '' ? '• ' : '\n• ';

        const nuevoValor =
            valorActual.substring(0, start) + insercion + valorActual.substring(end);

        setData('servicios_ofrecidos', nuevoValor);

        requestAnimationFrame(() => {
            textarea.selectionStart = textarea.selectionEnd = start + insercion.length;
        });
    };

    const agregarExperiencia = () => {
        setData('experiencia_cronologica', [
            ...data.experiencia_cronologica,
            crearItemExperienciaVacio(),
        ]);
    };

    const actualizarCampoExperiencia = (indice, campo, valor) => {
        const actualizada = data.experiencia_cronologica.map((item, idx) =>
            idx === indice ? { ...item, [campo]: valor } : item
        );
        setData('experiencia_cronologica', actualizada);
    };

    const eliminarExperiencia = (indice) => {
        setData(
            'experiencia_cronologica',
            data.experiencia_cronologica.filter((_, idx) => idx !== indice)
        );
    };

    const moverExperiencia = (indice, direccion) => {
        const destino = indice + direccion;
        if (destino < 0 || destino >= data.experiencia_cronologica.length) return;

        const copia = [...data.experiencia_cronologica];
        const [itemMovido] = copia.splice(indice, 1);
        copia.splice(destino, 0, itemMovido);
        setData('experiencia_cronologica', copia);
    };

    const handleCancelar = () => {
        clearErrors();
        setErrorFotoLocal('');
        setData(construirEstadoInicial(perfil, datosUsuario));
        setFotoPreview(resolverUrlFoto(perfil?.foto_url));
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        toastInfo('Se han descartado los cambios no guardados.', 'Mi Perfil Profesional');
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setErrorFotoLocal('');

        const tieneFotoGuardada = Boolean(perfil?.foto_url);
        if (!data.foto && !tieneFotoGuardada) {
            const msg = 'La fotografía oficial de identidad es obligatoria.';
            setErrorFotoLocal(msg);
            toastError(msg, 'Mi Perfil Profesional');
            return;
        }

        post(route('dashboard.profesionales.perfil.actualizar'), {
            preserveScroll: true,
            onSuccess: () => {
                setData((prev) => ({
                    ...prev,
                    foto: null,
                    eliminar_foto: false,
                }));
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
                toastExito('Perfil actualizado correctamente.', 'Mi Perfil Profesional');
            },
            onError: () => {
                toastError(
                    'Verifique los campos marcados en el formulario antes de continuar.',
                    'Mi Perfil Profesional'
                );
            },
        });
    };

    return (
        <>
            <Head title="Mi Perfil Profesional | SEJ Consultora" />

            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-6 pb-10">
                {/* =========================================================
                    ENCABEZADO PRINCIPAL
                ========================================================= */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 sm:p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-900 via-blue-700 to-blue-500" />

                    <div className="space-y-1.5">
                        <div className="flex items-center gap-2 text-blue-700 font-extrabold text-xs uppercase tracking-widest">
                            <ShieldCheck className="w-4 h-4" />
                            <span>Módulo de Profesionales — Autogestión Institucional</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Mi Perfil Profesional
                        </h1>
                        <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
                            Gestione y edite su ficha institucional, datos de contacto y trayectoria curricular para el directorio oficial de SEJ Consultora.
                        </p>
                    </div>
                </div>

                {/* =========================================================
                    SECCIÓN 01: DATOS GENERALES Y UBICACIÓN
                ========================================================= */}
                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="px-6 sm:px-8 py-5 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                                Datos Generales y Ubicación
                            </h2>
                            <p className="text-xs text-slate-500">
                                Identidad oficial y canales de contacto corporativo del profesional.
                            </p>
                        </div>
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
                            <User className="w-3.5 h-3.5 text-blue-600" />
                            Ficha de Identificación
                        </span>
                    </div>

                    <div className="p-6 sm:p-8 space-y-8">
                        {/* Bloque de Fotografía Oficial de Identidad */}
                        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-5 rounded-2xl bg-slate-50/70 border border-slate-200/80">
                            <div className="relative group shrink-0">
                                {fotoPreview ? (
                                    <img
                                        src={fotoPreview}
                                        alt={`${data.name} ${data.apellido}`}
                                        className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-4 border-white shadow-md ring-1 ring-slate-200"
                                    />
                                ) : (
                                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white flex flex-col items-center justify-center border-4 border-white shadow-md ring-1 ring-slate-200">
                                        <span className="text-2xl sm:text-3xl font-extrabold tracking-wider">
                                            {obtenerIniciales()}
                                        </span>
                                        <span className="text-[10px] uppercase tracking-widest text-blue-200 mt-1 font-semibold">
                                            Sin foto
                                        </span>
                                    </div>
                                )}

                                <button
                                    type="button"
                                    onClick={() => fileInputRef.current?.click()}
                                    className="absolute -bottom-2 -right-2 p-2.5 rounded-xl bg-blue-600 text-white shadow-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                    title="Subir nueva fotografía"
                                >
                                    <Camera className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="flex-1 text-center sm:text-left space-y-3">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                                        Fotografía Oficial de Identidad <span className="text-red-500">*</span>
                                    </h3>
                                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                        Esta imagen se utilizará en su credencial interna y en el directorio de Profesionales del portal institucional. Formatos permitidos: <strong className="text-slate-700">JPG, PNG o WebP</strong> (tamaño máximo <strong className="text-slate-700">5MB</strong>).
                                    </p>
                                </div>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                                    onChange={handleSeleccionarFoto}
                                    className="hidden"
                                />

                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:border-slate-400 transition-all shadow-2xs"
                                    >
                                        <Upload className="w-3.5 h-3.5 text-blue-600" />
                                        <span>{fotoPreview ? 'Cambiar foto' : 'Subir nueva foto'}</span>
                                    </button>

                                    {data.foto && (
                                        <button
                                            type="button"
                                            onClick={handleDescartarFotoNueva}
                                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-700 hover:bg-amber-100 transition-colors"
                                        >
                                            <RotateCcw className="w-3.5 h-3.5" />
                                            <span>Descartar selección</span>
                                        </button>
                                    )}
                                </div>

                                {(errorFotoLocal || errors.foto) && (
                                    <InputError message={errorFotoLocal || errors.foto} className="mt-1" />
                                )}
                            </div>
                        </div>

                        {/* Grilla de Campos de Identificación y Contacto */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Nombre */}
                            <div>
                                <label
                                    htmlFor="name"
                                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2"
                                >
                                    Nombre <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="Ej. Ricardo"
                                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                    />
                                </div>
                                <InputError message={errors.name} className="mt-1.5" />
                            </div>

                            {/* Apellido */}
                            <div>
                                <label
                                    htmlFor="apellido"
                                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2"
                                >
                                    Apellido <span className="text-red-500">*</span>
                                </label>
                                <div className="relative">
                                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        id="apellido"
                                        type="text"
                                        required
                                        value={data.apellido}
                                        onChange={(e) => setData('apellido', e.target.value)}
                                        placeholder="Ej. Alarcón de la Vega"
                                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                    />
                                </div>
                                <InputError message={errors.apellido} className="mt-1.5" />
                            </div>

                            {/* Teléfono Directo Institucional */}
                            <div>
                                <label
                                    htmlFor="telefono"
                                    className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2"
                                >
                                    Teléfono Directo Institucional
                                </label>
                                <div className="relative">
                                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        id="telefono"
                                        type="text"
                                        value={data.telefono}
                                        onChange={(e) => setData('telefono', e.target.value)}
                                        placeholder="Ej. +54 11 4567-8901 (Int. 204)"
                                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                    />
                                </div>
                                <InputError message={errors.telefono} className="mt-1.5" />
                            </div>

                            {/* Correo Corporativo (Solo Lectura) */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <label
                                        htmlFor="email"
                                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                                    >
                                        Correo Corporativo
                                    </label>
                                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                                        <Lock className="w-3 h-3 text-slate-400" />
                                        Solo lectura
                                    </span>
                                </div>
                                <div className="relative">
                                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        id="email"
                                        type="email"
                                        value={data.email}
                                        readOnly
                                        disabled
                                        className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed select-none"
                                    />
                                    <Lock className="w-3.5 h-3.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                </div>
                                <p className="text-[11px] text-slate-400 mt-1">
                                    Asignado por el directorio central de seguridad informática.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    SECCIÓN 02: PERFIL Y SERVICIOS OFRECIDOS
                ========================================================= */}
                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="px-6 sm:px-8 py-5 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                                Perfil y Servicios Ofrecidos
                            </h2>
                            <p className="text-xs text-slate-500">
                                Síntesis ejecutiva y catálogo de prestaciones profesionales que brinda.
                            </p>
                        </div>
                        <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 bg-white border border-slate-200 px-3 py-1 rounded-full">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                            Credenciales Curriculares
                        </span>
                    </div>

                    <div className="p-6 sm:p-8 space-y-7">
                        {/* Descripción Profesional */}
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <label
                                    htmlFor="descripcion"
                                    className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider"
                                >
                                    <FileText className="w-4 h-4 text-blue-600" />
                                    <span>Sobre mí (Descripción Profesional)</span>
                                </label>
                                <span className="text-[11px] font-medium text-slate-400">
                                    {(data.descripcion || '').length} / 5000 caracteres
                                </span>
                            </div>
                            <textarea
                                id="descripcion"
                                rows={4}
                                maxLength={5000}
                                value={data.descripcion}
                                onChange={(e) => setData('descripcion', e.target.value)}
                                placeholder="Redacte una síntesis ejecutiva sobre su perfil profesional, enfoque estratégico, años de experiencia y especialización dentro de la consultora..."
                                className="w-full p-4 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            />
                            <p className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-1.5">
                                <Info className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                                <span>Resumen biográfico principal visible en su presentación institucional ante clientes corporativos.</span>
                            </p>
                            <InputError message={errors.descripcion} className="mt-1.5" />
                        </div>

                        {/* Servicios Ofrecidos */}
                        <div className="pt-2 border-t border-slate-100">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <label
                                    htmlFor="servicios_ofrecidos"
                                    className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider"
                                >
                                    <ListChecks className="w-4 h-4 text-blue-600" />
                                    <span>Servicios que ofrece (Texto libre / Viñetas)</span>
                                </label>
                                <span className="text-[11px] font-medium text-slate-400">
                                    Presione Enter para insertar una nueva viñeta (•)
                                </span>
                            </div>
                            <textarea
                                id="servicios_ofrecidos"
                                rows={5}
                                value={data.servicios_ofrecidos}
                                onChange={handleServiciosChange}
                                onKeyDown={handleServiciosKeyDown}
                                placeholder={
                                    "• Auditoría y blindaje patrimonial corporativo\n• Estructuración de contratos comerciales y societarios\n• Consultoría impositiva y planificación fiscal estratégica"
                                }
                                className="w-full p-4 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            />
                            <p className="text-[11px] text-slate-500 mt-1.5">
                                Liste las prestaciones específicas, asesorías o dictámenes técnicos en los que interviene directamente.
                            </p>
                            <InputError message={errors.servicios_ofrecidos} className="mt-1.5" />
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    SECCIÓN 03: EXPERIENCIA CRONOLÓGICA (JSONB)
                ========================================================= */}
                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="px-6 sm:px-8 py-5 border-b border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                                Experiencia Profesional
                            </h2>
                            <p className="text-xs text-slate-500">
                                Cargue sus antecedentes laborales y académicos en orden cronológico.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={agregarExperiencia}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
                        >
                            <Plus className="w-4 h-4" />
                            <span>Agregar experiencia</span>
                        </button>
                    </div>

                    <div className="p-6 sm:p-8 space-y-4">
                        {data.experiencia_cronologica.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-8 text-center space-y-3">
                                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
                                    <History className="w-5 h-5" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-sm font-bold text-slate-700">
                                        Sin hitos de experiencia cargados
                                    </p>
                                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                                        Agregue bloques cronológicos con período, cargo, institución y descripción de responsabilidades.
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={agregarExperiencia}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                                >
                                    <Plus className="w-3.5 h-3.5 text-blue-600" />
                                    <span>Agregar primer antecedente</span>
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {data.experiencia_cronologica.map((item, indice) => (
                                    <div
                                        key={indice}
                                        className="rounded-2xl border border-slate-200 bg-slate-50/50 p-5 space-y-4 transition-all hover:border-slate-300"
                                    >
                                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                                            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                                                <Briefcase className="w-4 h-4 text-blue-600" />
                                                <span>Antecedente #{indice + 1}</span>
                                            </div>

                                            <div className="flex items-center gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => moverExperiencia(indice, -1)}
                                                    disabled={indice === 0}
                                                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                                                    title="Subir"
                                                >
                                                    <ArrowUp className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => moverExperiencia(indice, 1)}
                                                    disabled={indice === data.experiencia_cronologica.length - 1}
                                                    className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                                                    title="Bajar"
                                                >
                                                    <ArrowDown className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => eliminarExperiencia(indice)}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-xs font-bold text-red-600 hover:bg-red-100 transition-colors"
                                                    title="Eliminar antecedente"
                                                >
                                                    <Trash2 className="w-3.5 h-3.5" />
                                                    <span>Quitar</span>
                                                </button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                                                    Período
                                                </label>
                                                <input
                                                    type="text"
                                                    value={item.periodo}
                                                    onChange={(e) =>
                                                        actualizarCampoExperiencia(indice, 'periodo', e.target.value)
                                                    }
                                                    placeholder="Ej. 2020 - Presente"
                                                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                                                    Cargo / Rol
                                                </label>
                                                <input
                                                    type="text"
                                                    value={item.cargo}
                                                    onChange={(e) =>
                                                        actualizarCampoExperiencia(indice, 'cargo', e.target.value)
                                                    }
                                                    placeholder="Ej. Consultor Senior"
                                                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                                                />
                                            </div>

                                            <div>
                                                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                                                    Institución / Empresa
                                                </label>
                                                <input
                                                    type="text"
                                                    value={item.institucion}
                                                    onChange={(e) =>
                                                        actualizarCampoExperiencia(indice, 'institucion', e.target.value)
                                                    }
                                                    placeholder="Ej. SEJ Consultora"
                                                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                                                Responsabilidades y logros
                                            </label>
                                            <textarea
                                                rows={2}
                                                value={item.detalle}
                                                onChange={(e) =>
                                                    actualizarCampoExperiencia(indice, 'detalle', e.target.value)
                                                }
                                                placeholder="Describa brevemente las funciones desempeñadas y resultados principales..."
                                                className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        <InputError message={errors.experiencia_cronologica} className="mt-1.5" />
                    </div>
                </section>

                {/* =========================================================
                    ACCIONES INFERIORES Y ESTADO DE GUARDADO
                ========================================================= */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-xs text-slate-500">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                            <Clock className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Estado del Registro
                            </span>
                            <span className="font-semibold text-slate-700">
                                Última modificación: {formatearUltimaModificacion(perfil?.updated_at ?? datosUsuario?.updated_at)}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                        <button
                            type="button"
                            onClick={handleCancelar}
                            disabled={processing}
                            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all disabled:opacity-50"
                        >
                            <RotateCcw className="w-4 h-4 text-slate-500" />
                            <span>Cancelar</span>
                        </button>

                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-60"
                        >
                            <Save className="w-4 h-4" />
                            <span>{processing ? 'Guardando cambios...' : 'Guardar Cambios'}</span>
                        </button>
                    </div>
                </div>
            </form>
        </>
    );
}

Index.layout = (page) => (
    <DashboardLayout
        titulo="Mi Perfil Profesional"
        migas="Gestión Operativa → Profesionales → Mi Perfil"
    >
        {page}
    </DashboardLayout>
);
