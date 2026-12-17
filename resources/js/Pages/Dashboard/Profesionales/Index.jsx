import React, { useEffect, useRef, useState } from 'react';
import { Head, useForm, usePage } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import InputError from '@/Components/InputError';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { toastError, toastExito, toastInfo } from '@/composables/useToast';
import {
    ArrowDown,
    ArrowUp,
    Briefcase,
    Camera,
    CheckCircle2,
    Clock,
    Eye,
    FileText,
    History,
    Info,
    ListChecks,
    Lock,
    Mail,
    MapPin,
    Phone,
    Plus,
    RotateCcw,
    Save,
    ShieldCheck,
    Sparkles,
    Trash2,
    Upload,
    User,
    X,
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
    const tieneAreaAsignada = Boolean(
        profesional?.tiene_area_asignada !== undefined
            ? profesional.tiene_area_asignada
            : datosUsuario?.area
    );
    const fileInputRef = useRef(null);

    const construirEstadoInicial = (perfilActual, usuarioActual, puedePublicarse) => ({
        name: usuarioActual?.name ?? '',
        apellido: usuarioActual?.apellido ?? '',
        telefono: usuarioActual?.telefono ?? '',
        email: usuarioActual?.email ?? '',
        foto: null,
        eliminar_foto: false,
        descripcion: perfilActual?.descripcion ?? '',
        servicios_ofrecidos: perfilActual?.servicios_ofrecidos ?? '',
        experiencia_cronologica: normalizarExperiencia(perfilActual?.experiencia_cronologica),
        activo: puedePublicarse
            ? (perfilActual?.activo !== undefined ? Boolean(perfilActual.activo) : false)
            : false,
    });

    const { data, setData, post, processing, errors, clearErrors } = useForm(
        construirEstadoInicial(perfil, datosUsuario, tieneAreaAsignada)
    );

    const [fotoPreview, setFotoPreview] = useState(resolverUrlFoto(perfil?.foto_url));
    const [errorFotoLocal, setErrorFotoLocal] = useState('');
    const [mostrarVistaPrevia, setMostrarVistaPrevia] = useState(false);

    useEffect(() => {
        if (!mostrarVistaPrevia) return;
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMostrarVistaPrevia(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [mostrarVistaPrevia]);

    const obtenerListaServicios = () => {
        if (!data.servicios_ofrecidos || !data.servicios_ofrecidos.trim()) return [];
        return data.servicios_ofrecidos
            .split('\n')
            .map((linea) => linea.replace(/^[•\-*]\s*/, '').trim())
            .filter(Boolean);
    };

    const obtenerExperienciasValidas = () => {
        if (!Array.isArray(data.experiencia_cronologica)) return [];
        return data.experiencia_cronologica.filter(
            (item) =>
                (item.periodo && item.periodo.trim()) ||
                (item.cargo && item.cargo.trim()) ||
                (item.institucion && item.institucion.trim()) ||
                (item.detalle && item.detalle.trim())
        );
    };

    useEffect(() => {
        setData((prev) => ({
            ...prev,
            name: datosUsuario?.name ?? '',
            apellido: datosUsuario?.apellido ?? '',
            telefono: datosUsuario?.telefono ?? '',
            email: datosUsuario?.email ?? '',
            activo: tieneAreaAsignada ? prev.activo : false,
        }));
    }, [profesional?.name, profesional?.apellido, profesional?.telefono, profesional?.email, auth?.user?.name, auth?.user?.apellido, auth?.user?.telefono, auth?.user?.email, tieneAreaAsignada]);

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
        setData(construirEstadoInicial(perfil, datosUsuario, tieneAreaAsignada));
        setFotoPreview(resolverUrlFoto(perfil?.foto_url));
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
        toastInfo('Se han descartado los cambios no guardados.', 'Mi Perfil Profesional');
    };

    const handleAlternarActivo = () => {
        if (!tieneAreaAsignada) {
            toastInfo(
                'Tu perfil permanecerá desactivado y oculto en la web hasta que un administrador te asigne un área técnica.',
                'Área Técnica Requerida'
            );
            return;
        }

        setData('activo', !data.activo);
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
                    activo: tieneAreaAsignada ? prev.activo : false,
                }));
                if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                }
                if (tieneAreaAsignada) {
                    toastExito('Perfil actualizado correctamente.', 'Mi Perfil Profesional');
                } else {
                    toastInfo(
                        'Perfil guardado en modo desactivado. Se podrá publicar en la web cuando tengas un área asignada.',
                        'Mi Perfil Profesional'
                    );
                }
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
                    ENCABEZADO PRINCIPAL + TOGGLE DE VISIBILIDAD PÚBLICA
                ========================================================= */}
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-6 lg:p-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-900 via-blue-700 to-blue-500" />

                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-6">
                        <div className="space-y-1.5">
                            <div className="flex items-center gap-2 text-blue-700 font-extrabold text-[11px] sm:text-xs uppercase tracking-widest">
                                <ShieldCheck className="w-4 h-4 shrink-0" />
                                <span>Módulo de Profesionales — Autogestión Institucional</span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                Mi Perfil Profesional
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-500 max-w-2xl leading-relaxed">
                                Gestione y edite su ficha institucional, datos de contacto y trayectoria curricular para el directorio oficial de SEJ Consultora.
                            </p>
                        </div>

                        {/* Bloque Toggle Switch de Visibilidad Pública */}
                        <div
                            onClick={handleAlternarActivo}
                            role="switch"
                            aria-checked={Boolean(tieneAreaAsignada && data.activo)}
                            aria-disabled={!tieneAreaAsignada}
                            tabIndex={0}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    handleAlternarActivo();
                                }
                            }}
                            className={`flex items-center justify-between gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-2xl border transition-all duration-300 select-none shrink-0 w-full lg:w-auto sm:min-w-[330px] ${
                                !tieneAreaAsignada
                                    ? 'bg-amber-50/70 border-amber-200/90 cursor-not-allowed'
                                    : data.activo
                                        ? 'bg-emerald-50/60 border-emerald-200/90 hover:border-emerald-300 cursor-pointer'
                                        : 'bg-slate-50 border-slate-200 hover:border-slate-300 cursor-pointer'
                            }`}
                        >
                            <div className="space-y-0.5">
                                <div className="flex items-center gap-2">
                                    {!tieneAreaAsignada ? (
                                        <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                    ) : (
                                        <span
                                            className={`w-2 h-2 rounded-full transition-colors duration-300 ${data.activo
                                                    ? 'bg-emerald-500 shadow-[0_0_6px_#10b981]'
                                                    : 'bg-slate-400'
                                                }`}
                                        />
                                    )}
                                    <span
                                        className={`text-xs sm:text-sm font-bold tracking-tight ${
                                            !tieneAreaAsignada
                                                ? 'text-amber-950'
                                                : data.activo
                                                    ? 'text-emerald-950'
                                                    : 'text-slate-700'
                                        }`}
                                    >
                                        {!tieneAreaAsignada
                                            ? 'Perfil Desactivado: Sin área asignada'
                                            : data.activo
                                                ? 'Perfil Público: Visible en la web'
                                                : 'Perfil Oculto: Modo borrador'}
                                    </span>
                                </div>
                                <p
                                    className={`text-[11px] leading-snug pl-4 ${
                                        !tieneAreaAsignada
                                            ? 'text-amber-800'
                                            : data.activo
                                                ? 'text-emerald-700'
                                                : 'text-slate-500'
                                    }`}
                                >
                                    {!tieneAreaAsignada
                                        ? 'No aparecerás en la web pública hasta tener un área asignada'
                                        : data.activo
                                            ? 'Los clientes pueden ver tu ficha en el directorio'
                                            : 'Tus cambios se guardan pero no se muestran en la web pública'}
                                </p>
                            </div>

                            {/* Interruptor Táctil (Toggle Switch) */}
                            <Tooltip
                                text={
                                    !tieneAreaAsignada
                                        ? 'Bloqueado: requiere tener un área técnica asignada por un administrador para publicar su perfil.'
                                        : data.activo
                                        ? 'Ocultar perfil del directorio web público (modo borrador).'
                                        : 'Activar visibilidad pública del perfil en el directorio web.'
                                }
                                position="left"
                            >
                                <button
                                    type="button"
                                    tabIndex={-1}
                                    disabled={!tieneAreaAsignada}
                                    aria-label="Alternar visibilidad pública del perfil"
                                    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none ${
                                        !tieneAreaAsignada
                                            ? 'bg-amber-200/80 opacity-75 cursor-not-allowed'
                                            : data.activo
                                                ? 'bg-emerald-600'
                                                : 'bg-slate-300'
                                    }`}
                                >
                                    <span
                                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md transition-transform duration-300 ease-in-out ${
                                            tieneAreaAsignada && data.activo ? 'translate-x-6' : 'translate-x-1'
                                        }`}
                                    />
                                </button>
                            </Tooltip>
                        </div>
                    </div>

                    {/* Aviso institucional cuando el profesional no posee área técnica asignada */}
                    {!tieneAreaAsignada && (
                        <div className="mt-5 p-4 rounded-xl bg-amber-50 border border-amber-200/90 flex items-start gap-3">
                            <div className="w-9 h-9 rounded-lg bg-amber-100 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                                <Lock className="w-4 h-4" />
                            </div>
                            <div className="space-y-0.5">
                                <p className="text-xs sm:text-sm font-bold text-amber-950">
                                    Tu perfil profesional permanecerá desactivado hasta que tengas un área técnica asignada
                                </p>
                                <p className="text-xs text-amber-800 leading-relaxed">
                                    Podés completar y guardar tu fotografía, descripción, servicios y experiencia normalmente, pero tu ficha no aparecerá en el directorio público ni recibirá consultas web hasta que un administrador te vincule a un área técnica activa.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* =========================================================
                    SECCIÓN 01: DATOS GENERALES Y UBICACIÓN
                ========================================================= */}
                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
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

                    <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-8">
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

                                <Tooltip
                                    text="Seleccionar una fotografía desde su equipo (JPG, PNG o WebP hasta 5 MB)."
                                    position="top"
                                    className="absolute -bottom-2 -right-2"
                                >
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="p-2.5 rounded-xl bg-blue-600 text-white shadow-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                                    >
                                        <Camera className="w-4 h-4" />
                                    </button>
                                </Tooltip>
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
                                    <Tooltip
                                        text="Cargar o reemplazar la fotografía oficial de su ficha profesional (máx. 5 MB)."
                                        position="top"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 hover:border-slate-400 transition-all shadow-2xs"
                                        >
                                            <Upload className="w-3.5 h-3.5 text-blue-600" />
                                            <span>{fotoPreview ? 'Cambiar foto' : 'Subir nueva foto'}</span>
                                        </button>
                                    </Tooltip>

                                    {data.foto && (
                                        <Tooltip
                                            text="Descartar la imagen seleccionada y restaurar la fotografía guardada."
                                            position="top"
                                        >
                                            <button
                                                type="button"
                                                onClick={handleDescartarFotoNueva}
                                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-700 hover:bg-amber-100 transition-colors"
                                            >
                                                <RotateCcw className="w-3.5 h-3.5" />
                                                <span>Descartar selección</span>
                                            </button>
                                        </Tooltip>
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
                                <div className="flex items-center gap-1.5 mb-2">
                                    <label
                                        htmlFor="name"
                                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                                    >
                                        Nombre <span className="text-red-500">*</span>
                                    </label>
                                    <IconoAyuda text="Ingrese su nombre profesional tal como desea que figure en el directorio institucional." />
                                </div>
                                <div className="relative">
                                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder=""
                                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                    />
                                </div>
                                <InputError message={errors.name} className="mt-1.5" />
                            </div>

                            {/* Apellido */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <label
                                        htmlFor="apellido"
                                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                                    >
                                        Apellido <span className="text-red-500">*</span>
                                    </label>
                                    <IconoAyuda text="Ingrese su apellido completo para su presentación oficial ante clientes." />
                                </div>
                                <div className="relative">
                                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        id="apellido"
                                        type="text"
                                        required
                                        value={data.apellido}
                                        onChange={(e) => setData('apellido', e.target.value)}
                                        placeholder=""
                                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                    />
                                </div>
                                <InputError message={errors.apellido} className="mt-1.5" />
                            </div>

                            {/* Teléfono Directo Institucional */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-2">
                                    <label
                                        htmlFor="telefono"
                                        className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                                    >
                                        Teléfono Directo Institucional
                                    </label>
                                    <IconoAyuda text="Número de contacto directo laboral con código de área y, si aplica, interno telefónico." />
                                </div>
                                <div className="relative">
                                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                    <input
                                        id="telefono"
                                        type="text"
                                        value={data.telefono}
                                        onChange={(e) => setData('telefono', e.target.value)}
                                        placeholder=""
                                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                    />
                                </div>
                                <InputError message={errors.telefono} className="mt-1.5" />
                            </div>

                            {/* Correo Corporativo (Solo Lectura) */}
                            <div>
                                <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-1.5">
                                        <label
                                            htmlFor="email"
                                            className="block text-xs font-bold text-slate-700 uppercase tracking-wider"
                                        >
                                            Correo Corporativo
                                        </label>
                                        <IconoAyuda text="Este correo es administrado por el área de sistemas y no puede editarse desde aquí." />
                                    </div>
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
                    <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 border-b border-slate-100 bg-slate-50/60 flex items-center justify-between">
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

                    <div className="p-4 sm:p-6 lg:p-8 space-y-6 sm:space-y-7">
                        {/* Descripción Profesional */}
                        <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2">
                                    <label
                                        htmlFor="descripcion"
                                        className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider"
                                    >
                                        <FileText className="w-4 h-4 text-blue-600" />
                                        <span>Sobre mí (Descripción Profesional)</span>
                                    </label>
                                    <IconoAyuda text="Redacte una síntesis ejecutiva sobre su formación, enfoque de trabajo, años de experiencia y especialización dentro de la consultora." />
                                </div>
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
                                placeholder=""
                                className="w-full p-4 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            />
                            <InputError message={errors.descripcion} className="mt-1.5" />
                        </div>

                        {/* Servicios Ofrecidos */}
                        <div className="pt-2 border-t border-slate-100">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-2">
                                    <label
                                        htmlFor="servicios_ofrecidos"
                                        className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider"
                                    >
                                        <ListChecks className="w-4 h-4 text-blue-600" />
                                        <span>Servicios que ofrece (Texto libre / Viñetas)</span>
                                    </label>
                                    <IconoAyuda text="Enumere las prestaciones, asesorías o dictámenes en los que interviene (una por línea). Presione Enter para generar una nueva viñeta automáticamente." />
                                </div>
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
                                placeholder=""
                                className="w-full p-4 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            />
                            <InputError message={errors.servicios_ofrecidos} className="mt-1.5" />
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    SECCIÓN 03: EXPERIENCIA CRONOLÓGICA (JSONB)
                ========================================================= */}
                <section className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 border-b border-slate-100 bg-slate-50/60 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                                Experiencia Profesional
                            </h2>
                            <p className="text-xs text-slate-500">
                                Cargue sus antecedentes laborales y académicos en orden cronológico.
                            </p>
                        </div>

                        <Tooltip text="Añadir un nuevo bloque cronológico vacío a su trayectoria." position="left" className="w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={agregarExperiencia}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition-colors shadow-xs"
                            >
                                <Plus className="w-4 h-4" />
                                <span>Agregar experiencia</span>
                            </button>
                        </Tooltip>
                    </div>

                    <div className="p-4 sm:p-6 lg:p-8 space-y-4">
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
                                <Tooltip text="Crear el primer bloque vacío de experiencia profesional." position="top">
                                    <button
                                        type="button"
                                        onClick={agregarExperiencia}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition-colors"
                                    >
                                        <Plus className="w-3.5 h-3.5 text-blue-600" />
                                        <span>Agregar primer antecedente</span>
                                    </button>
                                </Tooltip>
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
                                                <Tooltip
                                                    text={
                                                        indice === 0
                                                            ? 'Este antecedente ya se encuentra en la primera posición.'
                                                            : 'Mover este antecedente una posición hacia arriba.'
                                                    }
                                                    position="top"
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => moverExperiencia(indice, -1)}
                                                        disabled={indice === 0}
                                                        className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                                                    >
                                                        <ArrowUp className="w-3.5 h-3.5" />
                                                    </button>
                                                </Tooltip>
                                                <Tooltip
                                                    text={
                                                        indice === data.experiencia_cronologica.length - 1
                                                            ? 'Este antecedente ya se encuentra en la última posición.'
                                                            : 'Mover este antecedente una posición hacia abajo.'
                                                    }
                                                    position="top"
                                                >
                                                    <button
                                                        type="button"
                                                        onClick={() => moverExperiencia(indice, 1)}
                                                        disabled={indice === data.experiencia_cronologica.length - 1}
                                                        className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-100 disabled:opacity-40"
                                                    >
                                                        <ArrowDown className="w-3.5 h-3.5" />
                                                    </button>
                                                </Tooltip>
                                                <Tooltip text="Eliminar este bloque de experiencia de su perfil." position="top">
                                                    <button
                                                        type="button"
                                                        onClick={() => eliminarExperiencia(indice)}
                                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 border border-red-200 text-xs font-bold text-red-600 hover:bg-red-100 transition-colors"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                        <span>Quitar</span>
                                                    </button>
                                                </Tooltip>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div>
                                                <div className="flex items-center gap-1.5 mb-1.5">
                                                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                                                        Período
                                                    </label>
                                                    <IconoAyuda text="Rango de años o fechas en que desempeñó el cargo (por ejemplo, año de inicio y fin o vigencia actual)." />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={item.periodo}
                                                    onChange={(e) =>
                                                        actualizarCampoExperiencia(indice, 'periodo', e.target.value)
                                                    }
                                                    placeholder=""
                                                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                                                />
                                            </div>

                                            <div>
                                                <div className="flex items-center gap-1.5 mb-1.5">
                                                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                                                        Cargo / Rol
                                                    </label>
                                                    <IconoAyuda text="Título del puesto, jerarquía o función principal ejercida en ese período." />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={item.cargo}
                                                    onChange={(e) =>
                                                        actualizarCampoExperiencia(indice, 'cargo', e.target.value)
                                                    }
                                                    placeholder=""
                                                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                                                />
                                            </div>

                                            <div>
                                                <div className="flex items-center gap-1.5 mb-1.5">
                                                    <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                                                        Institución / Empresa
                                                    </label>
                                                    <IconoAyuda text="Nombre de la firma, organismo público, empresa o institución académica." />
                                                </div>
                                                <input
                                                    type="text"
                                                    value={item.institucion}
                                                    onChange={(e) =>
                                                        actualizarCampoExperiencia(indice, 'institucion', e.target.value)
                                                    }
                                                    placeholder=""
                                                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <div className="flex items-center gap-1.5 mb-1.5">
                                                <label className="block text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                                                    Responsabilidades y logros
                                                </label>
                                                <IconoAyuda text="Sintetice las funciones clave, proyectos relevantes y resultados alcanzados en este rol." />
                                            </div>
                                            <textarea
                                                rows={2}
                                                value={item.detalle}
                                                onChange={(e) =>
                                                    actualizarCampoExperiencia(indice, 'detalle', e.target.value)
                                                }
                                                placeholder=""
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
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 text-xs text-slate-500">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
                            <Clock className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                            <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                Estado del Registro
                            </span>
                            <span className="font-semibold text-slate-700 block truncate">
                                Última modificación: {formatearUltimaModificacion(perfil?.updated_at ?? datosUsuario?.updated_at)}
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full sm:w-auto sm:justify-end">
                        <Tooltip text="Descartar cambios no guardados y restablecer los últimos datos guardados." position="top" className="w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={handleCancelar}
                                disabled={processing}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all disabled:opacity-50"
                            >
                                <RotateCcw className="w-4 h-4 text-slate-500" />
                                <span>Cancelar</span>
                            </button>
                        </Tooltip>

                        <Tooltip text="Previsualizar cómo verán su perfil los clientes en el portal público." position="top" className="w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={() => setMostrarVistaPrevia(true)}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl border border-amber-500/60 bg-amber-50/50 text-xs sm:text-sm font-medium text-slate-900 hover:bg-amber-100/70 transition-all cursor-pointer"
                            >
                                <Eye className="w-4 h-4 text-amber-600" />
                                <span>Vista Previa</span>
                            </button>
                        </Tooltip>

                        <Tooltip
                            text={
                                processing
                                    ? 'Guardando los cambios de su perfil profesional...'
                                    : 'Guardar toda la información de su ficha profesional.'
                            }
                            position="top"
                            className="col-span-2 w-full sm:w-auto"
                        >
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-blue-600 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-60"
                            >
                                <Save className="w-4 h-4" />
                                <span>{processing ? 'Guardando cambios...' : 'Guardar Cambios'}</span>
                            </button>
                        </Tooltip>
                    </div>
                </div>
            </form>

            {/* =========================================================
                MODAL DE VISTA PREVIA PÚBLICA EN TIEMPO REAL
            ========================================================= */}
            <div
                onClick={(e) => {
                    if (e.target === e.currentTarget) setMostrarVistaPrevia(false);
                }}
                className={`fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 transition-all duration-300 ease-in-out ${mostrarVistaPrevia
                        ? 'opacity-100 pointer-events-auto visible'
                        : 'opacity-0 pointer-events-none invisible'
                    }`}
                aria-hidden={!mostrarVistaPrevia}
            >
                <div
                    className={`bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200/80 overflow-hidden my-auto transition-all duration-300 ease-out ${mostrarVistaPrevia
                            ? 'opacity-100 translate-y-0 scale-100'
                            : 'opacity-0 translate-y-4 scale-95'
                        }`}
                >
                    {/* Encabezado Superior en Azul Marino Institucional */}
                    <div className="bg-[#0B192C] px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 border-b border-amber-500/25">
                        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
                            <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24] shrink-0" />
                            <span className="text-[11px] sm:text-xs font-bold tracking-[0.14em] sm:tracking-[0.18em] uppercase text-amber-400 truncate">
                                VISTA PREVIA DEL PERFIL PÚBLICO
                            </span>
                        </div>
                        <Tooltip text="Cerrar la vista previa del perfil." position="left">
                            <button
                                type="button"
                                onClick={() => setMostrarVistaPrevia(false)}
                                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                                aria-label="Cerrar vista previa"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Contenido del Modal con scroll interno si es necesario */}
                    <div className="p-4 sm:p-6 lg:p-8 max-h-[82dvh] overflow-y-auto sleek-scrollbar space-y-5 sm:space-y-6 bg-slate-50/50">
                        {/* Cabecera del Profesional */}
                        <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 sm:gap-6">
                            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
                                {fotoPreview ? (
                                    <img
                                        src={fotoPreview}
                                        alt={`${data.name} ${data.apellido}`}
                                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-[#0B192C]/30 ring-4 ring-[#0B192C]/10 shadow-md shrink-0"
                                    />
                                ) : (
                                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#0B192C] text-white flex flex-col items-center justify-center border-2 border-[#0B192C]/30 ring-4 ring-[#0B192C]/10 shadow-md shrink-0">
                                        <span className="text-2xl font-extrabold tracking-wider">
                                            {obtenerIniciales()}
                                        </span>
                                        <span className="text-[10px] uppercase tracking-widest text-slate-300 mt-0.5">
                                            Sin foto
                                        </span>
                                    </div>
                                )}

                                <div className="space-y-2 pt-1">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#0B192C]/5 text-[#0B192C] border border-[#0B192C]/20">
                                        <ShieldCheck className="w-3.5 h-3.5 text-[#0B192C]" />
                                        PROFESIONAL SEJ CONSULTORA
                                    </span>

                                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                                        {`${(data.name || '').trim()} ${(data.apellido || '').trim()}`.trim() || (
                                            <span className="text-slate-400 font-normal italic text-lg">
                                                Sin información cargada aún
                                            </span>
                                        )}
                                    </h3>

                                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs text-slate-600 font-medium">
                                        <span className="inline-flex items-center gap-1 text-slate-600">
                                            <Briefcase className="w-3.5 h-3.5 text-[#0B192C]" />
                                            {datosUsuario?.area || 'Sin área técnica asignada'}
                                        </span>
                                        <span className="text-slate-300">&bull;</span>
                                        <span className="inline-flex items-center gap-1 text-slate-600">
                                            <MapPin className="w-3.5 h-3.5 text-[#0B192C]" />
                                            {datosUsuario?.sede || 'Sede Institucional SEJ'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="shrink-0 w-full sm:w-auto">
                                <button
                                    type="button"
                                    onClick={() => toastInfo('Botón de demostración en modo Vista Previa.', 'Vista Previa')}
                                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#0B192C] hover:bg-slate-800 text-white font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer whitespace-nowrap"
                                >
                                    Contactar Profesional
                                </button>
                            </div>
                        </div>

                        {/* Tarjetas de Contacto Directo */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-[#0B192C]/5 border border-[#0B192C]/15 text-[#0B192C] flex items-center justify-center shrink-0">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Teléfono Directo
                                    </span>
                                    {data.telefono && data.telefono.trim() ? (
                                        <span className="text-sm font-bold text-slate-800 truncate block">
                                            {data.telefono}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-slate-400 italic">
                                            Sin información cargada aún
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-2xs flex items-center gap-3.5">
                                <div className="w-10 h-10 rounded-xl bg-[#0B192C]/5 border border-[#0B192C]/15 text-[#0B192C] flex items-center justify-center shrink-0">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Correo Corporativo
                                    </span>
                                    {data.email && data.email.trim() ? (
                                        <span className="text-sm font-bold text-slate-800 truncate block">
                                            {data.email}
                                        </span>
                                    ) : (
                                        <span className="text-xs text-slate-400 italic">
                                            Sin información cargada aún
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Cuerpo en 2 Columnas (lg:grid-cols-3) */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                            {/* Columna Izquierda (2/3): Sobre mí + Experiencia Profesional */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Sobre mí */}
                                <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-3">
                                    <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                        <FileText className="w-4 h-4 text-[#0B192C]" />
                                        <span>Sobre mí</span>
                                    </h4>
                                    {data.descripcion && data.descripcion.trim() ? (
                                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                                            {data.descripcion}
                                        </p>
                                    ) : (
                                        <p className="text-xs text-slate-400 italic">
                                            Sin información cargada aún
                                        </p>
                                    )}
                                </div>

                                {/* Experiencia Profesional */}
                                <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
                                    <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                        <Briefcase className="w-4 h-4 text-[#0B192C]" />
                                        <span>Experiencia Profesional</span>
                                    </h4>

                                    {obtenerExperienciasValidas().length > 0 ? (
                                        <div className="space-y-4">
                                            {obtenerExperienciasValidas().map((exp, idx) => (
                                                <div
                                                    key={idx}
                                                    className="relative pl-4 border-l-2 border-[#0B192C] space-y-1"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                                        <h5 className="text-sm font-bold text-slate-900">
                                                            {exp.cargo?.trim() || 'Cargo no especificado'}
                                                        </h5>
                                                        {exp.periodo?.trim() && (
                                                            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#0B192C]/5 text-[#0B192C] border border-[#0B192C]/20">
                                                                {exp.periodo}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {exp.institucion?.trim() && (
                                                        <p className="text-xs font-semibold text-slate-500">
                                                            {exp.institucion}
                                                        </p>
                                                    )}
                                                    {exp.detalle?.trim() && (
                                                        <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                                                            {exp.detalle}
                                                        </p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-slate-400 italic">
                                            Sin información cargada aún
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* Columna Derecha (1/3): Servicios que ofrece */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-2xs space-y-4">
                                    <h4 className="text-sm font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                                        <ListChecks className="w-4 h-4 text-amber-600" />
                                        <span>Servicios que ofrece</span>
                                    </h4>

                                    {obtenerListaServicios().length > 0 ? (
                                        <ul className="space-y-2.5">
                                            {obtenerListaServicios().map((servicio, idx) => (
                                                <li
                                                    key={idx}
                                                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-snug"
                                                >
                                                    <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                                                    <span>{servicio}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-xs text-slate-400 italic">
                                            Sin información cargada aún
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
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
