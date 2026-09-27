import React, { useState, useMemo } from 'react';
import { Head, Link } from '@inertiajs/react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { especialistasDirectorio } from '@/data/consultoraData';
import { toastExito, toastInfo } from '@/composables/useToast';

import BannerEstadoValidacion from './Components/BannerEstadoValidacion';
import FormularioDatosBasicos from './Components/FormularioDatosBasicos';
import EtiquetasEspecialidad from './Components/EtiquetasEspecialidad';
import GestionCasosExito from './Components/GestionCasosExito';
import GestionPosgrados from './Components/GestionPosgrados';
import PanelTogglesVisibilidad from './Components/PanelTogglesVisibilidad';
import ResumenMetricasEspecialista from './Components/ResumenMetricasEspecialista';
import ModalDetalleEspecialista from '@/Components/ModalDetalleEspecialista';

import { 
    UserCheck, 
    Sparkles, 
    Eye, 
    ShieldCheck, 
    ExternalLink, 
    RotateCcw,
    Layers,
    Save
} from 'lucide-react';

export default function Index({ auth }) {
    // Lista de especialistas para simulación (por defecto inicia con el primero)
    const [listaEspecialistas, setListaEspecialistas] = useState(especialistasDirectorio);
    const [idEspecialistaSeleccionado, setIdEspecialistaSeleccionado] = useState(1);

    // Especialista activo en edición
    const especialistaOriginal = useMemo(() => {
        return listaEspecialistas.find(e => e.id === Number(idEspecialistaSeleccionado)) || listaEspecialistas[0];
    }, [listaEspecialistas, idEspecialistaSeleccionado]);

    // Estado del borrador en edición local (RF-14.1)
    const [datosEdicion, setDatosEdicion] = useState({ ...especialistaOriginal });

    // Estado de validación por parte del titular (RF-14.4)
    // 'aprobado' | 'pendiente' | 'borrador'
    const [estadoAprobacion, setEstadoAprobacion] = useState(especialistaOriginal.estadoAprobacion || 'aprobado');
    const [tieneCambiosSinGuardar, setTieneCambiosSinGuardar] = useState(false);
    const [ultimaActualizacion, setUltimaActualizacion] = useState('24 de Mayo, 2024');

    // Control del modal de vista previa
    const [modalVistaPreviaAbierto, setModalVistaPreviaAbierto] = useState(false);

    // Cambiar de especialista para pruebas
    const handleCambiarEspecialista = (id) => {
        const nuevo = listaEspecialistas.find(e => e.id === Number(id));
        if (nuevo) {
            setIdEspecialistaSeleccionado(nuevo.id);
            setDatosEdicion({ ...nuevo });
            setEstadoAprobacion(nuevo.estadoAprobacion || 'aprobado');
            setTieneCambiosSinGuardar(false);
            toastInfo(`Cargado perfil de ${nuevo.name}`, 'Especialista Activo');
        }
    };

    // Actualización de campos básicos
    const handleActualizarDatosBasicos = (nuevosDatos) => {
        setDatosEdicion(nuevosDatos);
        setTieneCambiosSinGuardar(true);
    };

    // Actualización de etiquetas
    const handleActualizarTags = (nuevosTags) => {
        setDatosEdicion(prev => ({
            ...prev,
            tags: nuevosTags
        }));
        setTieneCambiosSinGuardar(true);
    };

    // Actualización de posgrados
    const handleActualizarPosgrados = (nuevosPosgrados) => {
        setDatosEdicion(prev => ({
            ...prev,
            posgrados: nuevosPosgrados
        }));
        setTieneCambiosSinGuardar(true);
    };

    // Actualización de casos de éxito
    const handleActualizarCasosExito = (nuevosCasos) => {
        setDatosEdicion(prev => ({
            ...prev,
            casosExito: nuevosCasos
        }));
        setTieneCambiosSinGuardar(true);
    };

    // Actualización de toggles de visibilidad
    const handleActualizarVisibilidad = (nuevaVisibilidad) => {
        setDatosEdicion(prev => ({
            ...prev,
            visibilidad: nuevaVisibilidad
        }));
        setTieneCambiosSinGuardar(true);
    };

    // Guardar y Solicitar Aprobación al Titular (RF-14.4)
    const handleGuardarYSolicitarAprobacion = () => {
        // Actualizar en la lista local de especialistas
        setListaEspecialistas(prev => prev.map(esp => {
            if (esp.id === datosEdicion.id) {
                return {
                    ...datosEdicion,
                    estadoAprobacion: 'pendiente'
                };
            }
            return esp;
        }));

        setEstadoAprobacion('pendiente');
        setTieneCambiosSinGuardar(false);
        setUltimaActualizacion('Enviado a revisión hoy');

        toastExito(
            'Sus modificaciones curriculares han sido enviadas al Titular de la consultora para su revisión y autorización.',
            '⏳ Solicitud Enviada (RF-14.4)'
        );
    };

    // Simular Aprobación Directiva (RF-14.4 / RF-14.9 Sincronización)
    const handleSimularAprobacionTitular = () => {
        setListaEspecialistas(prev => prev.map(esp => {
            if (esp.id === datosEdicion.id) {
                return {
                    ...datosEdicion,
                    estadoAprobacion: 'aprobado'
                };
            }
            return esp;
        }));

        setEstadoAprobacion('aprobado');
        setTieneCambiosSinGuardar(false);
        const hoy = new Date().toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });
        setUltimaActualizacion(hoy);

        toastExito(
            'El Titular ha validado y aprobado los cambios curriculares. Su información ya está sincronizada y visible en la landing page pública.',
            '✅ Perfil Validado'
        );
    };

    // Restablecer cambios al estado original
    const handleRestablecer = () => {
        if (confirm('¿Desea revertir los cambios no guardados en este perfil?')) {
            setDatosEdicion({ ...especialistaOriginal });
            setTieneCambiosSinGuardar(false);
            toastInfo('Se han revertido las modificaciones no guardadas.', 'Borrador restablecido');
        }
    };

    return (
        <>
            <Head title="Especialistas - SEJ Consultora" />

            <div className="max-w-7xl mx-auto py-2 sm:py-4">
                
                {/* Header Principal de la Vista */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                                Módulo RF-14
                            </span>
                            <span className="text-xs text-slate-400">•</span>
                            <span className="text-xs font-semibold text-slate-500">
                                Directorio y Autogestión Curricular
                            </span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            Especialistas
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-slate-500 font-medium max-w-2xl">
                            Administre la información curricular, credenciales colegiadas, especialidades técnicas, posgrados y casos de éxito. Controle la visibilidad pública en tiempo real mediante interruptores interactivos.
                        </p>
                    </div>

                    {/* Selector de Especialista para Testing / Demo */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                        <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                                Perfil en Simulación:
                            </label>
                            <select
                                value={idEspecialistaSeleccionado}
                                onChange={(e) => handleCambiarEspecialista(e.target.value)}
                                className="text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:outline-none w-full"
                            >
                                {listaEspecialistas.map((esp) => (
                                    <option key={esp.id} value={esp.id}>
                                        {esp.name} ({esp.area})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Link
                            href="/servicios#directorio-especialistas"
                            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition shadow-2xs"
                            target="_blank"
                            title="Abrir directorio de especialistas en la landing page pública"
                        >
                            <span>Ver en Directorio Web</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                    </div>
                </div>

                {/* Banner de Estado de Validación por el Titular (RF-14.4) */}
                <BannerEstadoValidacion 
                    estadoAprobacion={estadoAprobacion}
                    tieneCambiosSinGuardar={tieneCambiosSinGuardar}
                    ultimaActualizacion={ultimaActualizacion}
                    onGuardarYSolicitarAprobacion={handleGuardarYSolicitarAprobacion}
                    onSimularAprobacionTitular={handleSimularAprobacionTitular}
                    onAbrirVistaPrevia={() => setModalVistaPreviaAbierto(true)}
                    onRestablecer={handleRestablecer}
                />

                {/* Grid Principal de 2 Columnas */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* COLUMNA PRINCIPAL (8 cols): Formularios de Edición Curricular */}
                    <div className="lg:col-span-8 space-y-6">
                        
                        {/* 1. Datos Básicos, Foto y Años de Práctica */}
                        <FormularioDatosBasicos 
                            datos={datosEdicion}
                            onChange={handleActualizarDatosBasicos}
                        />

                        {/* 2. Etiquetas de Especialización Técnica (RF-14.3) */}
                        <EtiquetasEspecialidad 
                            tags={datosEdicion.tags}
                            onChange={handleActualizarTags}
                        />

                        {/* 3. Gestión de Casos de Éxito e Intervenciones (RF-14.2) */}
                        <GestionCasosExito 
                            casosExito={datosEdicion.casosExito}
                            onChange={handleActualizarCasosExito}
                        />

                        {/* 4. Formación Académica, Posgrados y Certificaciones (RF-14.1) */}
                        <GestionPosgrados 
                            posgrados={datosEdicion.posgrados}
                            onChange={handleActualizarPosgrados}
                        />

                        {/* Barra Inferior de Guardado Rápido */}
                        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="text-xs text-slate-500 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                                <span>
                                    Los datos guardados quedarán resguardados localmente a la espera de autorización directiva.
                                </span>
                            </div>

                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                {tieneCambiosSinGuardar && (
                                    <button
                                        type="button"
                                        onClick={handleRestablecer}
                                        className="px-3.5 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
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
                                    onClick={handleGuardarYSolicitarAprobacion}
                                    className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition shadow-sm shadow-blue-500/20 flex items-center gap-1.5 cursor-pointer"
                                >
                                    <Save className="w-4 h-4" />
                                    <span>Guardar y Enviar</span>
                                </button>
                            </div>
                        </div>

                    </div>

                    {/* COLUMNA LATERAL (4 cols): Toggles de Privacidad y Métricas */}
                    <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-4">
                        
                        {/* Control de Privacidad con Toggles (Interruptores UX/UI) */}
                        <PanelTogglesVisibilidad 
                            visibilidad={datosEdicion.visibilidad}
                            onChange={handleActualizarVisibilidad}
                        />

                        {/* Resumen de Métricas del Especialista (RF-14.8) */}
                        <ResumenMetricasEspecialista 
                            especialista={datosEdicion}
                        />

                        {/* Tarjeta de Acceso Rápido a Vista Previa */}
                        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 p-6 rounded-2xl text-white shadow-lg space-y-3.5">
                            <div className="flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-amber-400" />
                                <h4 className="text-sm font-bold text-white">
                                    Simulador de Ficha Pública
                                </h4>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">
                                Compruebe en tiempo real cómo impactan sus modificaciones y la configuración de interruptores en el modal que verán los clientes en la landing page.
                            </p>
                            <button
                                type="button"
                                onClick={() => setModalVistaPreviaAbierto(true)}
                                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded-xl transition text-xs shadow-md flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Eye className="w-4 h-4" />
                                <span>Abrir Vista Previa en Vivo</span>
                            </button>
                        </div>

                    </div>

                </div>

            </div>

            {/* Modal de Detalle / Vista Previa Pública Reutilizable */}
            <ModalDetalleEspecialista 
                especialista={datosEdicion}
                isOpen={modalVistaPreviaAbierto}
                onClose={() => setModalVistaPreviaAbierto(false)}
                esVistaPrevia={true}
            />
        </>
    );
}

// Configuración del layout corporativo consistente con el resto del sistema
Index.layout = page => (
    <DashboardLayout
        titulo="Especialistas"
        migas="Dashboard → Especialistas (RF-14)"
    >
        {page}
    </DashboardLayout>
);
