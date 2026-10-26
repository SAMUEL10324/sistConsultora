import React, { useState } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import { X, Search, Filter, UserPlus, Info, Check, MapPin } from 'lucide-react';

export default function ModalVincularProfesionales({ isOpen, onClose, sede }) {
    const [selectedIds, setSelectedIds] = useState([1]);

    const profesionales = [
        {
            id: 1,
            name: 'dr. alejandro méndez',
            role: 'Consultor Senior • Derecho Corporativo',
            location: 'BUENOS AIRES',
            avatar: 'https://i.pravatar.cc/150?u=11',
            status: 'online'
        },
        {
            id: 2,
            name: 'lic. beatriz valenzuela',
            role: 'Profesional Técnico • Gestión de Riesgos',
            location: 'CÓRDOBA',
            avatar: 'https://i.pravatar.cc/150?u=12',
            status: 'away'
        }
    ];

    const toggleSelect = (id) => {
        setSelectedIds(prev => 
            prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
        );
    };

    const desmarcarTodos = () => setSelectedIds([]);

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-0">
                {/* Overlay */}
                <div 
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                    onClick={onClose}
                ></div>

                {/* Modal Panel */}
                <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[560px] mx-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-200 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="flex items-start justify-between p-6 pb-4 border-b border-slate-100 shrink-0">
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200/60">
                            <UserPlus className="w-5 h-5 text-slate-600" />
                        </div>
                        <div>
                            <h2 className="text-[19px] font-bold text-slate-900 leading-tight">Vincular Profesionales</h2>
                            <p className="text-[13px] text-slate-500 mt-1 font-medium">Seleccione los profesionales para asignar a esta sede provincial.</p>
                        </div>
                    </div>
                    <button 
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto sleek-scrollbar space-y-5">
                    {/* Search */}
                    <div className="flex gap-3">
                        <div className="relative flex-1">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-4 w-4 text-slate-400" />
                            </div>
                            <input 
                                type="text" 
                                className="block w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                placeholder="Buscar por nombre, especialidad o rol..."
                            />
                        </div>
                        <button className="px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors shadow-sm shrink-0 flex items-center justify-center">
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Selection Count */}
                    <div className="flex items-center justify-between py-1">
                        <div className="flex items-center gap-2">
                            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-[12px] font-bold">
                                {selectedIds.length}
                            </span>
                            <span className="text-[13px] font-bold text-slate-700">profesionales seleccionados</span>
                        </div>
                        {selectedIds.length > 0 && (
                            <button 
                                onClick={desmarcarTodos}
                                className="text-[11px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors"
                            >
                                DESMARCAR TODOS
                            </button>
                        )}
                    </div>

                    {/* List Headers */}
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 px-2 mt-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">INFORMACIÓN DEL PROFESIONAL</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">SELECCIÓN</span>
                    </div>

                    {/* List */}
                    <div className="space-y-3 mt-3">
                        {profesionales.map(prof => {
                            const isSelected = selectedIds.includes(prof.id);
                            return (
                                <div 
                                    key={prof.id}
                                    className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer ${
                                        isSelected 
                                            ? 'bg-slate-50/80 border-slate-300 shadow-sm' 
                                            : 'bg-white border-slate-100 hover:border-slate-200'
                                    }`}
                                    onClick={() => toggleSelect(prof.id)}
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="relative shrink-0">
                                            <img src={prof.avatar} alt={prof.name} className="w-[42px] h-[42px] rounded-full object-cover shadow-sm border border-slate-100" />
                                            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${prof.status === 'online' ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                                        </div>
                                        <div>
                                            <p className="text-[14px] font-bold text-slate-900 capitalize leading-none mb-1.5">{prof.name}</p>
                                            <p className="text-[12px] font-medium text-slate-500 mb-1.5">{prof.role}</p>
                                            <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                                <MapPin className="w-3 h-3" />
                                                {prof.location}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="shrink-0 px-2">
                                        <div className={`w-5 h-5 rounded flex items-center justify-center transition-colors border ${
                                            isSelected 
                                                ? 'bg-[#1e293b] border-[#1e293b] text-white' 
                                                : 'bg-white border-slate-300'
                                        }`}>
                                            {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Info Note */}
                    <div className="flex gap-3 p-4 bg-amber-50/60 border border-amber-100 rounded-lg mt-6">
                        <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <p className="text-[13px] text-amber-800/80 font-medium leading-relaxed">
                            <span className="font-bold">Nota Importante:</span> La vinculación de profesionales notificará automáticamente a las personas seleccionadas. Asegúrese de que la disponibilidad geográfica coincida con la jurisdicción de la sede.
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-200/60 flex items-center justify-between rounded-b-xl shrink-0">
                    <button 
                        onClick={onClose}
                        className="text-[14px] font-semibold text-slate-500 hover:text-slate-700 transition-colors"
                    >
                        Cancelar
                    </button>
                    <div className="flex items-center gap-3">
                        <button 
                            className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 text-[14px] font-semibold rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
                        >
                            Guardar Borrador
                        </button>
                        <button 
                            className="px-5 py-2.5 bg-[#1e293b] text-white text-[14px] font-semibold rounded-lg hover:bg-[#0f172a] transition-all active:scale-95 shadow-sm inline-flex items-center gap-2"
                        >
                            <Check className="w-4 h-4" />
                            Confirmar Vinculación
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </ModalPortal>
    );
}
