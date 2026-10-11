import React from 'react';
import TarjetaArea from './TarjetaArea';

export default function GridAreas({ areas, onOpenCatalogos, onEditArea, onToggleStatus }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
            {areas.map((area) => (
                <TarjetaArea 
                    key={area.id} 
                    area={area} 
                    onOpenCatalogos={onOpenCatalogos}
                    onEditArea={onEditArea}
                    onToggleStatus={onToggleStatus}
                />
            ))}
        </div>
    );
}
