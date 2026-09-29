import React, { useState, useMemo, useEffect } from 'react';
import { Head, router } from '@inertiajs/react';
import { 
    Search, 
    Filter, 
    Plus, 
    Layers, 
    Kanban, 
    List, 
    CheckCircle,
    Info,
    Download
} from 'lucide-react';

import DashboardLayout from '@/Layouts/DashboardLayout';
import { toastExito, toastInfo } from '@/composables/useToast';
import KanbanBoard from './Components/KanbanBoard';
import TablaSolicitudes from './Components/TablaSolicitudes';
import MetricasInferiores from './Components/MetricasInferiores';
import ModalNuevaSolicitud from './Components/ModalNuevaSolicitud';
import ModalDetalleSolicitud from './Components/ModalDetalleSolicitud';
import FiltrosPopover from './Components/FiltrosPopover';

// Datos iniciales que replican exactamente la captura del diseño
const SOLICITUDES_INICIALES = [
    {
        id: 1024,
        codigo: 'SOL-1024',
        nombre: 'Juan Pablo Martínez',
        prioridad: 'ALTA',
        servicio: 'Asesoría Impositiva',
        cuit: '20-30456789-2',
        fecha: '12/06/2024',
        estado: 'nuevas',
        email: 'juan.pablo@martinez.com.ar',
        telefono: '+54 11 4782-9011',
        mensaje: 'Solicitud de asesoramiento en encuadre tributario y liquidación anual de Ganancias.'
    },
    {
        id: 1025,
        codigo: 'SOL-1025',
        nombre: 'Empresa Constructora S.A.',
        prioridad: 'MEDIA',
        servicio: 'Auditoría Técnica',
        cuit: '30-71234567-5',
        fecha: '11/06/2024',
        estado: 'nuevas',
        email: 'administracion@constructorasa.com.ar',
        telefono: '+54 11 5200-3300',
        mensaje: 'Requerimiento de auditoría contable y peritaje de balances para licitación de obra pública.'
    },
    {
        id: 1020,
        codigo: 'SOL-1020',
        nombre: 'Ana Laura Gómez',
        prioridad: 'MEDIA',
        servicio: 'Gestión de Habilitaciones',
        cuit: '27-25987412-3',
        fecha: '08/06/2024',
        estado: 'en_revision',
        email: 'ana.laura.gomez@gmail.com',
        telefono: '+54 11 6124-7852',
        mensaje: 'Apertura de nuevo local comercial gastronómico. Requiere habilitación express ante el GCBA.'
    },
    {
        id: 1018,
        codigo: 'SOL-1018',
        nombre: 'Roberto Di Marco',
        prioridad: 'BAJA',
        servicio: 'Consultoría Legal',
        cuit: '20-18452369-0',
        fecha: '05/06/2024',
        estado: 'en_revision',
        email: 'roberto.dimarco@estudiojuridico.com',
        telefono: '+54 11 3912-4450',
        mensaje: 'Revisión y redacción de contratos marco de prestación de servicios tecnológicos.'
    },
    {
        id: 1012,
        codigo: 'SOL-1012',
        nombre: 'Silvia Rossi',
        prioridad: 'ALTA',
        servicio: 'Asesoría Impositiva',
        cuit: '23-32451278-9',
        fecha: '01/06/2024',
        estado: 'convertidas',
        email: 'srossi@rossigroup.com.ar',
        telefono: '+54 11 4890-1122',
        mensaje: 'Transformada exitosamente a cliente con legajo fiscal habilitado.'
    }
];

export default function Index({ auth, solicitudesProp, metricasProp }) {
    // Estado principal de solicitudes (sincronizado con base de datos)
    const [solicitudes, setSolicitudes] = useState(solicitudesProp || SOLICITUDES_INICIALES);
    
    useEffect(() => {
        if (solicitudesProp) {
            setSolicitudes(solicitudesProp);
        }
    }, [solicitudesProp]);

    // Vista: 'kanban' o 'lista'
    const [vistaActiva, setVistaActiva] = useState('kanban');

    // Filtros de búsqueda en tiempo real
    const [busqueda, setBusqueda] = useState('');
    const [filtroPrioridad, setFiltroPrioridad] = useState('todas');
    const [filtroServicio, setFiltroServicio] = useState('Todos');
    const [isFiltrosOpen, setIsFiltrosOpen] = useState(false);

    // Estados para modales y navegación
    const [isModalNuevaOpen, setIsModalNuevaOpen] = useState(false);
    const [columnaParaNueva, setColumnaParaNueva] = useState('nuevas');
    const [solicitudSeleccionada, setSolicitudSeleccionada] = useState(null);
    const [isModalDetalleOpen, setIsModalDetalleOpen] = useState(false);

    // Toast de notificación integrado con useToast de DashboardLayout
    const mostrarNotificacion = (mensaje, tipo = 'success') => {
        if (tipo === 'info') {
            toastInfo(mensaje, 'Bandeja de Solicitud');
        } else {
            toastExito(mensaje, 'Bandeja de Solicitud');
        }
    };

    // Acciones de actualización de estado conectadas con Laravel
    const handleMarcarRevisada = (id) => {
        // Actualización optimista local
        setSolicitudes(prev => prev.map(item => {
            if (item.id === id) {
                return { ...item, estado: 'en_revision' };
            }
            return item;
        }));

        // Persistencia en base de datos
        router.patch(route('admision.cambiar_estado', id), { estado: 'en_revision' }, {
            preserveScroll: true,
            onSuccess: () => mostrarNotificacion('Solicitud movida a "En Revisión"'),
            onError: () => mostrarNotificacion('Error al actualizar el estado en el servidor', 'info')
        });
    };

    const handleConvertir = (solicitud) => {
        // Actualización optimista local
        setSolicitudes(prev => prev.map(item => {
            if (item.id === solicitud.id) {
                return { ...item, estado: 'convertidas' };
            }
            return item;
        }));

        // Persistencia y creación del cliente en la BD
        router.post(route('admision.convertir', solicitud.id), {}, {
            preserveScroll: true,
            onSuccess: () => mostrarNotificacion(`¡${solicitud.nombre} convertida a Cliente de SEJ Consultora!`),
            onError: () => mostrarNotificacion('No se pudo convertir a cliente', 'info')
        });
    };

    const handleMoverEstado = (id, nuevoEstado) => {
        // Actualización optimista local
        setSolicitudes(prev => prev.map(item => {
            if (item.id === id) {
                return { ...item, estado: nuevoEstado };
            }
            return item;
        }));

        // Persistencia por Drag & Drop
        router.patch(route('admision.cambiar_estado', id), { estado: nuevoEstado }, {
            preserveScroll: true,
            onError: () => mostrarNotificacion('Error al mover la solicitud en el servidor', 'info')
        });
    };

    const handleEliminar = (id) => {
        // Actualización optimista local
        setSolicitudes(prev => prev.filter(item => item.id !== id));

        // Borrado en la base de datos
        router.delete(route('admision.destroy', id), {
            preserveScroll: true,
            onSuccess: () => mostrarNotificacion('Solicitud descartada del tablero', 'info'),
            onError: () => mostrarNotificacion('No se pudo eliminar la solicitud', 'info')
        });
    };

    const handleNuevaSolicitud = (columna = 'nuevas') => {
        setColumnaParaNueva(columna);
        setIsModalNuevaOpen(true);
    };

    const handleGuardarNueva = (nueva) => {
        // Persistir en PostgreSQL a través del controlador
        router.post(route('admision.store'), {
            nombre: nueva.nombre,
            cuit_cuil: nueva.cuit,
            servicio_interes: nueva.servicio,
            prioridad: nueva.prioridad,
            correo: nueva.email,
            telefono: nueva.telefono,
            motivo_consulta: nueva.mensaje,
            estado: nueva.estado || columnaParaNueva || 'nuevas'
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setIsModalNuevaOpen(false);
                mostrarNotificacion('Nueva solicitud registrada exitosamente');
            },
            onError: () => {
                mostrarNotificacion('Error al registrar la solicitud', 'info');
            }
        });
    };

    const handleVerDetalle = (solicitud) => {
        setSolicitudSeleccionada(solicitud);
        setIsModalDetalleOpen(true);
    };

    // Filtrado en tiempo real por nombre, CUIT o servicio
    const solicitudesFiltradas = useMemo(() => {
        return solicitudes.filter(item => {
            // Filtro de texto
            const q = busqueda.trim().toLowerCase();
            const coincideTexto = !q || 
                (item.nombre && item.nombre.toLowerCase().includes(q)) ||
                (item.cuit && item.cuit.toLowerCase().includes(q)) ||
                (item.servicio && item.servicio.toLowerCase().includes(q)) ||
                (item.codigo && item.codigo.toLowerCase().includes(q));

            // Filtro de prioridad
            const coincidePrioridad = filtroPrioridad === 'todas' || 
                (item.prioridad && item.prioridad.toUpperCase() === filtroPrioridad.toUpperCase());

            // Filtro de servicio
            const coincideServicio = filtroServicio === 'Todos' || 
                item.servicio === filtroServicio;

            return coincideTexto && coincidePrioridad && coincideServicio;
        });
    }, [solicitudes, busqueda, filtroPrioridad, filtroServicio]);

    return (
        <>
            <Head title="Bandeja de Solicitud | SEJ Consultora" />

            <div className="max-w-[1440px] mx-auto space-y-6">

                {/* Cabecera del Módulo */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-1.5 text-blue-600 font-bold text-xs uppercase tracking-wider mb-1">
                            <Layers className="w-4 h-4" />
                            <span>PANEL DE GESTIÓN</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
                            Bandeja de Solicitud
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-500 max-w-3xl mt-1 leading-relaxed">
                            Gestione las solicitudes entrantes de contacto y trámites de SEJ Consultora. Arrastre las tarjetas o use las acciones rápidas para actualizar el estado del prospecto.
                        </p>
                    </div>


                </div>

                {/* Barra de Filtros y Selector de Vistas */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                    {/* Input de Búsqueda en tiempo real */}
                    <div className="relative flex-1 max-w-xl">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                            placeholder="Buscar por nombre, CUIT o servicio..."
                            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-gray-200 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-all"
                        />
                        {busqueda && (
                            <button
                                type="button"
                                onClick={() => setBusqueda('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
                            >
                                Limpiar
                            </button>
                        )}
                    </div>

                    {/* Controles de Vista y Filtro */}
                    <div className="flex items-center gap-2.5 self-end sm:self-auto">
                        {/* Botón Filtros */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setIsFiltrosOpen(!isFiltrosOpen)}
                                className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-xs transition-colors ${
                                    filtroPrioridad !== 'todas' || filtroServicio !== 'Todos'
                                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                                        : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
                                }`}
                            >
                                <Filter className="w-4 h-4 text-gray-500" />
                                <span>Filtros</span>
                            </button>

                            {/* Popover de Filtros */}
                            <FiltrosPopover
                                isOpen={isFiltrosOpen}
                                onClose={() => setIsFiltrosOpen(false)}
                                filtroPrioridad={filtroPrioridad}
                                setFiltroPrioridad={setFiltroPrioridad}
                                filtroServicio={filtroServicio}
                                setFiltroServicio={setFiltroServicio}
                                onLimpiar={() => {
                                    setFiltroPrioridad('todas');
                                    setFiltroServicio('Todos');
                                    setIsFiltrosOpen(false);
                                }}
                            />
                        </div>

                        {/* Selector de Vista Dinámico: Kanban vs Lista */}
                        <div className="bg-gray-100/90 p-1 rounded-xl flex items-center gap-1 border border-gray-200/50">
                            <button
                                type="button"
                                onClick={() => setVistaActiva('kanban')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                    vistaActiva === 'kanban'
                                        ? 'bg-white text-blue-600 shadow-xs'
                                        : 'text-gray-500 hover:text-gray-900'
                                }`}
                            >
                                <Kanban className="w-3.5 h-3.5" />
                                <span>Kanban</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setVistaActiva('lista')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                                    vistaActiva === 'lista'
                                        ? 'bg-white text-blue-600 shadow-xs'
                                        : 'text-gray-500 hover:text-gray-900'
                                }`}
                            >
                                <List className="w-3.5 h-3.5" />
                                <span>Lista</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Vista Dinámica de Solicitudes */}
                {vistaActiva === 'kanban' ? (
                    <KanbanBoard
                        solicitudes={solicitudesFiltradas}
                        onMarcarRevisada={handleMarcarRevisada}
                        onConvertir={handleConvertir}
                        onVerDetalle={handleVerDetalle}
                        onNuevaSolicitud={handleNuevaSolicitud}
                        onMoverEstado={handleMoverEstado}
                        onEliminar={handleEliminar}
                    />
                ) : (
                    <TablaSolicitudes
                        solicitudes={solicitudesFiltradas}
                        onMarcarRevisada={handleMarcarRevisada}
                        onConvertir={handleConvertir}
                        onVerDetalle={handleVerDetalle}
                        onEliminar={handleEliminar}
                    />
                )}

                {/* Componente de Métricas Inferiores */}
                <MetricasInferiores
                    tiempoRespuesta={metricasProp?.tiempoRespuesta || '2.4 horas'}
                    tasaConversion={metricasProp?.tasaConversion || '68%'}
                    consultasTotales={metricasProp?.consultasTotales || solicitudes.length + 151}
                    proximoHito={metricasProp?.proximoHito || 'Revisión Mensual'}
                />

            </div>

            {/* Modal: Registrar Nueva Solicitud */}
            <ModalNuevaSolicitud
                isOpen={isModalNuevaOpen}
                onClose={() => setIsModalNuevaOpen(false)}
                onGuardar={handleGuardarNueva}
                estadoInicial={columnaParaNueva}
            />

            {/* Modal: Ver Detalle del Expediente */}
            <ModalDetalleSolicitud
                solicitud={solicitudSeleccionada}
                isOpen={isModalDetalleOpen}
                onClose={() => {
                    setIsModalDetalleOpen(false);
                    setSolicitudSeleccionada(null);
                }}
                onMarcarRevisada={handleMarcarRevisada}
                onConvertir={handleConvertir}
            />
        </>
    );
}

Index.layout = page => (
    <DashboardLayout
        titulo="Bandeja de Solicitud"
        migas="Gestión Operativa → Bandeja de Solicitud"
    >
        {page}
    </DashboardLayout>
);
