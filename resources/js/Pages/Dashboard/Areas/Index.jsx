import React, { useState } from 'react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, router, usePage } from '@inertiajs/react';
import HeaderAreas from './Components/HeaderAreas';
import GridAreas from './Components/GridAreas';
import ModalArea from './Components/ModalArea';
import ModalIntegracionCatalogos from './Components/ModalIntegracionCatalogos';
import ModalDeConfirmacion from '@/Components/ModalDeConfirmacion';

export default function Index({ auth, areas = [], profesionales = [] }) {
    const pageProps = usePage().props;
    const listaProfesionales = (profesionales && profesionales.length > 0)
        ? profesionales
        : (pageProps.profesionales || pageProps.especialistas || []);
    // Modals State
    const [isModalAreaOpen, setIsModalAreaOpen] = useState(false);
    const [isModalCatalogosOpen, setIsModalCatalogosOpen] = useState(false);
    
    // Selected Area States (separados para evitar datos residuales entre modales)
    const [editingArea, setEditingArea] = useState(null);
    const [selectedArea, setSelectedArea] = useState(null);
    const [areaAConfirmar, setAreaAConfirmar] = useState(null);
    const [procesandoEstado, setProcesandoEstado] = useState(false);

    // Handlers
    const handleOpenCreateModal = () => {
        setEditingArea(null);
        setIsModalAreaOpen(true);
    };

    const handleEditArea = (area) => {
        setEditingArea(area);
        setIsModalAreaOpen(true);
    };

    const handleCloseAreaModal = () => {
        setIsModalAreaOpen(false);
        setEditingArea(null);
    };

    const handleToggleStatus = (area) => {
        setAreaAConfirmar(area);
    };

    const handleConfirmarCambioEstado = () => {
        if (!areaAConfirmar) return;

        const estaActiva = areaAConfirmar.estado === 'ACTIVO' || areaAConfirmar.estado === true;
        setProcesandoEstado(true);
        const opciones = {
            preserveScroll: true,
            onFinish: () => {
                setProcesandoEstado(false);
                setAreaAConfirmar(null);
            },
        };

        if (estaActiva) {
            router.delete(route('dashboard.areas.deshabilitar', areaAConfirmar.id), opciones);
        } else {
            router.patch(route('dashboard.areas.activar', areaAConfirmar.id), {}, opciones);
        }
    };

    const areaConfirmActiva = Boolean(
        areaAConfirmar && (areaAConfirmar.estado === 'ACTIVO' || areaAConfirmar.estado === true)
    );

    const handleOpenCatalogos = (area) => {
        setSelectedArea(area);
        setIsModalCatalogosOpen(true);
    };

    const totalAreas = areas.length;
    const totalStaff = listaProfesionales.length > 0
        ? listaProfesionales.length
        : areas.reduce((acc, area) => acc + (area.profesionales ?? area.especialistas ?? 0), 0);

    return (
        <DashboardLayout 
            titulo="Áreas Técnicas" 
            migas="Áreas / Dashboard Principal"
        >
            <Head title="Gestión de Áreas" />

            <div className="max-w-7xl mx-auto space-y-6">
                {/* Header y Métricas */}
                <HeaderAreas 
                    onOpenModal={handleOpenCreateModal} 
                    totalAreas={totalAreas}
                    totalStaff={totalStaff}
                />

                {/* Grid de Áreas */}
                <GridAreas 
                    areas={areas} 
                    onOpenCatalogos={handleOpenCatalogos} 
                    onEditArea={handleEditArea}
                    onToggleStatus={handleToggleStatus}
                />
            </div>

            {/* Modales */}
            <ModalArea 
                isOpen={isModalAreaOpen} 
                onClose={handleCloseAreaModal} 
                areaToEdit={editingArea}
            />

            <ModalIntegracionCatalogos 
                isOpen={isModalCatalogosOpen} 
                onClose={() => setIsModalCatalogosOpen(false)} 
                area={selectedArea}
                profesionales={listaProfesionales}
            />

            <ModalDeConfirmacion
                isOpen={Boolean(areaAConfirmar)}
                onClose={() => setAreaAConfirmar(null)}
                onConfirm={handleConfirmarCambioEstado}
                procesando={procesandoEstado}
                variante={areaConfirmActiva ? 'peligro' : 'exito'}
                titulo={areaConfirmActiva ? 'Deshabilitar área técnica' : 'Reactivar área técnica'}
                mensaje={
                    areaAConfirmar ? (
                        <>
                            ¿Está seguro de {areaConfirmActiva ? 'deshabilitar' : 'reactivar'} el área{' '}
                            <span className="font-semibold text-slate-900">"{areaAConfirmar.nombre}"</span>?
                        </>
                    ) : ''
                }
                detalle={
                    areaConfirmActiva
                        ? 'El área dejará de estar disponible para nuevas asignaciones sin perder sus registros históricos.'
                        : 'El área volverá a estar habilitada en el sistema.'
                }
                textoConfirmar={areaConfirmActiva ? 'Deshabilitar' : 'Reactivar'}
            />
        </DashboardLayout>
    );
}
