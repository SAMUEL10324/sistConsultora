import React from 'react';
import TarjetaSede from './TarjetaSede';

export default function GridSedes({ sedes, onEdit, onManage }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {sedes.map(sede => (
                <TarjetaSede 
                    key={sede.id} 
                    sede={sede} 
                    onEdit={() => onEdit(sede)} 
                    onManage={() => onManage(sede)} 
                />
            ))}
        </div>
    );
}
