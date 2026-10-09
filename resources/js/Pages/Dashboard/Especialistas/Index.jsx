import React, { useState, useMemo, useEffect } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { toastExito, toastInfo, toastError } from '@/composables/useToast';

import BannerEstadoValidacion from './Components/BannerEstadoValidacion';
import FormularioDatosBasicos from './Components/FormularioDatosBasicos';
import EtiquetasEspecialidad from './Components/EtiquetasEspecialidad';
import GestionCasosExito from './Components/GestionCasosExito';
import GestionPosgrados from './Components/GestionPosgrados';
import PanelTogglesVisibilidad from './Components/PanelTogglesVisibilidad';
import ResumenMetricasEspecialista from './Components/ResumenMetricasEspecialista';
import ModalDetalleEspecialista from '@/Components/ModalDetalleEspecialista';

import { 
    ExternalLink, 
    RotateCcw,
    Save,
    Send,
    Eye,
    ShieldCheck,
    UserCheck,
    BookOpen
} from 'lucide-react';

/**
 * Vista Principal: Autogestión Curricular de Especialistas
 * Permite al profesional del staff gestionar sus credenciales, foto, etiquetas,
 * posgrados, casos de éxito y visibilidad pública con aprobación directiva.
 */
export default function Index({ 
    auth, 
    especialista = null, 
    sedes = [], 
    areas = [], 
    metricas = {}, 
    flash = {},
    errors = {} 
}) {
    // Normalización de datos iniciales provenientes de Inertia o del usuario autenticado
    const datosIniciales = useMemo(() => {
        const esp = especialista || {};
        const usuarioAuth = auth?.user || {};

        const nombreInicial = esp.nombre || esp.name || `${usuarioAuth.name || ''} ${usuarioAuth.apellido || ''}`.trim() || 'Especialista Profesional';
        const cargoInicial = esp.cargo || esp.role || 'Consultor Asociado';
        const areaInicial = esp.area || usuarioAuth.area?.nombre || 'Seguridad Jurídica';
        const sedeInicial = esp.sede || usuarioAuth.sede?.nombre || 'Sede Central - Ciudad de Buenos Aires';
        const matriculaInicial = esp.matricula || usuarioAuth.matricula || '';
        const experienciaInicial = esp.experiencia || esp.experience || '10 años de ejercicio profesional';
        const fotoInicial = esp.fotoPerfil || esp.foto_perfil || esp.image || '';
        const idiomasIniciales = esp.idiomas || 'Español, Inglés';
        const lemaInicial = esp.lemaProfesional || esp.sobreTitulo || 'Compromiso técnico y excelencia en la resolución estratégica de controversias.';
        const biografiaInicial = esp.biografia || esp.sobreTexto || 'Profesional de amplia trayectoria en el asesoramiento directivo, estructuración de soluciones patrimoniales y prevención de contingencias corporativas.';

        const etiquetasIniciales = Array.isArray(esp.etiquetas) 
            ? esp.etiquetas 
            : (Array.isArray(esp.tags) ? esp.tags : ['Derecho Societario', 'Consultoría Estratégica', 'Blindaje Patrimonial']);

        const casosIniciales = Array.isArray(esp.casosExito) 
            ? esp.casosExito 
            : (Array.isArray(esp.casos_exito) ? esp.casos_exito : []);

        const posgradosIniciales = Array.isArray(esp.posgrados) 
            ? esp.posgrados 
            : [];

        const visibilidadInicial = esp.visibilidad || {
            mostrarExperiencia: true,
            mostrarCasosExito: true,
            mostrarPosgrados: true,
            mostrarMetricas: true,
            mostrarDisponibilidad: true
        };

        return {
            id: esp.id || usuarioAuth.id || 1,
            nombre: nombreInicial,
            cargo: cargoInicial,
            area: areaInicial,
            sede: sedeInicial,
            matricula: matriculaInicial,
            experiencia: experienciaInicial,
            fotoPerfil: fotoInicial,
            fotoArchivo: null,
            idiomas: idiomasIniciales,
            lemaProfesional: lemaInicial,
            biografia: biografiaInicial,
            etiquetas: etiquetasIniciales,
            casosExito: casosIniciales,
            posgrados: posgradosIniciales,
            visibilidad: visibilidadInicial,
            estadoAprobacion: esp.estadoAprobacion || esp.estado_aprobacion || 'aprobado',
            fechaUltimaRevision: esp.fechaUltimaRevision || esp.fecha_ultima_revision || null,
            observacionesTitular: esp.observacionesTitular || esp.observaciones_titular || null
        };
    }, [especialista, auth]);

    // Estado editable en memoria
    const [datosEdicion, setDatosEdicion] = useState(datosIniciales);
    // Copia prístina para calcular si existen modificaciones sin guardar
    const [datosOriginales, setDatosOriginales] = useState(datosIniciales);

    // Estado de validación por parte del Titular: 'aprobado' | 'pendiente' | 'borrador' | 'observado'
    const [estadoAprobacion, setEstadoAprobacion] = useState(datosIniciales.estadoAprobacion);
    const [estaGuardando, setEstaGuardando] = useState(false);
    const [modalVistaPreviaAbierto, setModalVistaPreviaAbierto] = useState(false);

    // Sincronizar si cambian las props de Inertia
    useEffect(() => {
        setDatosEdicion(datosIniciales);
        setDatosOriginales(datosIniciales);
        setEstadoAprobacion(datosIniciales.estadoAprobacion);
    }, [datosIniciales]);

    // Calcular si hay cambios no persistidos
    const tieneCambiosSinGuardar = useMemo(() => {
        return JSON.stringify(datosEdicion) !== JSON.stringify(datosOriginales);
    }, [datosEdicion, datosOriginales]);

    // Manejadores de actualización de cada subsección
    const manejarActualizarDatosBasicos = (nuevosDatos) => {
        setDatosEdicion(nuevosDatos);
    };

    const manejarActualizarEtiquetas = (nuevasEtiquetas) => {
        setDatosEdicion(prev => ({
            ...prev,
            etiquetas: nuevasEtiquetas
        }));
    };

    const manejarActualizarCasosExito = (nuevosCasos) => {
        setDatosEdicion(prev => ({
            ...prev,
            casosExito: nuevosCasos
        }));
    };

    const manejarActualizarPosgrados = (nuevosPosgrados) => {
        setDatosEdicion(prev => ({
            ...prev,
            posgrados: nuevosPosgrados
        }));
    };

    const manejarActualizarVisibilidad = (nuevaVisibilidad) => {
        setDatosEdicion(prev => ({
            ...prev,
            visibilidad: nuevaVisibilidad
        }));
    };

    // Revertir modificaciones locales
    const manejarDescartarCambios = () => {
        const confirmar = window.confirm('¿Está seguro de revertir las modificaciones sin guardar y restablecer los datos originales?');
        if (confirmar) {
            setDatosEdicion({ ...datosOriginales });
            toastInfo('Se han descartado las modificaciones no guardadas.', 'Borrador Revertido');
        }
    };

    // Obtener ruta destino segura para la comunicación con el backend Laravel
    const resolverRutaGuardado = () => {
        try {
            if (typeof route === 'function') {
                if (route().has('dashboard.especialistas.actualizar')) return route('dashboard.especialistas.actualizar');
                if (route().has('dashboard.especialistas.guardar')) return route('dashboard.especialistas.guardar');
                if (route().has('dashboard.especialistas.update')) return route('dashboard.especialistas.update');
                if (route().has('dashboard.especialistas.store')) return route('dashboard.especialistas.store');
                if (route().has('dashboard.especialistas.index')) return route('dashboard.especialistas.index');
            }
        } catch (e) {
            // Continuar con URL estándar
        }
        return '/dashboard/especialistas';
    };

    // Construir FormData estructurado para soportar archivos de imagen y datos curriculares
    const construirFormData = (estadoDestino) => {
        const fd = new FormData();
        fd.append('nombre', datosEdicion.nombre || '');
        fd.append('cargo', datosEdicion.cargo || '');
        fd.append('area', datosEdicion.area || '');
        fd.append('sede', datosEdicion.sede || '');
        fd.append('matricula', datosEdicion.matricula || '');
        fd.append('experiencia', datosEdicion.experiencia || '');
        fd.append('idiomas', datosEdicion.idiomas || '');
        fd.append('lema_profesional', datosEdicion.lemaProfesional || '');
        fd.append('biografia', datosEdicion.biografia || '');
        fd.append('estado_aprobacion', estadoDestino);

        fd.append('etiquetas', JSON.stringify(datosEdicion.etiquetas || []));
        fd.append('casos_exito', JSON.stringify(datosEdicion.casosExito || []));
        fd.append('posgrados', JSON.stringify(datosEdicion.posgrados || []));
        fd.append('visibilidad', JSON.stringify(datosEdicion.visibilidad || {}));

        if (datosEdicion.fotoArchivo instanceof File) {
            fd.append('foto_perfil', datosEdicion.fotoArchivo);
        } else if (datosEdicion.fotoPerfil) {
            fd.append('foto_perfil_url', datosEdicion.fotoPerfil);
        }

        return fd;
    };

    // Guardar borrador localmente en el backend
    const manejarGuardarBorrador = () => {
        setEstaGuardando(true);
        const ruta = resolverRutaGuardado();
        const cargaUtil = construirFormData('borrador');

        router.post(ruta, cargaUtil, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setDatosOriginales({ ...datosEdicion });
                setEstadoAprobacion('borrador');
                setEstaGuardando(false);
                toastExito('Los cambios curriculares se guardaron como borrador institucional.', 'Borrador Guardado');
            },
            onError: (erroresRecibidos) => {
                setEstaGuardando(false);
                toastError('Hubo inconvenientes al guardar el borrador. Verifique los campos obligatorios.', 'Atención');
            }
        });
    };

    // Enviar modificaciones para Aprobación del Titular
    const manejarSolicitarAprobacion = () => {
        // Validaciones básicas antes de enviar
        if (!datosEdicion.nombre?.trim() || !datosEdicion.cargo?.trim() || !datosEdicion.biografia?.trim()) {
            toastError('Por favor complete su nombre, cargo y biografía profesional antes de enviar a revisión.', 'Datos Incompletos');
            return;
        }

        setEstaGuardando(true);
        const ruta = resolverRutaGuardado();
        const cargaUtil = construirFormData('pendiente');

        router.post(ruta, cargaUtil, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                const ahora = new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
                const datosActualizados = {
                    ...datosEdicion,
                    estadoAprobacion: 'pendiente',
                    fechaUltimaRevision: ahora
                };
                setDatosEdicion(datosActualizados);
                setDatosOriginales(datosActualizados);
                setEstadoAprobacion('pendiente');
                setEstaGuardando(false);

                toastExito(
                    'Sus modificaciones curriculares fueron remitidas exitosamente al Titular para su revisión y homologación pública.',
                    'Envío a Validación Confirmado'
                );
            },
            onError: (erroresRecibidos) => {
                setEstaGuardando(false);
                toastError('No fue posible remitir la solicitud. Verifique los campos del formulario.', 'Error de Envío');
            }
        });
    };

    // Adaptador de datos para el modal de vista previa pública institucional
    const especialistaParaVistaPrevia = useMemo(() => {
        return {
            ...datosEdicion,
            name: datosEdicion.nombre,
            role: datosEdicion.cargo,
            image: datosEdicion.fotoPerfil,
            experience: datosEdicion.experiencia,
            sobreTitulo: datosEdicion.lemaProfesional,
            sobreTexto: datosEdicion.biografia,
            tags: datosEdicion.etiquetas || [],
            casosExito: datosEdicion.casosExito || [],
            posgrados: datosEdicion.posgrados || [],
            visibilidad: datosEdicion.visibilidad || {}
        };
    }, [datosEdicion]);

    return (
        <>
            <Head title="Autogestión de Especialistas - SEJ Consultora" />

            <div className="max-w-7xl mx-auto py-2 sm:py-4">
                
                {/* Cabecera Principal de Autogestión Curricular */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                                Perfil Profesional
                            </span>
                            <span className="text-xs text-slate-400">•</span>
                            <span className="text-xs font-semibold text-slate-500">
                                Directorio y Autogestión Curricular
                            </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Autogestión Curricular
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium max-w-2xl">
                            Administre su información académica, especializaciones técnicas, casos de éxito e imagen institucional. Controle qué secciones serán visibles públicamente en el directorio de la consultora tras la validación directiva.
                        </p>
                    </div>

                    {/* Acciones de Cabecera: Acceso Directo al Directorio Web */}
                    <div className="flex items-center gap-3 w-full lg:w-auto">
                        <Link
                            href="/servicios#directorio-especialistas"
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition shadow-2xs w-full sm:w-auto"
                            target="_blank"
                            title="Ver cómo figura actualmente el directorio en el sitio web institucional"
                        >
                            <span>Ver Directorio Institucional</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>

                {/* Banner de Estado de Validación por el Titular */}
                <BannerEstadoValidacion 
                    estadoAprobacion={estadoAprobacion}
                    tieneCambiosSinGuardar={tieneCambiosSinGuardar}
                    fechaUltimaRevision={datosEdicion.fechaUltimaRevision}
                    observacionesTitular={datosEdicion.observacionesTitular}
                    estaGuardando={estaGuardando}
                    onGuardarBorrador={manejarGuardarBorrador}
                    onSolicitarAprobacion={manejarSolicitarAprobacion}
                    onAbrirVistaPrevia={() => setModalVistaPreviaAbierto(true)}
                    onDescartarCambios={manejarDescartarCambios}
                />

                {/* Disposición Principal en 2 Columnas */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* COLUMNA PRINCIPAL (8 columnas): Formularios de Contenido */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* 1. Datos Personales, Fotografía y Credenciales */}
                        <FormularioDatosBasicos 
                            datos={datosEdicion}
                            onChange={manejarActualizarDatosBasicos}
                            sedes={sedes}
                            areas={areas}
                            errores={errors}
                        />

                        {/* 2. Etiquetas de Especialización Técnica */}
                        <EtiquetasEspecialidad 
                            tags={datosEdicion.etiquetas}
                            etiquetas={datosEdicion.etiquetas}
                            onChange={manejarActualizarEtiquetas}
                        />

                        {/* 3. CRUD de Casos de Éxito e Intervenciones */}
                        <GestionCasosExito 
                            casosExito={datosEdicion.casosExito}
                            onChange={manejarActualizarCasosExito}
                        />

                        {/* 4. CRUD de Posgrados, Maestrías y Certificaciones */}
                        <GestionPosgrados 
                            posgrados={datosEdicion.posgrados}
                            onChange={manejarActualizarPosgrados}
                        />

                        {/* Barra Inferior de Guardado y Envío */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-4 z-20">
                            <div className="text-xs text-slate-500 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span>
                                    {tieneCambiosSinGuardar 
                                        ? 'Tiene modificaciones locales sin remitir al titular.' 
                                        : 'Información curricular al día y sincronizada.'}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                                {tieneCambiosSinGuardar && (
                                    <button
                                        type="button"
                                        onClick={manejarDescartarCambios}
                                        disabled={estaGuardando}
                                        className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        <span>Descartar</span>
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={() => setModalVistaPreviaAbierto(true)}
                                    className="px-4 py-2 text-xs font-bold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-50 transition flex items-center gap-1.5 cursor-pointer"
                                >
                                    <Eye className="w-4 h-4 text-slate-500" />
                                    <span>Vista Previa</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={manejarGuardarBorrador}
                                    disabled={estaGuardando || !tieneCambiosSinGuardar}
                                    className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Save className="w-4 h-4" />
                                    <span>Guardar Borrador</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={manejarSolicitarAprobacion}
                                    disabled={estaGuardando}
                                    className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-sm shadow-blue-500/20 flex items-center gap-1.5 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    <Send className="w-4 h-4" />
                                    <span>{estaGuardando ? 'Enviando...' : 'Enviar para Aprobación'}</span>
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* COLUMNA LATERAL (4 columnas): Toggles de Visibilidad y Balance Curricular */}
                    <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-4">
                        
                        {/* 1. Control de Visibilidad y Privacidad Pública */}
                        <PanelTogglesVisibilidad 
                            visibilidad={datosEdicion.visibilidad}
                            onChange={manejarActualizarVisibilidad}
                        />

                        {/* 2. Resumen de Métricas Curriculares Reales */}
                        <ResumenMetricasEspecialista 
                            especialista={datosEdicion}
                            metricas={metricas}
                        />

                        {/* 3. Tarjeta Institucional de Previsualización */}
                        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-lg space-y-3.5 border border-slate-800">
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-blue-400" />
                                <h4 className="text-sm font-bold text-white">
                                    Previsualización de Ficha Pública
                                </h4>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">
                                Compruebe en tiempo real cómo visualizarán los clientes institucionales su presentación profesional, respetando las preferencias de visibilidad configuradas.
                            </p>
                            <button
                                type="button"
                                onClick={() => setModalVistaPreviaAbierto(true)}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-xl transition text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Eye className="w-4 h-4" />
                                <span>Ver Ficha Pública</span>
                            </button>
                        </div>

                    </div>

                </div>

            </div>

            {/* Modal Reutilizable de Detalle Institucional */}
            <ModalDetalleEspecialista 
                especialista={especialistaParaVistaPrevia}
                isOpen={modalVistaPreviaAbierto}
                onClose={() => setModalVistaPreviaAbierto(false)}
                esVistaPrevia={false}
            />
        </>
    );
}

// Layout Corporativo
Index.layout = page => (
    <DashboardLayout
        titulo="Autogestión de Especialistas"
        migas="Dashboard → Especialistas"
    >
        {page}
    </DashboardLayout>
);
