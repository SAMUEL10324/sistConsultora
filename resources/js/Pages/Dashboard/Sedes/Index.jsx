import React, { useState } from 'react';
import DashboardLayout from '@/Layouts/DashboardLayout';
import HeaderSedes from './Components/HeaderSedes';
import GridSedes from './Components/GridSedes';
import ModalSede from './Components/ModalSede';
import ModalVincularProfesionales from './Components/ModalVincularProfesionales';
import { Head, usePage } from '@inertiajs/react';

export default function SedesIndex() {
    const [isModalSedeOpen, setIsModalSedeOpen] = useState(false);
    const [isModalVincularOpen, setIsModalVincularOpen] = useState(false);
    const [selectedSede, setSelectedSede] = useState(null);

    const { sedes, metrics, profesionales, especialistas } = usePage().props;

    const handleOpenModalSede = (sede = null) => {
        setSelectedSede(sede);
        setIsModalSedeOpen(true);
    };

    const handleCloseModalSede = () => {
        setIsModalSedeOpen(false);
        setSelectedSede(null);
    };

    const handleOpenModalVincular = (sede) => {
        setSelectedSede(sede);
        setIsModalVincularOpen(true);
    };

    const handleCloseModalVincular = () => {
        setIsModalVincularOpen(false);
        setSelectedSede(null);
    };

    return (
        <DashboardLayout 
            titulo="Sedes Operativas" 
            migas="Sedes / Dashboard Principal"
        >
            <Head title="Sedes Provinciales" />

            <div className="max-w-7xl mx-auto space-y-6">
                <HeaderSedes 
                    metrics={metrics} 
                    onRegisterClick={() => handleOpenModalSede()} 
                />
                
                <div className="flex flex-wrap items-center justify-between gap-2 mt-6 sm:mt-8 mb-3 sm:mb-4">
                    <h2 className="text-lg sm:text-xl font-bold text-slate-800">Listado de Sedes</h2>
                    <span className="text-xs sm:text-sm font-medium text-slate-500">Mostrando {sedes.length} resultados</span>
                </div>

                <GridSedes 
                    sedes={sedes} 
                    onEdit={handleOpenModalSede}
                    onManage={handleOpenModalVincular} 
                />
            </div>

            <ModalSede 
                isOpen={isModalSedeOpen} 
                onClose={handleCloseModalSede} 
                sede={selectedSede} 
            />

            <ModalVincularProfesionales 
                isOpen={isModalVincularOpen} 
                onClose={handleCloseModalVincular} 
                sede={selectedSede} 
                profesionales={profesionales || especialistas || []}
            />

        </DashboardLayout>
    );
}
