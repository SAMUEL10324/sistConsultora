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
    LayoutGrid
} from 'lucide-react';

import DashboardLayout from '@/Layouts/DashboardLayout';
import { toastExito, toastInfo, toastError } from '@/composables/useToast';
import TablaSolicitudes from './Components/TablaSolicitudes';
import TarjetasSolicitudes from './Components/TarjetasSolicitudes';
import MetricasInferiores from './Components/MetricasInferiores';
import ModalDetalleSolicitud from './Components/ModalDetalleSolicitud';
import ModalDerivarProfesional from './Components/ModalDerivarProfesional';

export default function Index({ 
    auth, 
    solicitudes = [], 
    solicitudesProp,
    metricas, 
    metricasProp,
    filtros = {},
    profesionales = [],
    areasDisponibles = []
}) {
    // Lista de solicitudes sincronizadas con Laravel
    const listaSolicitudes = solicitudes && solicitudes.length > 0 ? solicitudes : (solicitudesProp || []);
    const datosMetricas = metricas || metricasProp || {};

    // Modo de vista: 'tabla' o 'tarjetas'
    const [modoVista, setModoVista] = useState('tabla');

    // Estados de filtros superiores
    const [busqueda, setBusqueda] = useState(filtros.search || '');
    const [filtroEstado, setFiltroEstado] = useState(filtros.estado || 'todos');
    const [filtroArea, setFiltroArea] = useState(filtros.area || 'todas');
    const [fechaDesde, setFechaDesde] = useState(filtros.fecha_desde || '');
    const [fechaHasta, setFechaHasta] = useState(filtros.fecha_hasta || '');

    // Modales
    const [isModalDetalleOpen, setIsModalDetalleOpen] = useState(false);
    const [isModalDerivarOpen, setIsModalDerivarOpen] = useState(false);
    const [solicitudSeleccionada, setSolicitudSeleccionada] = useState(null);

    // Función para aplicar filtros hacia el backend vía Inertia router.get
    const aplicarFiltros = useCallback((nuevosFiltros = {}) => {
        const params = {
            search: nuevosFiltros.search !== undefined ? nuevosFiltros.search : busqueda,
            estado: nuevosFiltros.estado !== undefined ? nuevosFiltros.estado : filtroEstado,
            area: nuevosFiltros.area !== undefined ? nuevosFiltros.area : filtroArea,
            fecha_desde: nuevosFiltros.fecha_desde !== undefined ? nuevosFiltros.fecha_desde : fechaDesde,
            fecha_hasta: nuevosFiltros.fecha_hasta !== undefined ? nuevosFiltros.fecha_hasta : fechaHasta,
        };

        // Limpiar parámetros vacíos o 'todos'
        const paramsLimpios = {};
        if (params.search) paramsLimpios.search = params.search;
        if (params.estado && params.estado !== 'todos') paramsLimpios.estado = params.estado;
        if (params.area && params.area !== 'todas') paramsLimpios.area = params.area;
        if (params.fecha_desde) paramsLimpios.fecha_desde = params.fecha_desde;
        if (params.fecha_hasta) paramsLimpios.fecha_hasta = params.fecha_hasta;

        router.get(route('admision.solicitudes'), paramsLimpios, {
            preserveState: true,
            replace: true,
            preserveScroll: true,
        });
    }, [busqueda, filtroEstado, filtroArea, fechaDesde, fechaHasta]);

    // Debounce para búsqueda de texto libre
    useEffect(() => {
        const temporizador = setTimeout(() => {
            if (busqueda !== (filtros.search || '')) {
                aplicarFiltros({ search: busqueda });
            }
        }, 400);

        return () => clearTimeout(temporizador);
    }, [busqueda]);

    // Limpieza de todos los filtros
    const handleLimpiarFiltros = () => {
        setBusqueda('');
        setFiltroEstado('todos');
        setFiltroArea('todas');
        setFechaDesde('');
        setFechaHasta('');

        router.get(route('admision.solicitudes'), {}, {
            preserveState: true,
            replace: true,
            preserveScroll: true,
        });
    };

    const hayFiltrosActivos = Boolean(
        busqueda || 
        (filtroEstado && filtroEstado !== 'todos') || 
        (filtroArea && filtroArea !== 'todas') || 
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
                toastExito('Solicitud actualizada a "En Revisión"', 'Bandeja de Solicitudes');
            },
            onError: () => {
                toastError('No se pudo actualizar el estado de la solicitud', 'Error');
            }
        });
    };

    // 2. Derivar a profesional del staff
    const handleAbrirDerivar = (solicitud) => {
        setSolicitudSeleccionada(solicitud);
        setIsModalDerivarOpen(true);
    };

    const handleConfirmarDerivar = (id, profesionalId, observacion, callbackFinalizar) => {
        router.post(route('admision.derivar', id), {
            profesional_id: profesionalId,
            observacion: observacion
        }, {
            preserveScroll: true,
            onSuccess: () => {
                toastExito('Solicitud derivada al profesional exitosamente', 'Bandeja de Solicitudes');
                if (callbackFinalizar) callbackFinalizar();
            },
            onError: () => {
                toastError('Ocurrió un error al derivar la solicitud', 'Error');
                if (callbackFinalizar) callbackFinalizar();
            }
        });
    };

    // 3. Convertir a Cliente formal
    const handleConvertir = (solicitud) => {
        if (!confirm(`¿Confirma convertir a "${solicitud.nombre}" en Cliente formal de SEJ Consultora?`)) {
            return;
        }

        router.post(route('admision.convertir', solicitud.id), {}, {
            preserveScroll: true,
            onSuccess: () => {
                toastExito(`¡${solicitud.nombre} convertida a Cliente formal!`, 'Conversión Exitosa');
            },
            onError: () => {
                toastError('No se pudo convertir la solicitud a cliente', 'Error');
            }
        });
    };

    // 4. Ver Detalle
    const handleVerDetalle = (solicitud) => {
        setSolicitudSeleccionada(solicitud);
        setIsModalDetalleOpen(true);
    };

    // 5. Eliminar / Descartar
    const handleEliminar = (id) => {
        if (!confirm('¿Está seguro de descartar y eliminar esta solicitud? Esta acción no se puede deshacer.')) {
            return;
        }

        router.delete(route('admision.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {
                toastInfo('Solicitud eliminada', 'Bandeja de Solicitudes');
            },
            onError: () => {
                toastError('Error al intentar eliminar la solicitud', 'Error');
            }
        });
    };

    return (
        <>
            <Head title="Bandeja de Solicitudes | SEJ Consultora" />

            <div className="max-w-[1440px] mx-auto space-y-5">

                {/* Cabecera Principal del Módulo */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 sm:p-6 rounded-2xl border border-gray-200/90 shadow-2xs">
                    <div>
                        <div className="flex items-center gap-2 text-blue-700 font-extrabold text-xs uppercase tracking-wider mb-1">
                            <Layers className="w-4 h-4" />
                            <span>GESTIÓN DE CONSULTAS</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Bandeja de Solicitudes
                        </h1>
                        <p className="text-xs sm:text-sm text-slate-500 max-w-3xl mt-1 leading-relaxed">
                            Supervise el flujo de prospectos entrantes, derive expedientes a los especialistas técnicos y convierta las solicitudes aprobadas en clientes formales sin reingresar información.
                        </p>
                    </div>
                </div>

                {/* Panel de Filtros Superiores y Selector de Vista */}
                <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/90 shadow-2xs space-y-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-700 uppercase tracking-wider">
                            <SlidersHorizontal className="w-4 h-4 text-blue-600" />
                            <span>Filtros de Búsqueda y Segmentación</span>
                        </div>

                        <div className="flex items-center gap-2.5 self-end sm:self-auto">
                            {hayFiltrosActivos && (
                                <button
                                    type="button"
                                    onClick={handleLimpiarFiltros}
                                    className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 transition-colors pr-1"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    <span>Restablecer Filtros</span>
                                </button>
                            )}

                            {/* Selector de Modo de Vista: Tabla vs Tarjetas */}
                            <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1 border border-slate-200/80">
                                <button
                                    type="button"
                                    onClick={() => setModoVista('tabla')}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                        modoVista === 'tabla'
                                            ? 'bg-white text-blue-600 shadow-xs'
                                            : 'text-slate-500 hover:text-slate-800'
                                    }`}
                                    title="Vista de Tabla"
                                >
                                    <LayoutList className="w-3.5 h-3.5" />
                                    <span>Tabla</span>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setModoVista('tarjetas')}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                        modoVista === 'tarjetas'
                                            ? 'bg-white text-blue-600 shadow-xs'
                                            : 'text-slate-500 hover:text-slate-800'
                                    }`}
                                    title="Vista de Tarjetas"
                                >
                                    <LayoutGrid className="w-3.5 h-3.5" />
                                    <span>Tarjetas</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 pt-1">
                        
                        {/* 1. Buscador por texto libre (nombre o CUIT) */}
                        <div className="lg:col-span-4 relative">
                            <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                                Buscar por Texto Libre
                            </label>
                            <div className="relative">
                                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                    placeholder="Nombre, CUIT/CUIL o servicio..."
                                    className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                />
                                {busqueda && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setBusqueda('');
                                            aplicarFiltros({ search: '' });
                                        }}
                                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                                    >
                                        ✕
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* 2. Filtro desplegable por Estado Actual */}
                        <div className="lg:col-span-2">
                            <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                                Estado Actual
                            </label>
                            <select
                                value={filtroEstado}
                                onChange={(e) => {
                                    setFiltroEstado(e.target.value);
                                    aplicarFiltros({ estado: e.target.value });
                                }}
                                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            >
                                <option value="todos">Todos los Estados</option>
                                <option value="nuevas">Nuevas</option>
                                <option value="en_revision">En Revisión</option>
                                <option value="convertidas">Convertidas</option>
                            </select>
                        </div>

                        {/* 3. Filtro desplegable por Área Técnica */}
                        <div className="lg:col-span-3">
                            <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                                Área Técnica
                            </label>
                            <select
                                value={filtroArea}
                                onChange={(e) => {
                                    setFiltroArea(e.target.value);
                                    aplicarFiltros({ area: e.target.value });
                                }}
                                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-gray-200 rounded-xl text-gray-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                            >
                                <option value="todas">Todas las Áreas</option>
                                {areasDisponibles.map((area) => (
                                    <option key={area} value={area}>{area}</option>
                                ))}
                            </select>
                        </div>

                        {/* 4. Rango de Fechas: Desde y Hasta */}
                        <div className="lg:col-span-3 grid grid-cols-2 gap-2">
                            <div>
                                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                                    Fecha Desde
                                </label>
                                <input
                                    type="date"
                                    value={fechaDesde}
                                    onChange={(e) => {
                                        setFechaDesde(e.target.value);
                                        aplicarFiltros({ fecha_desde: e.target.value });
                                    }}
                                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-gray-200 rounded-xl text-gray-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                                    Fecha Hasta
                                </label>
                                <input
                                    type="date"
                                    value={fechaHasta}
                                    onChange={(e) => {
                                        setFechaHasta(e.target.value);
                                        aplicarFiltros({ fecha_hasta: e.target.value });
                                    }}
                                    className="w-full px-2.5 py-2 text-xs bg-slate-50 border border-gray-200 rounded-xl text-gray-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
                                />
                            </div>
                        </div>

                    </div>
                </div>

                {/* Visualización Dinámica: Tabla o Tarjetas */}
                {modoVista === 'tabla' ? (
                    <TablaSolicitudes
                        solicitudes={listaSolicitudes}
                        onMarcarRevisada={handleMarcarRevisada}
                        onDerivar={handleAbrirDerivar}
                        onConvertir={handleConvertir}
                        onVerDetalle={handleVerDetalle}
                        onEliminar={handleEliminar}
                    />
                ) : (
                    <TarjetasSolicitudes
                        solicitudes={listaSolicitudes}
                        onMarcarRevisada={handleMarcarRevisada}
                        onDerivar={handleAbrirDerivar}
                        onConvertir={handleConvertir}
                        onVerDetalle={handleVerDetalle}
                        onEliminar={handleEliminar}
                    />
                )}

                {/* Métricas Operativas */}
                <MetricasInferiores
                    tiempoRespuesta={datosMetricas.tiempoRespuesta || '2.4 horas'}
                    tasaConversion={datosMetricas.tasaConversion || '0%'}
                    consultasTotales={datosMetricas.consultasTotales || listaSolicitudes.length}
                    proximoHito={datosMetricas.proximoHito || 'Revisión Mensual'}
                />

            </div>

            {/* Modal: Ver Detalle del Expediente */}
            <ModalDetalleSolicitud
                solicitud={solicitudSeleccionada}
                isOpen={isModalDetalleOpen}
                onClose={() => {
                    setIsModalDetalleOpen(false);
                    setSolicitudSeleccionada(null);
                }}
                onMarcarRevisada={handleMarcarRevisada}
                onAbrirDerivar={handleAbrirDerivar}
                onConvertir={handleConvertir}
            />

            {/* Modal: Derivar a Profesional */}
            <ModalDerivarProfesional
                solicitud={solicitudSeleccionada}
                profesionales={profesionales}
                isOpen={isModalDerivarOpen}
                onClose={() => {
                    setIsModalDerivarOpen(false);
                    setSolicitudSeleccionada(null);
                }}
                onDerivar={handleConfirmarDerivar}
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
