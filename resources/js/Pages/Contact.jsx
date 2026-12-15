import { useState, useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import PublicLayout from '@/Layouts/PublicLayout';
import ScrollReveal from '@/Components/ScrollReveal';
import SelectorPicker from '@/Components/SelectorPicker';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { Building, MapPin, Phone, Mail, CheckCircle2, AlertCircle, X, UserCheck } from 'lucide-react';

export default function Contact({ auth, sedes = [], areas = [], profesionalSeleccionado = null }) {
    const [heroLoaded, setHeroLoaded] = useState(false);

    useEffect(() => {
        const frame = requestAnimationFrame(() => setHeroLoaded(true));
        return () => cancelAnimationFrame(frame);
    }, []);

    // Catálogo de áreas técnicas (desde BD o predeterminadas)
    const areasPredeterminadas = [
        'Contable y Tributaria',
        'Jurídica y Legal',
        'Gestoría y Habilitaciones',
        'Auditoría Técnica',
        'Consultoría Corporativa',
    ];
    const listaAreas = (areas && areas.length > 0) ? areas : areasPredeterminadas;

    // Extraer provincias únicas de las sedes de la BD
    const provinciasUnicas = [...new Set(sedes.map(s => s.provincia).filter(Boolean))];

    // Provincia activa seleccionada
    const [selectedProvincia, setSelectedProvincia] = useState(provinciasUnicas.length > 0 ? provinciasUnicas[0] : '');

    // Profesional destinatario si el visitante llegó desde "Servicios y Profesionales"
    const [profesionalDestino, setProfesionalDestino] = useState(profesionalSeleccionado || null);

    // Leer área inicial si viene por query string o desde el profesional seleccionado
    const obtenerAreaInicial = () => {
        if (profesionalSeleccionado?.area) {
            return profesionalSeleccionado.area;
        }
        if (typeof window !== 'undefined') {
            const params = new URLSearchParams(window.location.search);
            const areaQuery = params.get('area');
            if (areaQuery) return areaQuery.trim();
        }
        return '';
    };

    // Estado del formulario con useForm de Inertia
    const {
        data: formData,
        setData,
        post,
        processing: enviando,
        errors,
        setError,
        clearErrors,
        transform,
    } = useForm({
        nombre: '',
        apellidos: '',
        email: '',
        telefono: '',
        cuit: '',
        area: obtenerAreaInicial(),
        mensaje: '',
        profesional_asignado_id: profesionalSeleccionado?.id ?? null,
        acepta_privacidad: false,
    });
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [alerta, setAlerta] = useState({
        visible: false,
        tipo: 'exito',
        titulo: '',
        mensaje: '',
    });

    useEffect(() => {
        if (!alerta.visible) return;
        const timer = setTimeout(() => {
            setAlerta((prev) => ({ ...prev, visible: false }));
        }, 5000);
        return () => clearTimeout(timer);
    }, [alerta.visible, alerta.mensaje]);

    // Filtrar sedes por la provincia activa
    const sedesFiltradas = sedes.filter(s => s.provincia === selectedProvincia);

    // Sede representativa para usar en el mensaje de éxito
    const activeSedeParaCTAs = sedesFiltradas.length > 0 ? sedesFiltradas[0] : (sedes[0] || {});

    const handleSubmit = (e) => {
        e.preventDefault();
        const erroresLocales = {};

        if (!formData.email || !formData.email.trim()) {
            erroresLocales.email = 'El campo Correo Electrónico es obligatorio.';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
            erroresLocales.email = 'Ingrese un correo electrónico válido.';
        }

        if (!formData.telefono || !formData.telefono.trim()) {
            erroresLocales.telefono = 'El campo Teléfono de Contacto es obligatorio.';
        }

        if (!profesionalDestino && !formData.area) {
            erroresLocales.area = 'Debe seleccionar el área técnica correspondiente a su consulta para continuar.';
        }

        if (!formData.acepta_privacidad) {
            erroresLocales.acepta_privacidad = 'Debe leer y aceptar la Política de Privacidad para enviar su consulta.';
        }

        if (Object.keys(erroresLocales).length > 0) {
            setError(erroresLocales);
            return;
        }

        clearErrors();

        transform((data) => (
            profesionalDestino
                ? { ...data, area: profesionalDestino.area || '' }
                : data
        ));

        post(route('contacto.enviar'), {
            preserveScroll: true,
            onSuccess: () => {
                setFormSubmitted(true);
                setAlerta({
                    visible: true,
                    tipo: 'exito',
                    titulo: '¡Consulta enviada!',
                    mensaje: profesionalDestino
                        ? `Su consulta fue enviada directamente a ${profesionalDestino.nombre}.`
                        : `Su consulta fue enviada correctamente al área de ${formData.area}.`,
                });
            },
            onError: (validationErrors) => {
                const primerError = Object.values(validationErrors)[0];
                if (primerError) {
                    setAlerta({
                        visible: true,
                        tipo: 'error',
                        titulo: 'Verifique los datos',
                        mensaje: primerError,
                    });
                }
            },
        });
    };

    const handleQuitarProfesional = () => {
        setProfesionalDestino(null);
        setData('profesional_asignado_id', null);
    };

    const handleNuevaConsulta = () => {
        setData({
            nombre: '',
            apellidos: '',
            email: '',
            telefono: '',
            cuit: '',
            area: profesionalDestino?.area || '',
            mensaje: '',
            profesional_asignado_id: profesionalDestino?.id ?? null,
            acepta_privacidad: false,
        });
        clearErrors();
        setFormSubmitted(false);
    };

    return (
        <PublicLayout auth={auth}>
            <Head title="Contacto y Sedes Provinciales - SEJ Consultora" />

            {/* Alerta flotante de confirmación */}
            {alerta.visible && (
                <div
                    role="alert"
                    className={`fixed top-24 right-4 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] rounded-2xl border p-4 shadow-xl backdrop-blur-md animate-fadeIn flex items-start gap-3 ${
                        alerta.tipo === 'error'
                            ? 'bg-red-50/95 border-red-200 text-red-900'
                            : 'bg-emerald-50/95 border-emerald-200 text-emerald-900'
                    }`}
                >
                    <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            alerta.tipo === 'error'
                                ? 'bg-red-100 text-red-600'
                                : 'bg-emerald-100 text-emerald-600'
                        }`}
                    >
                        {alerta.tipo === 'error' ? (
                            <AlertCircle className="w-5 h-5" />
                        ) : (
                            <CheckCircle2 className="w-5 h-5" />
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold leading-snug">{alerta.titulo}</p>
                        <p
                            className={`text-xs mt-0.5 leading-relaxed ${
                                alerta.tipo === 'error' ? 'text-red-700' : 'text-emerald-700'
                            }`}
                        >
                            {alerta.mensaje}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setAlerta((prev) => ({ ...prev, visible: false }))}
                        aria-label="Cerrar alerta"
                        className={`p-1 rounded-lg transition-colors cursor-pointer ${
                            alerta.tipo === 'error'
                                ? 'text-red-500 hover:bg-red-100'
                                : 'text-emerald-600 hover:bg-emerald-100'
                        }`}
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}

            <div className="bg-sej-surface py-12 lg:py-16 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    {/* Breadcrumb y Encabezado con Staggered Fade-Up */}
                    <div className="mb-12">
                        <div
                            className={`flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 mb-3 transition-all duration-700 ease-out delay-75 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                        >
                            <Link href="/" className="hover:text-sej-primary transition">Inicio</Link>
                            <span>&gt;</span>
                            <span className="text-sej-accent">Contacto</span>
                        </div>
                        <h1
                            className={`text-4xl sm:text-5xl font-extrabold text-sej-primary tracking-tight leading-tight transition-all duration-700 ease-out delay-100 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                        >
                            Estamos a su disposición. <br className="hidden sm:inline" />
                            <span className="text-sej-primary">Contáctenos hoy mismo.</span>
                        </h1>
                        <p
                            className={`mt-3 text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed transition-all duration-700 ease-out delay-200 ${heroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                                }`}
                        >
                            Ya sea para una consulta jurídica compleja, una auditoría económica o asesoría estratégica empresarial, nuestro equipo está listo para proporcionarle la seguridad que necesita.
                        </p>
                    </div>

                    {/* ============================================================== */}
                    {/* GRID PRINCIPAL: Formulario + Información de Sedes             */}
                    {/* ============================================================== */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

                        {/* COLUMNA IZQUIERDA: Formulario de Admisión */}
                        <ScrollReveal className="lg:col-span-7">
                            <div className="card-sej p-8 md:p-10 border border-gray-100 hover:shadow-xl hover:border-amber-400/30 transition-all duration-300">
                                <h3 className="text-2xl font-bold text-sej-primary mb-2">
                                    {profesionalDestino ? `Consulta para ${profesionalDestino.nombre}` : 'Envíanos un mensaje'}
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-500 mb-6">
                                    {profesionalDestino
                                        ? 'Su mensaje será enviado directamente a la bandeja personal del profesional seleccionado.'
                                        : 'Complete el siguiente formulario y un consultor especializado se pondrá en contacto con usted en menos de 24 horas.'}
                                </p>

                                {profesionalDestino && !formSubmitted && (
                                    <div className="mb-6 p-4 rounded-xl bg-slate-900 text-white border border-amber-400/30 flex items-center justify-between gap-3 shadow-sm">
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-300 flex items-center justify-center shrink-0">
                                                <UserCheck className="w-5 h-5" />
                                            </div>
                                            <div className="min-w-0">
                                                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
                                                    Contacto Directo con Profesional
                                                </span>
                                                <p className="text-sm font-bold text-white truncate">
                                                    {profesionalDestino.nombre}
                                                </p>
                                                {profesionalDestino.area && (
                                                    <p className="text-xs text-slate-300 truncate">
                                                        {profesionalDestino.area}
                                                        {profesionalDestino.sede ? ` • ${profesionalDestino.sede}` : ''}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleQuitarProfesional}
                                            className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                                            title="Cambiar a consulta general"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}

                                {formSubmitted ? (
                                    <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4">
                                        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h4 className="text-xl font-bold text-emerald-900">
                                            Consulta de Admisión Enviada
                                        </h4>
                                        <p className="text-sm text-emerald-700 max-w-md mx-auto">
                                            {profesionalDestino ? (
                                                <>
                                                    Gracias por comunicarse con SEJ Consultora. Su consulta fue dirigida directamente a <strong>{profesionalDestino.nombre}</strong>. El profesional revisará su caso a la brevedad.
                                                </>
                                            ) : (
                                                <>
                                                    Gracias por comunicarse con SEJ Consultora. Su consulta ha sido enviada con éxito al área de <strong>{formData.area || 'atención seleccionada'}</strong> ({activeSedeParaCTAs?.provincia || 'Sede Central'}). Un profesional senior revisará su caso a la brevedad.
                                                </>
                                            )}
                                        </p>
                                        <button
                                            type="button"
                                            onClick={handleNuevaConsulta}
                                            className="text-xs font-bold text-emerald-800 underline hover:text-emerald-900 cursor-pointer"
                                        >
                                            Enviar otra consulta
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-5">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <div className="flex items-center gap-1.5 mb-2">
                                                    <label htmlFor="contact_nombre" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                                        Nombre
                                                    </label>
                                                    <IconoAyuda text="Ingrese su nombre de pila o nombre del contacto responsable." />
                                                </div>
                                                <input
                                                    id="contact_nombre"
                                                    type="text"
                                                    required
                                                    value={formData.nombre}
                                                    onChange={(e) => setData('nombre', e.target.value)}
                                                    className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                                />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-1.5 mb-2">
                                                    <label htmlFor="contact_apellidos" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                                        Apellidos
                                                    </label>
                                                    <IconoAyuda text="Ingrese su apellido o razón social de la empresa consultante." />
                                                </div>
                                                <input
                                                    id="contact_apellidos"
                                                    type="text"
                                                    required
                                                    value={formData.apellidos}
                                                    onChange={(e) => setData('apellidos', e.target.value)}
                                                    className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <div className="flex items-center gap-1.5 mb-2">
                                                    <label htmlFor="contact_email" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                                        Correo Electrónico
                                                    </label>
                                                    <IconoAyuda text="Casilla de correo válida donde recibirá la respuesta formal de nuestro equipo." />
                                                </div>
                                                <input
                                                    id="contact_email"
                                                    type="email"
                                                    required
                                                    aria-required="true"
                                                    aria-invalid={Boolean(errors.email)}
                                                    value={formData.email}
                                                    onChange={(e) => {
                                                        setData('email', e.target.value);
                                                        if (errors.email) clearErrors('email');
                                                    }}
                                                    className={`w-full rounded-xl border focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm ${
                                                        errors.email ? 'border-red-500 ring-1 ring-red-400 bg-red-50/20' : 'border-gray-200'
                                                    }`}
                                                />
                                                {errors.email && (
                                                    <p className="mt-1.5 text-xs text-red-600 font-medium">
                                                        {errors.email}
                                                    </p>
                                                )}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-1.5 mb-2">
                                                    <label htmlFor="contact_telefono" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                                        Teléfono de Contacto
                                                    </label>
                                                    <IconoAyuda text="Número telefónico con código de área para coordinar atención o reuniones." />
                                                </div>
                                                <input
                                                    id="contact_telefono"
                                                    type="tel"
                                                    required
                                                    aria-required="true"
                                                    aria-invalid={Boolean(errors.telefono)}
                                                    value={formData.telefono}
                                                    onChange={(e) => {
                                                        setData('telefono', e.target.value);
                                                        if (errors.telefono) clearErrors('telefono');
                                                    }}
                                                    className={`w-full rounded-xl border focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm ${
                                                        errors.telefono ? 'border-red-500 ring-1 ring-red-400 bg-red-50/20' : 'border-gray-200'
                                                    }`}
                                                />
                                                {errors.telefono && (
                                                    <p className="mt-1.5 text-xs text-red-600 font-medium">
                                                        {errors.telefono}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        {/* CUIT o CUIL - Abajo de los datos */}
                                        <div>
                                            <div className="flex items-center gap-1.5 mb-2">
                                                <label htmlFor="contact_cuit" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                                    CUIT o CUIL
                                                </label>
                                                <IconoAyuda text="Ingrese su clave tributaria de 11 dígitos, con o sin guiones (formato XX-XXXXXXXX-X)." />
                                            </div>
                                            <input
                                                id="contact_cuit"
                                                type="text"
                                                required
                                                aria-required="true"
                                                aria-invalid={Boolean(errors.cuit || errors.cuit_cuil)}
                                                value={formData.cuit}
                                                onChange={(e) => {
                                                    setData('cuit', e.target.value);
                                                    if (errors.cuit || errors.cuit_cuil) clearErrors('cuit', 'cuit_cuil');
                                                }}
                                                placeholder=""
                                                className={`w-full rounded-xl border focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm ${
                                                    (errors.cuit || errors.cuit_cuil) ? 'border-red-500 ring-1 ring-red-400 bg-red-50/20' : 'border-gray-200'
                                                }`}
                                            />
                                            {(errors.cuit || errors.cuit_cuil) && (
                                                <p className="mt-1.5 text-xs text-red-600 font-medium">
                                                    {errors.cuit || errors.cuit_cuil}
                                                </p>
                                            )}
                                        </div>

                                        {/* Área a mandar el correo (solo para consultas generales, oculto al contactar a un profesional específico) */}
                                        {!profesionalDestino && (
                                            <div>
                                                <div className="flex items-center gap-1.5 mb-2">
                                                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                                        Área a mandar el correo <span className="text-red-500">*</span>
                                                    </label>
                                                    <IconoAyuda text="Seleccione el departamento técnico que mejor se ajuste a su consulta para derivarla correctamente." />
                                                </div>
                                                <SelectorPicker
                                                    width="100%"
                                                    value={formData.area}
                                                    onChange={(val) => {
                                                        setData('area', val);
                                                        if (val) clearErrors('area');
                                                    }}
                                                    placeholder="Seleccionar..."
                                                    options={listaAreas.map((item) => {
                                                        const nombreArea = typeof item === 'string' ? item : item.nombre;
                                                        return { value: nombreArea, label: nombreArea };
                                                    })}
                                                    triggerClassName={`py-3 px-4 text-sm rounded-xl ${errors.area ? 'border-red-500 ring-1 ring-red-400 bg-red-50/20' : 'border-gray-200'
                                                        }`}
                                                />
                                                {errors.area && (
                                                    <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                                                        <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                        </svg>
                                                        {errors.area}
                                                    </p>
                                                )}
                                            </div>
                                        )}

                                        <div>
                                            <div className="flex items-center gap-1.5 mb-2">
                                                <label htmlFor="contact_mensaje" className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                                                    Su mensaje o consulta
                                                </label>
                                                <IconoAyuda
                                                    text={
                                                        profesionalDestino
                                                            ? `Resuma su situación o consulta para ${profesionalDestino.nombre} indicando objetivo y plazos si los hubiera.`
                                                            : 'Describa brevemente su situación, consulta o requerimiento para orientar al equipo correspondiente.'
                                                    }
                                                />
                                            </div>
                                            <textarea
                                                id="contact_mensaje"
                                                rows="4"
                                                required
                                                value={formData.mensaje}
                                                onChange={(e) => setData('mensaje', e.target.value)}
                                                placeholder=""
                                                className="w-full rounded-xl border border-gray-200 focus:ring-2 focus:ring-sej-highlight focus:border-sej-highlight py-3 px-4 text-sm"
                                            ></textarea>
                                        </div>

                                        {/* Aceptación obligatoria de Política de Privacidad y Términos Legales */}
                                        <div className="pt-1">
                                            <label
                                                htmlFor="acepta_privacidad"
                                                className={`flex items-start gap-3 p-3.5 rounded-xl border transition-colors cursor-pointer ${
                                                    errors.acepta_privacidad
                                                        ? 'border-red-300 bg-red-50/40'
                                                        : 'border-gray-200 bg-gray-50/60 hover:border-sej-primary/30'
                                                }`}
                                            >
                                                <input
                                                    id="acepta_privacidad"
                                                    name="acepta_privacidad"
                                                    type="checkbox"
                                                    checked={formData.acepta_privacidad}
                                                    onChange={(e) => {
                                                        const checked = e.target.checked;
                                                        setData('acepta_privacidad', checked);
                                                        if (checked) clearErrors('acepta_privacidad');
                                                    }}
                                                    aria-required="true"
                                                    aria-invalid={Boolean(errors.acepta_privacidad)}
                                                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-sej-primary focus:ring-sej-primary shrink-0 cursor-pointer"
                                                />
                                                <span className="text-xs sm:text-[13px] text-gray-600 leading-relaxed select-none">
                                                    He leído y acepto la{' '}
                                                    <a
                                                        href={route('politica.privacidad')}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="text-sej-primary font-semibold underline decoration-sej-accent decoration-2 underline-offset-2 hover:text-sej-accent transition-colors"
                                                    >
                                                        Política de Privacidad
                                                    </a>{' '}
                                                    y los{' '}
                                                    <a
                                                        href={route('terminos.legales')}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="text-sej-primary font-semibold underline decoration-sej-accent decoration-2 underline-offset-2 hover:text-sej-accent transition-colors"
                                                    >
                                                        Términos Legales
                                                    </a>
                                                    .{' '}
                                                    <span className="text-red-500 font-bold">*</span>
                                                </span>
                                            </label>
                                            {errors.acepta_privacidad && (
                                                <p className="mt-1.5 text-xs text-red-600 font-medium flex items-center gap-1">
                                                    <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                                    </svg>
                                                    {errors.acepta_privacidad}
                                                </p>
                                            )}
                                        </div>

                                        <Tooltip
                                            text={enviando ? 'Enviando su consulta...' : 'Enviar su consulta formal al equipo de SEJ Consultora.'}
                                            position="top"
                                            className="w-full"
                                        >
                                            <button
                                                type="submit"
                                                disabled={enviando}
                                                className="w-full bg-sej-primary text-white font-bold py-4 px-6 rounded-xl hover:bg-opacity-95 transition shadow-md flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
                                            >
                                                <svg className="w-4 h-4 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                                </svg>
                                                {enviando ? 'Enviando...' : 'Enviar Consulta'}
                                            </button>
                                        </Tooltip>
                                    </form>
                                )}
                            </div>
                        </ScrollReveal>

                        {/* COLUMNA DERECHA: Sedes Provinciales Interactivas */}
                        <ScrollReveal delay={150} className="lg:col-span-5 space-y-6">

                            {/* Selector de Sedes Provinciales */}
                            <div className="bg-white rounded-2xl shadow-card p-6 border border-gray-100 transition-all duration-300 hover:shadow-xl hover:border-amber-400/30">
                                <span className="badge-gold text-[10px] mb-2">
                                    Jurisdicciones en Argentina
                                </span>
                                <h3 className="text-lg font-bold text-sej-primary mb-3">
                                    Sedes Operativas
                                </h3>

                                {/* Tabs de Selección de Sede */}
                                <div className="inline-flex flex-wrap gap-2 bg-gray-100 p-1.5 rounded-xl mb-6">
                                    {provinciasUnicas.map((provincia, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => setSelectedProvincia(provincia)}
                                            className={`py-2 px-2.5 rounded-lg text-xs font-bold transition-all duration-200 text-center cursor-pointer ${selectedProvincia === provincia
                                                ? 'bg-sej-primary text-white shadow-sm scale-[1.02]'
                                                : 'text-gray-600 hover:text-sej-primary'
                                                }`}
                                        >
                                            {provincia}
                                        </button>
                                    ))}
                                </div>

                                {/* Fichas de las Sedes de la Provincia Seleccionada con transición suave */}
                                <div key={selectedProvincia} className="space-y-6 animate-fadeIn">
                                    {sedesFiltradas.map((sede) => (
                                        <div key={sede.id} className="space-y-4 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                                            {/* Nombre de la Sede */}
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <Building className="w-4 h-4" />
                                                </div>
                                                <h4 className="font-bold text-sej-primary text-base">
                                                    {sede.nombre}
                                                </h4>
                                            </div>

                                            {/* Director de Sede */}
                                            <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <UserCheck className="w-4 h-4" />
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Director de Sede</span>
                                                    <span className="text-gray-800 font-semibold">
                                                        {sede.director_nombre || (typeof sede.director === 'string' ? sede.director : null) || 'No asignado'}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Dirección */}
                                            <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <MapPin className="w-4 h-4" />
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Dirección</span>
                                                    <span className="text-gray-800 font-semibold">{sede.direccion}</span>
                                                    <span className="text-gray-500 block">{sede.provincia}{sede.pais ? `, ${sede.pais}` : ''}</span>
                                                </div>
                                            </div>

                                            {/* Teléfono Directo */}
                                            <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <Phone className="w-4 h-4" />
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Teléfono Directo</span>
                                                    <a href={`tel:${sede.telefono_contacto}`} className="text-sej-primary font-bold hover:text-sej-highlight transition block">
                                                        {sede.telefono_contacto || 'No disponible'}
                                                    </a>
                                                </div>
                                            </div>

                                            {/* Email */}
                                            <div className="flex items-start gap-3 pt-3 border-t border-gray-100">
                                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-sej-highlight flex items-center justify-center flex-shrink-0">
                                                    <Mail className="w-4 h-4" />
                                                </div>
                                                <div className="text-xs">
                                                    <span className="font-bold text-gray-500 block uppercase tracking-wider text-[10px]">Email Institucional</span>
                                                    <a href={`mailto:${sede.email}`} className="text-sej-primary font-medium hover:text-sej-highlight transition block">
                                                        {sede.email || 'No disponible'}
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    ))}

                                    {sedesFiltradas.length === 0 && (
                                        <p className="text-sm text-gray-500 text-center py-4">No hay sedes registradas para esta provincia.</p>
                                    )}
                                </div>

                                {/* Enlace al mapa interactivo en Inicio */}
                                <div className="mt-6 pt-5 border-t border-gray-100">
                                    <Link
                                        href="/#mapa-sedes"
                                        className="w-full py-2.5 px-4 rounded-xl border border-sej-primary/30 text-sej-primary hover:bg-sej-primary hover:text-white hover:-translate-y-0.5 transition-all duration-200 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-sm group"
                                    >
                                        <MapPin className="w-3.5 h-3.5 text-sej-highlight group-hover:text-white transition-colors" />
                                        <span className="group-hover:translate-x-0.5 transition-transform">Ver Sedes en el Mapa &rarr;</span>
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                </div>
            </div>
        </PublicLayout>
    );
}
