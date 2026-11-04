import React, { useState } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import { X, Search, Users, Briefcase, Info, ArrowRight, Check } from 'lucide-react';

const profesionalesMock = [
    { id: 1, nombre: 'Dr. Alejandro Méndez', rol: 'Consultor Senior', especialidad: 'Derecho Corporativo', avatar: 'https://i.pravatar.cc/150?u=1', vinculado: true, status: 'online' },
    { id: 2, nombre: 'Lic. Beatriz Valenzuela', rol: 'Profesional Técnico', especialidad: 'Gestión de Riesgos', avatar: null, vinculado: false, status: 'away' },
    { id: 3, nombre: 'Ing. Carlos Robles', rol: 'Analista Financiero', especialidad: 'Auditoría', avatar: 'https://i.pravatar.cc/150?u=3', vinculado: true, status: 'offline' },
    { id: 4, nombre: 'Dra. Diana Torres', rol: 'Consultor', especialidad: 'Recursos Humanos', avatar: 'https://i.pravatar.cc/150?u=4', vinculado: false, status: 'online' },
    { id: 5, nombre: 'CPA. Eduardo Silva', rol: 'Consultor Senior', especialidad: 'Tributación', avatar: null, vinculado: false, status: 'online' },
];

export default function ModalIntegracionCatalogos({ isOpen, onClose, area }) {
    const [activeTab, setActiveTab] = useState('profesionales');
    const [searchTerm, setSearchTerm] = useState('');
    const [profesionales, setProfesionales] = useState(profesionalesMock);

    const vinculadosCount = profesionales.filter(e => e.vinculado).length;

    const toggleVinculacion = (id) => {
        setProfesionales(profesionales.map(e => 
            e.id === id ? { ...e, vinculado: !e.vinculado } : e
        ));
    };

    const handleClearSelection = () => {
        setProfesionales(profesionales.map(e => ({ ...e, vinculado: false })));
    };

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-50 flex justify-end">
                {/* Backdrop */}
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
                
                {/* Slide-over Panel */}
                <div className="w-full max-w-[420px] bg-white h-full relative z-10 shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out border-l border-slate-100 animate-slide-in-right">
                
                {/* Header */}
                <div className="p-6 border-b border-slate-100 bg-white">
                    <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                            <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                                <Briefcase className="w-6 h-6 text-slate-800" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">{area?.nombre || 'Catálogos'}</h2>
                                <p className="text-xs text-slate-400 font-bold tracking-widest uppercase mt-0.5">Gestión de integración</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors p-2 rounded-xl">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    <p className="text-sm text-slate-500 font-medium mt-4">
                        Administración de capital humano y catálogo operativo vinculado a este departamento.
                    </p>
                </div>

                {/* Tabs & Search */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                    <div className="relative mb-5">
                        <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Buscar por nombre o especialidad..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 border-slate-200 rounded-xl text-sm font-medium focus:border-amber-500 focus:ring focus:ring-amber-200/50 transition-colors bg-white shadow-sm placeholder:text-slate-400"
                        />
                    </div>
                    
                    <div className="flex p-1.5 bg-slate-100 rounded-xl">
                        <button 
                            onClick={() => setActiveTab('profesionales')}
                            className={`flex-1 flex justify-center items-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'profesionales' || activeTab === 'especialistas' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Users className="w-4 h-4" /> Profesionales
                        </button>
                        <button 
                            onClick={() => setActiveTab('servicios')}
                            className={`flex-1 flex justify-center items-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'servicios' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <Briefcase className="w-4 h-4" /> Servicios
                        </button>
                    </div>
                </div>

                {/* List Content */}
                <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30 sleek-scrollbar">
                    {(activeTab === 'profesionales' || activeTab === 'especialistas') && (
                        <div>
                            <div className="flex justify-between items-center mb-5">
                                <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
                                    <span className="w-2 h-2 rounded-full bg-slate-800"></span>
                                    <p className="text-[10px] font-bold text-slate-700 tracking-widest uppercase">
                                        {vinculadosCount} Vinculados
                                    </p>
                                </div>
                                <button onClick={handleClearSelection} className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors">
                                    Limpiar Selección
                                </button>
                            </div>
                            
                            <div className="space-y-3">
                                {profesionales.map((esp) => (
                                    <div 
                                        key={esp.id} 
                                        onClick={() => toggleVinculacion(esp.id)}
                                        className={`p-4 rounded-2xl border flex items-center gap-4 cursor-pointer transition-all ${esp.vinculado ? 'border-amber-400 bg-amber-50/40 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'}`}
                                    >
                                        <div className="relative flex-shrink-0">
                                            {esp.avatar ? (
                                                <img src={esp.avatar} alt={esp.nombre} className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-sm" />
                                            ) : (
                                                <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shadow-sm">
                                                    <Users className="w-5 h-5 text-slate-400" />
                                                </div>
                                            )}
                                            <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${esp.status === 'online' ? 'bg-emerald-500' : esp.status === 'away' ? 'bg-amber-400' : 'bg-slate-400'}`}></div>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="text-sm font-bold text-slate-800 truncate">{esp.nombre}</h4>
                                            <p className="text-xs text-slate-500 font-medium truncate mt-0.5">{esp.rol} • <span className="text-slate-700">{esp.especialidad}</span></p>
                                        </div>
                                        <div className="flex items-center">
                                            <div className={`w-5 h-5 rounded-[4px] flex items-center justify-center border transition-all ${esp.vinculado ? 'bg-slate-900 border-slate-900 text-white' : 'border-slate-300 bg-slate-50'}`}>
                                                {esp.vinculado && (
                                                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {activeTab === 'servicios' && (
                        <div className="flex flex-col items-center justify-center h-full text-slate-400 space-y-4">
                            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center">
                                <Briefcase className="w-8 h-8 text-slate-300" />
                            </div>
                            <p className="text-sm font-semibold">Servicios configurables próximamente</p>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-slate-100 bg-white">
                    <div className="bg-slate-900 text-white rounded-2xl p-4 flex gap-3.5 mb-5 shadow-lg">
                        <Info className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                        <p className="text-xs font-medium leading-relaxed text-slate-300">
                            Al guardar, se actualizarán los permisos de acceso y las tarifas operativas para este centro de costos.
                        </p>
                    </div>
                    <div className="flex gap-3">
                        <button 
                            onClick={onClose}
                            className="px-5 py-3.5 text-sm font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl transition-colors text-center"
                        >
                            Cancelar
                        </button>
                        <button 
                            onClick={onClose}
                            className="flex-1 px-5 py-3.5 text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-md transition-colors flex justify-center items-center gap-2"
                        >
                            Aplicar Cambios <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
            
            {/* Custom Animation Styles */}
            <style jsx>{`
                @keyframes slide-in-right {
                    from { transform: translateX(100%); }
                    to { transform: translateX(0); }
                }
                .animate-slide-in-right {
                    animation: slide-in-right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
            `}</style>
        </div>
    </ModalPortal>
    );
}
