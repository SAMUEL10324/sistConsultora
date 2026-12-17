import React, { useState, useEffect, useCallback } from 'react';
import { Head, router } from '@inertiajs/react';
import {
    Search,
    Filter,
    Layers,
    CheckCircle2,
    Clock,
    UserCheck,
    RotateCcw,
    Calendar,
    Briefcase,
    Building2,
    SlidersHorizontal,
    LayoutList,
    LayoutGrid,
    ShieldCheck,
    Lock,
    Tag,
    Mail,
    Inbox
} from 'lucide-react';

import DashboardLayout from '@/Layouts/DashboardLayout';
import { toastExito, toastInfo, toastError } from '@/composables/useToast';
import TablaSolicitudes from './Components/TablaSolicitudes';
import TarjetasSolicitudes from './Components/TarjetasSolicitudes';
import ModalDetalleSolicitud from './Components/ModalDetalleSolicitud';
import ModalDerivarProfesional from './Components/ModalDerivarProfesional';
import ModalEnviarCorreo from './Components/ModalEnviarCorreo';
import ModalDeConfirmacion from '@/Components/ModalDeConfirmacion';
import SelectorPicker from '@/Components/SelectorPicker';
import CalendarioPicker from '@/Components/CalendarioPicker';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';

export default function Index({
    auth,
    solicitudes = [],
    solicitudesProp,
    metricas,
    metricasProp,
    filtros = {},
    bandejaActiva = 'general',
    puedeVerGeneral = false,
    puedeVerPersonal = false,
    permisos = {},
    contadoresBandejas = { general: 0, personal: 0 },
    profesionales = [],
    areasDerivacion = [],
    areasDisponibles = [],
    areasInfo = [],
    conteosPorArea = {},
    esAdmin = false,
    areaAsignada = null,
}) {
    // Lista de solicitudes sincronizadas con Laravel
    const listaSolicitudes = solicitudes ?? solicitudesProp ?? [];
    const datosMetricas = metricas || metricasProp || {};
    const esBandejaPersonal = bandejaActiva === 'personal';
    const mostrarTabsBandeja = Boolean(puedeVerGeneral && puedeVerPersonal);

    // Permisos efectivos recibidos desde el backend para la bandeja activa
    const permisosAccion = {
        editar: Boolean(permisos?.editar),
        deshabilitar: Boolean(permisos?.deshabilitar),
        derivar: Boolean(permisos?.derivar),
        convertir: Boolean(permisos?.convertir),
    };

    // Mapa rápido de información de áreas (profesionales asignados y consultas)
    const infoPorArea = areasInfo.reduce((acc, item) => {
        acc[item.nombre] = item;
        return acc;
    }, {});

    // Modo de vista: 'tarjetas' o 'tabla'
    const [modoVista, setModoVista] = useState('tarjetas');

    // Estados de filtros superiores
    const [busqueda, setBusqueda] = useState(filtros.search || '');
    const [filtroEstado, setFiltroEstado] = useState(filtros.estado || 'todos');
    const [filtroArea, setFiltroArea] = useState(filtros.area || (esAdmin ? 'todas' : ''));
    const [fechaDesde, setFechaDesde] = useState(filtros.fecha_desde || '');
    const [fechaHasta, setFechaHasta] = useState(filtros.fecha_hasta || '');

    useEffect(() => {
        setBusqueda(filtros.search || '');
        setFiltroEstado(filtros.estado || 'todos');
        setFiltroArea(filtros.area || (esAdmin ? 'todas' : ''));
        setFechaDesde(filtros.fecha_desde || '');
        setFechaHasta(filtros.fecha_hasta || '');
    }, [filtros.search, filtros.estado, filtros.area, filtros.fecha_desde, filtros.fecha_hasta, esAdmin, bandejaActiva]);

    // Modales
    const [isModalDetalleOpen, setIsModalDetalleOpen] = useState(false);
    const [isModalDerivarOpen, setIsModalDerivarOpen] = useState(false);
    const [isModalCorreoOpen, setIsModalCorreoOpen] = useState(false);
    const [solicitudSeleccionada, setSolicitudSeleccionada] = useState(null);
    const [confirmacion, setConfirmacion] = useState(null);
    const [procesandoConfirmacion, setProcesandoConfirmacion] = useState(false);

    // Cambio de pestaña entre Bandeja General y Mis Consultas
    const handleCambiarBandeja = (nuevaBandeja) => {
        if (nuevaBandeja === bandejaActiva) return;

        setBusqueda('');
        setFiltroEstado('todos');
        setFechaDesde('');
        setFechaHasta('');
        setFiltroArea(esAdmin ? 'todas' : (areaAsignada ? areaAsignada.nombre : ''));

        router.get(route('admision.ver'), { bandeja: nuevaBandeja }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    // Función para aplicar filtros hacia el backend vía Inertia router.get
    const aplicarFiltros = useCallback((nuevosFiltros = {}) => {
        const bandejaObjetivo = nuevosFiltros.bandeja !== undefined ? nuevosFiltros.bandeja : bandejaActiva;
        const areaObjetivo = nuevosFiltros.area !== undefined ? nuevosFiltros.area : filtroArea;
        // Si está en bandeja general, no es admin y tiene área asignada, el área queda fijada a su área
        const areaFinal = (bandejaObjetivo === 'general' && !esAdmin && areaAsignada)
            ? areaAsignada.nombre
            : areaObjetivo;

        const params = {
            bandeja: bandejaObjetivo,
            search: nuevosFiltros.search !== undefined ? nuevosFiltros.search : busqueda,
            estado: nuevosFiltros.estado !== undefined ? nuevosFiltros.estado : filtroEstado,
            area: bandejaObjetivo === 'personal' ? 'todas' : areaFinal,
            fecha_desde: nuevosFiltros.fecha_desde !== undefined ? nuevosFiltros.fecha_desde : fechaDesde,
            fecha_hasta: nuevosFiltros.fecha_hasta !== undefined ? nuevosFiltros.fecha_hasta : fechaHasta,
        };

        // Limpiar parámetros vacíos o 'todos'
        const paramsLimpios = { bandeja: params.bandeja };
        if (params.search) paramsLimpios.search = params.search;
        if (params.estado && params.estado !== 'todos') paramsLimpios.estado = params.estado;
        if (params.bandeja === 'general' && params.area && params.area !== 'todas') paramsLimpios.area = params.area;
        if (params.fecha_desde) paramsLimpios.fecha_desde = params.fecha_desde;
        if (params.fecha_hasta) paramsLimpios.fecha_hasta = params.fecha_hasta;

        router.get(route('admision.ver'), paramsLimpios, {
            preserveState: true,
            replace: true,
            preserveScroll: true,
        });
    }, [busqueda, filtroEstado, filtroArea, fechaDesde, fechaHasta, esAdmin, areaAsignada, bandejaActiva]);

    // Debounce para búsqueda de texto libre
    useEffect(() => {
        const temporizador = setTimeout(() => {
            if (busqueda !== (filtros.search || '')) {
                aplicarFiltros({ search: busqueda });
            }
        }, 400);

        return () => clearTimeout(temporizador);
    }, [busqueda]);

    // Limpieza de todos los filtros manteniendo la bandeja activa
    const handleLimpiarFiltros = () => {
        setBusqueda('');
        setFiltroEstado('todos');
        setFechaDesde('');
        setFechaHasta('');

        const areaReseteada = esAdmin ? 'todas' : (areaAsignada ? areaAsignada.nombre : 'todas');
        setFiltroArea(areaReseteada);

        const params = { bandeja: bandejaActiva };
        if (!esBandejaPersonal && !esAdmin && areaAsignada) {
            params.area = areaAsignada.nombre;
        }

        router.get(route('admision.ver'), params, {
            preserveState: true,
            replace: true,
            preserveScroll: true,
        });
    };

    const hayFiltrosActivos = Boolean(
        busqueda ||
        (filtroEstado && filtroEstado !== 'todos') ||
        (!esBandejaPersonal && esAdmin && filtroArea && filtroArea !== 'todas') ||
        fechaDesde ||
        fechaHasta
    );

    // ==========================================
    // ACCIONES CONECTADAS AL BACKEND CON INERTIA
    // ==========================================

    // 1. Marcar como revisada
    const handleMarcarRevisada = (id) => {
        router.patch(route('admision.cambiar_estado', id), { estado: 'en_revision' }, {
            preserveScroll: true,
            onSuccess: () => {
                toastExito('Solicitud actualizada a "En Revisión" y notificación enviada al solicitante', 'Bandeja de Solicitudes');
            },
            onError: () => {
                toastError('No se pudo actualizar el estado de la solicitud', 'Error');
            }
        });
    };

    // 1b. Redactar y enviar correo personalizado al solicitante
    const handleAbrirEnviarCorreo = (solicitud) => {
        if (!solicitud?.email) {
            toastError('Esta solicitud no tiene un correo electrónico registrado.', 'Enviar Correo');
            return;
        }
        setSolicitudSeleccionada(solicitud);
        setIsModalCorreoOpen(true);
    };

    const handleConfirmarEnviarCorreo = (id, datosCorreo, callbackFinalizar) => {
        router.post(route('admision.enviar_correo', id), datosCorreo, {
            preserveScroll: true,
            onSuccess: () => {
                toastExito('Correo enviado y consulta marcada como "Respondida"', 'Bandeja de Solicitudes');
                if (callbackFinalizar) callbackFinalizar(true);
            },
            onError: (errors) => {
                const primerError = Object.values(errors || {})[0] || 'No se pudo enviar el correo al solicitante.';
                toastError(primerError, 'Error al Enviar Correo');
                if (callbackFinalizar) callbackFinalizar(false, primerError);
            },
        });
    };

    // 2. Derivar a profesional del staff
    const handleAbrirDerivar = (solicitud) => {
        setSolicitudSeleccionada(solicitud);
        setIsModalDerivarOpen(true);
    };

    const handleConfirmarDerivar = (id, datosDerivacion, callbackFinalizar) => {
        router.post(route('admision.derivar', id), datosDerivacion, {
            preserveScroll: true,
            onSuccess: () => {
                const mensajeExito = datosDerivacion.tipo_destino === 'area'
                    ? 'Solicitud derivada a la Bandeja General del área seleccionada'
                    : 'Solicitud derivada a la bandeja personal del profesional';
                toastExito(mensajeExito, 'Bandeja de Solicitudes');
                if (callbackFinalizar) callbackFinalizar(true);
            },
            onError: (errors) => {
                const primerError = Object.values(errors || {})[0] || 'Ocurrió un error al derivar la solicitud';
                toastError(primerError, 'Error');
                if (callbackFinalizar) callbackFinalizar(false, primerError);
            }
        });
    };

    // 3. Convertir a Cliente formal
    const handleConvertir = (solicitud) => {
        setConfirmacion({
            tipo: 'convertir',
            solicitud,
        });
    };

    // 4. Ver Detalle
    const handleVerDetalle = (solicitud) => {
        setSolicitudSeleccionada(solicitud);
        setIsModalDetalleOpen(true);
    };

    // 5. Eliminar / Descartar
    const handleEliminar = (id) => {
        const solicitud = listaSolicitudes.find((item) => item.id === id) || null;
        setConfirmacion({
            tipo: 'eliminar',
            id,
            solicitud,
        });
    };

    const handleEjecutarConfirmacion = () => {
        if (!confirmacion) return;

        setProcesandoConfirmacion(true);

        if (confirmacion.tipo === 'convertir' && confirmacion.solicitud) {
            const solicitud = confirmacion.solicitud;
            router.post(route('admision.convertir', solicitud.id), {}, {
                preserveScroll: true,
                onSuccess: () => {
                    toastExito(`¡${solicitud.nombre} convertida a Cliente formal!`, 'Conversión Exitosa');
                },
                onError: () => {
                    toastError('No se pudo convertir la solicitud a cliente', 'Error');
                },
                onFinish: () => {
                    setProcesandoConfirmacion(false);
                    setConfirmacion(null);
                },
            });
            return;
        }

        if (confirmacion.tipo === 'eliminar') {
            router.delete(route('admision.deshabilitar', confirmacion.id), {
                preserveScroll: true,
                onSuccess: () => {
                    toastInfo('Solicitud eliminada', 'Bandeja de Solicitudes');
                },
                onError: () => {
                    toastError('Error al intentar eliminar la solicitud', 'Error');
                },
                onFinish: () => {
                    setProcesandoConfirmacion(false);
                    setConfirmacion(null);
                },
            });
        }
    };

    return (
        <>
            <Head title="Bandeja de Solicitudes | SEJ Consultora" />

            <div className="max-w-[1440px] mx-auto space-y-5">

                {/* Cabecera Principal del Módulo + Navegación por Pestañas (Pills) */}
                <div className="bg-white p-4 sm:p-6 rounded-xl border border-gray-200/90 shadow-sm space-y-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-[#0B192C] font-extrabold text-xs uppercase tracking-wider mb-1">
                                {esBandejaPersonal ? (
                                    <UserCheck className="w-4 h-4 text-[#b5811c]" />
                                ) : (
                                    <Layers className="w-4 h-4 text-blue-700" />
                                )}
                                <span className={esBandejaPersonal ? 'text-[#b5811c]' : 'text-blue-700'}>
                                    {esBandejaPersonal ? 'MI BANDEJA ASIGNADA' : 'GESTIÓN DE CONSULTAS'}
                                </span>
                            </div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                                {esBandejaPersonal ? 'Mis Consultas' : 'Bandeja de Solicitudes'}
                            </h1>
                            <p className="text-xs sm:text-sm text-slate-500 max-w-3xl mt-1 leading-relaxed">
                                {esBandejaPersonal
                                    ? 'Solicitudes enviadas directamente a tu perfil profesional desde la sección pública de Servicios y Profesionales o derivadas a tu atención.'
                                    : 'Supervise el flujo de prospectos entrantes, derive expedientes a los profesionales técnicos y convierta las solicitudes aprobadas en clientes formales sin reingresar información.'}
                            </p>
                        </div>

                        {/* Pestañas estilo Pills (solo si el usuario tiene acceso a ambas bandejas) */}
                        {mostrarTabsBandeja && (
                            <div className="flex sm:inline-flex items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/80 w-full sm:w-auto self-start md:self-center shrink-0">
                                {puedeVerGeneral && (
                                    <Tooltip text="Ver todas las solicitudes recibidas en las áreas habilitadas." position="bottom" className="flex-1 sm:flex-initial">
                                        <button
                                            type="button"
                                            onClick={() => handleCambiarBandeja('general')}
                                            className={`w-full sm:w-auto justify-center px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 sm:gap-2 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                                !esBandejaPersonal
                                                    ? 'bg-[#0B192C] text-white shadow-sm'
                                                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                                            }`}
                                        >
                                            <Inbox className={`w-4 h-4 shrink-0 ${!esBandejaPersonal ? 'text-amber-400' : 'text-slate-400'}`} />
                                            <span>Bandeja General</span>
                                            {(contadoresBandejas?.general ?? 0) > 0 && (
                                                <span
                                                    className={`text-[11px] px-1.5 sm:px-2 py-0.5 rounded-full font-extrabold ${
                                                        !esBandejaPersonal
                                                            ? 'bg-white/15 text-amber-300'
                                                            : 'bg-slate-200 text-slate-700'
                                                    }`}
                                                >
                                                    {contadoresBandejas.general}
                                                </span>
                                            )}
                                        </button>
                                    </Tooltip>
                                )}

                                {puedeVerPersonal && (
                                    <Tooltip text="Ver únicamente las consultas derivadas o dirigidas a su perfil." position="bottom" className="flex-1 sm:flex-initial">
                                        <button
                                            type="button"
                                            onClick={() => handleCambiarBandeja('personal')}
                                            className={`w-full sm:w-auto justify-center px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 sm:gap-2 transition-all duration-200 cursor-pointer whitespace-nowrap ${
                                                esBandejaPersonal
                                                    ? 'bg-[#0B192C] text-white shadow-sm'
                                                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
                                            }`}
                                        >
                                            <UserCheck className={`w-4 h-4 shrink-0 ${esBandejaPersonal ? 'text-amber-400' : 'text-slate-400'}`} />
                                            <span>Mis Consultas</span>
                                            {(contadoresBandejas?.personal ?? 0) > 0 && (
                                                <span
                                                    className={`text-[11px] px-1.5 sm:px-2 py-0.5 rounded-full font-extrabold ${
                                                        esBandejaPersonal
                                                            ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                                                            : 'bg-amber-100 text-amber-800 border border-amber-200'
                                                    }`}
                                                >
                                                    {contadoresBandejas.personal}
                                                </span>
                                            )}
                                        </button>
                                    </Tooltip>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Banner de Área Asignada o Sin Área para Profesionales (Solo en Bandeja General) */}
                {!esBandejaPersonal && !esAdmin && areaAsignada && (
                    <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white p-4 sm:p-5 rounded-2xl shadow-sm border border-blue-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center shrink-0 shadow-inner">
                                <ShieldCheck className="w-6 h-6 text-blue-400" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-blue-300 bg-blue-900/80 px-2 py-0.5 rounded border border-blue-700/50">
                                        ÁREA ASIGNADA
                                    </span>
                                    <span className="text-xs text-blue-200/90 flex items-center gap-1 font-medium">
                                        <Lock className="w-3 h-3 text-blue-300" /> Visibilidad exclusiva de su especialidad
                                    </span>
                                </div>
                                <h3 className="text-lg sm:text-xl font-extrabold text-white mt-0.5 tracking-tight">
                                    {areaAsignada.nombre}
                                </h3>
                            </div>
                        </div>
                        <div className="text-xs text-blue-200/80 sm:text-right max-w-sm bg-blue-900/30 border border-blue-700/40 p-2.5 rounded-xl">
                            Solo los profesionales asignados a esta área tienen acceso a los correos y consultas recibidos aquí.
                        </div>
                    </div>
                )}

                {!esBandejaPersonal && !esAdmin && !areaAsignada && (
                    <div className="bg-amber-50 border border-amber-200 text-amber-950 p-4 sm:p-5 rounded-2xl shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                            <div className="w-11 h-11 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center shrink-0">
                                <Lock className="w-5 h-5 text-amber-700" />
                            </div>
                            <div>
                                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-800 bg-amber-100 px-2 py-0.5 rounded border border-amber-200">
                                    SIN ÁREA ASIGNADA
                                </span>
                                <h3 className="text-base sm:text-lg font-extrabold text-amber-950 mt-1">
                                    No tenés un área técnica asignada actualmente
                                </h3>
                                <p className="text-xs text-amber-800 mt-0.5">
                                    Mientras no estés vinculado a un área técnica, no se mostrarán consultas en la bandeja general.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Barra de Separación por Área Técnica (Visible para Administradores en Bandeja General) */}
                {!esBandejaPersonal && esAdmin && (
                    <div className="bg-white p-4 rounded-2xl border border-gray-200/90 shadow-2xs space-y-2.5">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
                            <div className="flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-wider">
                                <Briefcase className="w-4 h-4 text-blue-600" />
                                <span>Separación de Correos por Área Técnica</span>
                            </div>
                            <span className="text-[11px] text-gray-400 font-medium">
                                Seleccione un área para ver sus expedientes (incluye áreas sin profesionales asignados)
                            </span>
                        </div>
                        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 sleek-scrollbar">
                            <button
                                type="button"
                                onClick={() => {
                                    setFiltroArea('todas');
                                    aplicarFiltros({ area: 'todas' });
                                }}
                                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                                    filtroArea === 'todas'
                                        ? 'bg-blue-600 text-white shadow-xs'
                                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                                }`}
                            >
                                <span>Todas las Áreas</span>
                                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                                    filtroArea === 'todas' ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                                }`}>
                                    {datosMetricas.consultasTotales ?? listaSolicitudes.length}
                                </span>
                            </button>

                            {areasDisponibles.map((areaNombre) => {
                                const totalArea = conteosPorArea[areaNombre] || 0;
                                const infoArea = infoPorArea[areaNombre];
                                const sinProfesionales = infoArea && infoArea.profesionales_count === 0;
                                const esActiva = filtroArea === areaNombre;
                                return (
                                    <Tooltip
                                        key={areaNombre}
                                        text={
                                            sinProfesionales
                                                ? 'Filtrar por esta área (actualmente sin profesionales asignados).'
                                                : `Filtrar expedientes de esta área (${infoArea?.profesionales_count ?? 0} profesional/es asignado/s).`
                                        }
                                        position="top"
                                    >
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setFiltroArea(areaNombre);
                                                aplicarFiltros({ area: areaNombre });
                                            }}
                                            className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer ${
                                                esActiva
                                                    ? 'bg-blue-600 text-white shadow-xs'
                                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/80'
                                            }`}
                                        >
                                            <span>{areaNombre}</span>
                                            {sinProfesionales && (
                                                <span className={`text-[9px] uppercase tracking-wide px-1.5 py-0.2 rounded font-bold ${
                                                    esActiva
                                                        ? 'bg-amber-400/25 text-amber-100 border border-amber-300/40'
                                                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                                                }`}>
                                                    Sin prof.
                                                </span>
                                            )}
                                            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-extrabold ${
                                                esActiva ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                                            }`}>
                                                {totalArea}
                                            </span>
                                        </button>
                                    </Tooltip>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Panel de Filtros Superiores y Selector de Vista */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs space-y-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-wider">
                            <SlidersHorizontal className="w-4 h-4 text-blue-600 shrink-0" />
                            <span>Filtros de Búsqueda y Segmentación</span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5 w-full sm:w-auto">
                            {hayFiltrosActivos && (
                                <Tooltip text="Limpiar todos los filtros aplicados y mostrar el listado completo." position="top">
                                    <button
                                        type="button"
                                        onClick={handleLimpiarFiltros}
                                        className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 transition-colors pr-1"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        <span>Restablecer Filtros</span>
                                    </button>
                                </Tooltip>
                            )}

                            {/* Selector de Modo de Vista: Tabla vs Tarjetas */}
                            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200/80">
                                <Tooltip text="Mostrar solicitudes en formato de tabla detallada." position="top">
                                    <button
                                        type="button"
                                        onClick={() => setModoVista('tabla')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${modoVista === 'tabla'
                                                ? 'bg-white text-blue-600 shadow-xs'
                                                : 'text-slate-500 hover:text-slate-800'
                                            }`}
                                    >
                                        <LayoutList className="w-3.5 h-3.5" />
                                        <span>Tabla</span>
                                    </button>
                                </Tooltip>

                                <Tooltip text="Mostrar solicitudes en formato de tarjetas resumidas." position="top">
                                    <button
                                        type="button"
                                        onClick={() => setModoVista('tarjetas')}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${modoVista === 'tarjetas'
                                                ? 'bg-white text-blue-600 shadow-xs'
                                                : 'text-slate-500 hover:text-slate-800'
                                            }`}
                                    >
                                        <LayoutGrid className="w-3.5 h-3.5" />
                                        <span>Tarjetas</span>
                                    </button>
                                </Tooltip>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 pt-1">

                        {/* 1. Buscador por texto libre (nombre o CUIT) */}
                        <div className={`${esBandejaPersonal ? 'lg:col-span-5' : 'lg:col-span-4'} relative`}>
                            <div className="flex items-center gap-1.5 mb-1">
                                <label htmlFor="bandeja_search" className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                    Buscar por Texto Libre
                                </label>
                                <IconoAyuda text="Filtre solicitudes escribiendo el nombre del solicitante, razón social, CUIT/CUIL o servicio consultado." />
                            </div>
                            <div className="relative">
                                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    id="bandeja_search"
                                    type="text"
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                    placeholder="Buscar..."
                                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                />
                                {busqueda && (
                                    <Tooltip text="Limpiar término de búsqueda." position="top" className="absolute right-2.5 top-1/2 -translate-y-1/2">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setBusqueda('');
                                                aplicarFiltros({ search: '' });
                                            }}
                                            className="text-xs text-gray-400 hover:text-gray-600"
                                        >
                                            ✕
                                        </button>
                                    </Tooltip>
                                )}
                            </div>
                        </div>

                        {/* 2. Filtro desplegable por Estado Actual */}
                        <div className={esBandejaPersonal ? 'lg:col-span-3' : 'lg:col-span-2'}>
                            <div className="flex items-center gap-1.5 mb-1">
                                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                    Estado Actual
                                </label>
                                <IconoAyuda text="Segmente los expedientes según su etapa de gestión (nuevas, en revisión o convertidas a cliente)." />
                            </div>
                            <SelectorPicker
                                width="100%"
                                value={filtroEstado}
                                onChange={(val) => {
                                    setFiltroEstado(val);
                                    aplicarFiltros({ estado: val });
                                }}
                                options={[
                                    { value: 'todos', label: 'Todos los Estados' },
                                    { value: 'nuevas', label: 'Nuevas' },
                                    { value: 'en_revision', label: 'En Revisión' },
                                    { value: 'respondidas', label: 'Respondidas' },
                                    { value: 'convertidas', label: 'Convertidas' },
                                ]}
                                triggerClassName="py-2 px-3 text-xs sm:text-sm bg-slate-50 border-gray-200 rounded-xl"
                            />
                        </div>

                        {/* 3. Filtro desplegable por Área Técnica (solo en Bandeja General) */}
                        {!esBandejaPersonal && (
                            <div className="lg:col-span-3">
                                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1 flex items-center justify-between">
                                    <span className="inline-flex items-center gap-1.5">
                                        <span>Área Técnica</span>
                                        <IconoAyuda text={esAdmin ? 'Filtre las consultas recibidas por departamento técnico.' : 'Su vista se encuentra acotada automáticamente al área técnica que tiene asignada.'} />
                                    </span>
                                    {!esAdmin && (
                                        <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200 font-bold flex items-center gap-1">
                                            <Lock className="w-2.5 h-2.5" /> Fijo
                                        </span>
                                    )}
                                </label>
                                {!esAdmin ? (
                                    <div className="py-2 px-3 text-xs sm:text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-800 font-bold flex items-center gap-2">
                                        <ShieldCheck className={`w-4 h-4 shrink-0 ${areaAsignada ? 'text-blue-600' : 'text-amber-600'}`} />
                                        <span className="truncate">{areaAsignada ? areaAsignada.nombre : 'Sin área asignada'}</span>
                                    </div>
                                ) : (
                                    <SelectorPicker
                                        width="100%"
                                        value={filtroArea}
                                        onChange={(val) => {
                                            setFiltroArea(val);
                                            aplicarFiltros({ area: val });
                                        }}
                                        options={[
                                            { value: 'todas', label: 'Todas las Áreas' },
                                            ...areasDisponibles.map((area) => ({ value: area, label: area })),
                                        ]}
                                        triggerClassName="py-2 px-3 text-xs sm:text-sm bg-slate-50 border-gray-200 rounded-xl"
                                    />
                                )}
                            </div>
                        )}

                        {/* 4. Rango de Fechas: Desde y Hasta */}
                        <div className={`${esBandejaPersonal ? 'sm:col-span-2 lg:col-span-4' : 'lg:col-span-3'} grid grid-cols-1 sm:grid-cols-2 gap-2`}>
                            <div>
                                <div className="flex items-center gap-1.5 mb-1">
                                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                        Fecha Desde
                                    </label>
                                    <IconoAyuda text="Seleccione la fecha inicial del período para filtrar solicitudes." />
                                </div>
                                <CalendarioPicker
                                    width="100%"
                                    value={fechaDesde}
                                    maxDate={fechaHasta || undefined}
                                    placeholder=""
                                    onChange={(val) => {
                                        setFechaDesde(val);
                                        aplicarFiltros({ fecha_desde: val });
                                    }}
                                    inputClassName="py-2 px-2.5 text-xs bg-slate-50 border-gray-200 rounded-xl"
                                />
                            </div>
                            <div>
                                <div className="flex items-center gap-1.5 mb-1">
                                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                                        Fecha Hasta
                                    </label>
                                    <IconoAyuda text="Seleccione la fecha límite del período para filtrar solicitudes." />
                                </div>
                                <CalendarioPicker
                                    width="100%"
                                    value={fechaHasta}
                                    minDate={fechaDesde || undefined}
                                    placeholder=""
                                    onChange={(val) => {
                                        setFechaHasta(val);
                                        aplicarFiltros({ fecha_hasta: val });
                                    }}
                                    inputClassName="py-2 px-2.5 text-xs bg-slate-50 border-gray-200 rounded-xl"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                {/* Visualización Dinámica: Tabla o Tarjetas */}
                {modoVista === 'tabla' ? (
                    <TablaSolicitudes
                        solicitudes={listaSolicitudes}
                        permisos={permisosAccion}
                        bandejaActiva={bandejaActiva}
                        hayFiltrosActivos={hayFiltrosActivos}
                        onMarcarRevisada={handleMarcarRevisada}
                        onEnviarCorreo={handleAbrirEnviarCorreo}
                        onDerivar={handleAbrirDerivar}
                        onConvertir={handleConvertir}
                        onVerDetalle={handleVerDetalle}
                        onEliminar={handleEliminar}
                    />
                ) : (
                    <TarjetasSolicitudes
                        solicitudes={listaSolicitudes}
                        permisos={permisosAccion}
                        bandejaActiva={bandejaActiva}
                        hayFiltrosActivos={hayFiltrosActivos}
                        onMarcarRevisada={handleMarcarRevisada}
                        onEnviarCorreo={handleAbrirEnviarCorreo}
                        onDerivar={handleAbrirDerivar}
                        onConvertir={handleConvertir}
                        onVerDetalle={handleVerDetalle}
                        onEliminar={handleEliminar}
                    />
                )}

            </div>

            {/* Modal: Ver Detalle del Expediente */}
            <ModalDetalleSolicitud
                solicitud={solicitudSeleccionada}
                isOpen={isModalDetalleOpen}
                permisos={permisosAccion}
                onClose={() => {
                    setIsModalDetalleOpen(false);
                    setSolicitudSeleccionada(null);
                }}
                onMarcarRevisada={handleMarcarRevisada}
                onAbrirEnviarCorreo={handleAbrirEnviarCorreo}
                onAbrirDerivar={handleAbrirDerivar}
                onConvertir={handleConvertir}
            />

            {/* Modal: Derivar a Profesional o Área */}
            {permisosAccion.derivar && (
                <ModalDerivarProfesional
                    solicitud={solicitudSeleccionada}
                    profesionales={profesionales}
                    areas={areasDerivacion}
                    isOpen={isModalDerivarOpen}
                    onClose={() => {
                        setIsModalDerivarOpen(false);
                        setSolicitudSeleccionada(null);
                    }}
                    onDerivar={handleConfirmarDerivar}
                />
            )}

            {/* Modal: Redactar y Enviar Correo al Solicitante */}
            {permisosAccion.editar && (
                <ModalEnviarCorreo
                    solicitud={solicitudSeleccionada}
                    isOpen={isModalCorreoOpen}
                    onClose={() => {
                        setIsModalCorreoOpen(false);
                        setSolicitudSeleccionada(null);
                    }}
                    onEnviar={handleConfirmarEnviarCorreo}
                />
            )}

            {/* Modal de Confirmación de Acciones */}
            <ModalDeConfirmacion
                isOpen={Boolean(confirmacion)}
                onClose={() => setConfirmacion(null)}
                onConfirm={handleEjecutarConfirmacion}
                procesando={procesandoConfirmacion}
                variante={confirmacion?.tipo === 'eliminar' ? 'peligro' : 'exito'}
                titulo={
                    confirmacion?.tipo === 'eliminar'
                        ? 'Descartar solicitud'
                        : 'Convertir a cliente formal'
                }
                mensaje={
                    confirmacion?.tipo === 'eliminar' ? (
                        confirmacion?.solicitud?.nombre ? (
                            <>
                                ¿Está seguro de descartar y eliminar la solicitud de{' '}
                                <span className="font-semibold text-slate-900">
                                    {confirmacion.solicitud.nombre}
                                </span>
                                ?
                            </>
                        ) : (
                            '¿Está seguro de descartar y eliminar esta solicitud?'
                        )
                    ) : confirmacion?.solicitud ? (
                        <>
                            ¿Confirma convertir a{' '}
                            <span className="font-semibold text-slate-900">
                                {confirmacion.solicitud.nombre}
                            </span>{' '}
                            en Cliente formal de SEJ Consultora?
                        </>
                    ) : ''
                }
                detalle={
                    confirmacion?.tipo === 'eliminar'
                        ? 'Esta acción no se puede deshacer.'
                        : 'Los datos de la solicitud quedarán registrados como cliente formal.'
                }
                textoConfirmar={confirmacion?.tipo === 'eliminar' ? 'Eliminar' : 'Convertir'}
            />
        </>
    );
}

Index.layout = page => (
    <DashboardLayout
        titulo="Bandeja de Solicitudes"
        migas="Gestión Operativa → Bandeja de Solicitudes"
    >
        {page}
    </DashboardLayout>
);
