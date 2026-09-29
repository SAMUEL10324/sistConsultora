import React from 'react';
import { Plus } from 'lucide-react';
import KanbanCard from './KanbanCard';

export default function KanbanBoard({ 
    solicitudes = [], 
    onMarcarRevisada = () => {}, 
    onConvertir = () => {}, 
    onVerDetalle = () => {},
    onNuevaSolicitud = () => {},
    onMoverEstado = () => {},
    onEliminar = () => {}
}) {
    // Definición de las 3 columnas exactamente como en el diseño
    const columnas = [
        {
            id: 'nuevas',
            titulo: 'NUEVAS SOLICITUDES',
            badgeBg: 'bg-[#d49b28] text-white',
        },
        {
            id: 'en_revision',
            titulo: 'EN REVISIÓN',
            badgeBg: 'bg-[#d49b28] text-white',
        },
        {
            id: 'convertidas',
            titulo: 'CONVERTIDAS',
            badgeBg: 'bg-[#d49b28] text-white',
        }
    ];

    // Drag and Drop handlers nativos simples
    const handleDragStart = (e, id) => {
        e.dataTransfer.setData('solicitudId', id.toString());
    };

    const handleDragOver = (e) => {
        e.preventDefault();
    };

    const handleDrop = (e, estadoDestino) => {
        e.preventDefault();
        const solicitudId = e.dataTransfer.getData('solicitudId');
        if (solicitudId) {
            onMoverEstado(parseInt(solicitudId, 10), estadoDestino);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {columnas.map((col) => {
                const itemsColumna = solicitudes.filter(s => s.estado === col.id);

                return (
                    <div
                        key={col.id}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, col.id)}
                        className="bg-slate-100/80 border border-slate-200/90 rounded-2xl p-3 flex flex-col min-h-[500px]"
                    >
                        {/* Cabecera de la Columna */}
                        <div className="flex items-center justify-between px-2 pt-1 pb-3 mb-1">
                            <div className="flex items-center gap-2">
                                <h3 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                                    {col.titulo}
                                </h3>
                                <span className="w-5 h-5 rounded-full bg-[#d49b28] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                                    {itemsColumna.length}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={() => onNuevaSolicitud(col.id)}
                                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/80 transition-colors"
                                title={`Añadir solicitud a ${col.titulo}`}
                            >
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Listado de Tarjetas */}
                        <div className="flex-1 space-y-3 overflow-y-auto pr-0.5">
                            {itemsColumna.length > 0 ? (
                                itemsColumna.map((solicitud) => (
                                    <div
                                        key={solicitud.id}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e, solicitud.id)}
                                        className="cursor-grab active:cursor-grabbing"
                                    >
                                        <KanbanCard
                                            solicitud={solicitud}
                                            onMarcarRevisada={onMarcarRevisada}
                                            onConvertir={onConvertir}
                                            onVerDetalle={onVerDetalle}
                                            onEliminar={onEliminar}
                                        />
                                    </div>
                                ))
                            ) : (
                                <div className="h-36 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center text-xs text-gray-400 font-medium">
                                    Sin solicitudes
                                </div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
