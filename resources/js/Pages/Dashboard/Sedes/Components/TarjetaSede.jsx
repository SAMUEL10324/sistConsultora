import React from 'react';
import { MapPin, Phone, Mail, Users, MoreVertical, ChevronRight, CheckCircle2, Clock, Building2, Crown } from 'lucide-react';
import Tooltip from '@/Components/Tooltip';

export default function TarjetaSede({ sede, onEdit, onManage }) {
    const isActive = !!sede.estado;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group hover:shadow-md transition-all duration-300 flex flex-col">
            {/* Image & Status Pill */}
            <div className="relative h-48 w-full overflow-hidden bg-slate-100 flex items-center justify-center">
                {sede.imagen_url ? (
                    <img 
                        src={sede.imagen_url} 
                        alt={sede.nombre} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                ) : (
                    <Building2 className="w-16 h-16 text-slate-300" />
                )}
                
                <div className="absolute top-4 right-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm backdrop-blur-md ${
                        isActive 
                            ? 'bg-emerald-100/90 text-emerald-700 border border-emerald-200/50' 
                            : 'bg-slate-100/90 text-slate-700 border border-slate-200/50'
                    }`}>
                        {isActive ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                        {isActive ? 'Activo' : 'Inactivo'}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start gap-2 mb-4">
                    <div className="min-w-0">
                        <h3 className="text-lg sm:text-[19px] font-bold text-slate-900 mb-1 leading-tight truncate">{sede.nombre}</h3>
                        <div className="flex items-center gap-1.5 text-[13px] text-slate-500 font-medium">
                            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                            <span className="truncate">{sede.provincia}</span>
                        </div>
                    </div>
                    <Tooltip text="Editar datos, dirección, imagen y estado de esta sede." position="left">
                        <button
                            onClick={() => onEdit(sede)}
                            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
                        >
                            <MoreVertical className="w-5 h-5" />
                        </button>
                    </Tooltip>
                </div>

                <div className="space-y-2.5 sm:space-y-3 mb-5 sm:mb-6 mt-1 sm:mt-2">
                    <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                        <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="truncate">{sede.telefono_contacto || 'Sin teléfono'}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600 font-medium">
                        <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="truncate">{sede.email || 'Sin email asignado'}</span>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-slate-100 -mx-4 sm:-mx-6 mb-4 sm:mb-5 mt-auto"></div>

                {/* Footer Info */}
                <div className="flex items-center justify-between mb-5">
                    <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Profesionales</p>
                        <div className="flex items-center gap-1.5 font-bold text-slate-800">
                            <Users className="w-4 h-4 text-slate-400" />
                            {sede.usuarios_count || 0}
                        </div>
                    </div>
                    <div className="text-right min-w-0">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Director</p>
                        {sede.director ? (
                            <p className="font-bold text-slate-800 text-sm inline-flex items-center justify-end gap-1.5 max-w-[180px]" title={sede.director}>
                                <Crown className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                <span className="truncate">{sede.director}</span>
                            </p>
                        ) : (
                            <p className="font-medium text-slate-400 italic text-sm">Sin asignar</p>
                        )}
                    </div>
                </div>

                <Tooltip
                    text="Vincular profesionales a esta sede y designar a su director."
                    position="top"
                    className="w-full"
                >
                    <button
                        onClick={() => onManage(sede)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold rounded-lg transition-colors border border-slate-200"
                    >
                        Gestionar Jurisdicción
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                </Tooltip>
            </div>
        </div>
    );
}
