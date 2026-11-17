import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import HeaderAreas from './Components/HeaderAreas';
import GridAreas from './Components/GridAreas';
import ModalArea from './Components/ModalArea';
import ModalIntegracionCatalogos from './Components/ModalIntegracionCatalogos';

export default function Index({ auth, areas = [] }) {
    // Modals State
    const [isModalAreaOpen, setIsModalAreaOpen] = useState(false);
    const [isModalCatalogosOpen, setIsModalCatalogosOpen] = useState(false);
    
    // Selected Area State
    const [selectedArea, setSelectedArea] = useState(null);

    // Handlers
    const handleOpenCreateModal = () => {
        setSelectedArea(null);
        setIsModalAreaOpen(true);
    };

    const handleEditArea = (area) => {
        setSelectedArea(area);
        setIsModalAreaOpen(true);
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
    const totalStaff = areas.reduce((acc, area) => acc + (area.profesionales ?? area.especialistas ?? 0), 0);
    const totalServices = areas.reduce((acc, area) => acc + (area.servicios || 0), 0);

    return (
        <AuthenticatedLayout
            user={auth?.user || { name: 'Administrador' }}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-sm text-slate-500 leading-tight">
                        Áreas / <span className="text-slate-800 font-bold">Dashboard Principal</span>
                    </h2>
                </div>
            }
        >
            <Head title="Gestión de Áreas" />

            <div className="py-8 bg-slate-50 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    {/* Header y Métricas */}
                    <HeaderAreas 
                        onOpenModal={handleOpenCreateModal} 
                        totalAreas={totalAreas}
                        totalStaff={totalStaff}
                        totalServices={totalServices}
                    />

                    {/* Grid de Áreas */}
                    <GridAreas 
                        areas={areas} 
                        onOpenCatalogos={handleOpenCatalogos} 
                        onEditArea={handleEditArea}
                        onToggleStatus={handleToggleStatus}
                    />
                </div>
            </div>

            {/* Modales */}
            <ModalArea 
                isOpen={isModalAreaOpen} 
                onClose={() => setIsModalAreaOpen(false)} 
                areaToEdit={selectedArea}
            />

            <ModalIntegracionCatalogos 
                isOpen={isModalCatalogosOpen} 
                onClose={() => setIsModalCatalogosOpen(false)} 
                area={selectedArea}
            />
        </AuthenticatedLayout>
    );
}
