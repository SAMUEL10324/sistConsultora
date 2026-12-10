import React, { useState } from 'react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import { Head, router, usePage } from '@inertiajs/react';
import HeaderAreas from './Components/HeaderAreas';
import GridAreas from './Components/GridAreas';
import ModalArea from './Components/ModalArea';
import ModalIntegracionCatalogos from './Components/ModalIntegracionCatalogos';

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
        if (area.estado === 'ACTIVO' || area.estado === true) {
            router.delete(route('dashboard.areas.deshabilitar', area.id));
        } else {
            router.patch(route('dashboard.areas.activar', area.id));
        }
    };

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
        </DashboardLayout>
    );
}
