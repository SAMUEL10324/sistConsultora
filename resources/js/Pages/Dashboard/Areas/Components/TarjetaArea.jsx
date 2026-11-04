import React, { useState, useRef, useEffect } from 'react';
import { MoreVertical, Users, Briefcase, Calculator, Scale, Coins, Edit, Power, Building, Shield, Cpu, Globe, Heart, Zap, Truck, BookOpen, Megaphone } from 'lucide-react';

const iconMap = {
    Calculator: Calculator,
    Scale: Scale,
    Coins: Coins,
    Users: Users,
    Briefcase: Briefcase,
    Building: Building,
    Shield: Shield,
    Cpu: Cpu,
    Globe: Globe,
    Heart: Heart,
    Zap: Zap,
    Truck: Truck,
    BookOpen: BookOpen,
    Megaphone: Megaphone
};

export default function TarjetaArea({ area, onOpenCatalogos, onEditArea, onToggleStatus }) {
    const isActivo = area.estado === 'ACTIVO';
    const IconComponent = iconMap[area.icono] || Briefcase;
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-md transition-shadow relative group">
            {/* Header Tarjeta */}
            <div className="flex justify-between items-start mb-5">
                <div className="w-14 h-14 rounded-2xl bg-slate-50/50 border border-slate-100 flex items-center justify-center text-slate-800 shadow-sm">
                    <IconComponent className="w-7 h-7" />
                </div>
                <div className="flex items-center gap-1.5">
                    <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest ${isActivo ? 'bg-emerald-50 text-emerald-600 border border-emerald-100/50' : 'bg-slate-100 text-slate-500 border border-slate-200/50'}`}>
                        {area.estado}
                    </span>
                    <div className="relative" ref={menuRef}>
                        <button onClick={() => setMenuOpen(!menuOpen)} className="text-slate-400 hover:text-slate-700 p-1 rounded-md transition-colors">
                            <MoreVertical className="w-5 h-5" />
                        </button>
                        {menuOpen && (
                            <div className="absolute right-0 mt-1 w-40 bg-white rounded-xl shadow-lg z-20 border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                <button 
                                    onClick={() => { setMenuOpen(false); onEditArea(area); }} 
                                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-left"
                                >
                                    <Edit className="w-4 h-4 text-amber-500" /> Editar
                                </button>
                                <button 
                                    onClick={() => { setMenuOpen(false); onToggleStatus(area); }} 
                                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors text-left border-t border-slate-50"
                                >
                                    <Power className={`w-4 h-4 ${isActivo ? 'text-red-500' : 'text-emerald-500'}`} /> {isActivo ? 'Deshabilitar' : 'Activar'}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Contenido Principal */}
            <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-800 mb-2">{area.nombre}</h3>
                <p className="text-sm text-slate-400 font-medium leading-relaxed line-clamp-3">
                    {area.descripcion}
                </p>
            </div>

            {/* Bloque de Métricas */}
            <div className="bg-slate-50/70 rounded-2xl p-4 flex justify-between items-center mt-6 mb-6 border border-slate-100">
                <div className="text-center w-1/2 relative">
                    <div className="flex justify-center text-slate-400 mb-1.5">
                        <Users className="w-5 h-5" />
                    </div>
                    <p className="text-xl font-bold text-slate-800">{area.profesionales ?? area.especialistas ?? 0}</p>
                    <p className="text-[9px] font-bold text-slate-400 tracking-widest mt-0.5">PROFESIONALES</p>
                    
                    {/* Separador */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-slate-200"></div>
                </div>
                
                <div className="text-center w-1/2">
                    <div className="flex justify-center text-amber-500 mb-1.5">
                        <Briefcase className="w-5 h-5" />
                    </div>
                    <p className="text-xl font-bold text-slate-800">{area.servicios}</p>
                    <p className="text-[9px] font-bold text-slate-400 tracking-widest mt-0.5">SERVICIOS</p>
                </div>
            </div>

            {/* Footer de Acciones */}
            <div className="flex justify-between items-center gap-3">
                <div className="flex items-center gap-2 text-slate-600 text-sm font-semibold bg-white py-2 px-3 rounded-xl border border-slate-200 flex-1 justify-center">
                    <Briefcase className="w-4 h-4 text-slate-400" />
                    Catálogos
                </div>
                <button 
                    onClick={() => onOpenCatalogos(area)}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-900 text-sm font-bold py-2.5 px-5 rounded-xl transition-colors shadow-sm"
                >
                    Gestionar
                </button>
            </div>
        </div>
    );
}
