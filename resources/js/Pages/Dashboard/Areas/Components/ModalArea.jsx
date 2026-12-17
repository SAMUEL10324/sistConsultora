import React, { useEffect, useState, useRef } from 'react';
import { useForm } from '@inertiajs/react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, Layers, ShieldCheck, Info, Calculator, Scale, Coins, Users, Briefcase, Building, Shield, Cpu, Globe, Heart, Zap, Truck, BookOpen, Megaphone, ChevronDown } from 'lucide-react';

const ICONS = [
    { name: 'Briefcase', component: Briefcase, label: 'General / Maletín' },
    { name: 'Calculator', component: Calculator, label: 'Contabilidad / Finanzas' },
    { name: 'Scale', component: Scale, label: 'Legal / Jurídica' },
    { name: 'Coins', component: Coins, label: 'Tesorería / Economía' },
    { name: 'Users', component: Users, label: 'Recursos Humanos' },
    { name: 'Building', component: Building, label: 'Infraestructura / Admin' },
    { name: 'Shield', component: Shield, label: 'Seguridad / Auditoría' },
    { name: 'Cpu', component: Cpu, label: 'Sistemas / IT' },
    { name: 'Globe', component: Globe, label: 'Comunicaciones / RRPP' },
    { name: 'Heart', component: Heart, label: 'Salud / Bienestar' },
    { name: 'Zap', component: Zap, label: 'Operaciones / Energía' },
    { name: 'Truck', component: Truck, label: 'Logística / Compras' },
    { name: 'BookOpen', component: BookOpen, label: 'Capacitación / Educación' },
    { name: 'Megaphone', component: Megaphone, label: 'Marketing / Publicidad' },
];

const INITIAL_AREA_STATE = {
    nombre: '',
    descripcion: '',
    estado: true,
    icono: 'Briefcase',
};

export default function ModalArea({ isOpen, onClose, areaToEdit = null }) {
    const [isIconDropdownOpen, setIsIconDropdownOpen] = useState(false);
    const iconDropdownRef = useRef(null);

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        ...INITIAL_AREA_STATE,
    });

    const resetearFormulario = () => {
        reset();
        setData({ ...INITIAL_AREA_STATE });
        clearErrors();
        setIsIconDropdownOpen(false);
    };

    const handleClose = () => {
        resetearFormulario();
        onClose();
    };

    useEffect(() => {
        if (isOpen) {
            if (areaToEdit) {
                setData({
                    nombre: areaToEdit.nombre || '',
                    descripcion: areaToEdit.descripcion || '',
                    estado: areaToEdit.estado === 'ACTIVO' || areaToEdit.estado === true,
                    icono: areaToEdit.icono || 'Briefcase',
                });
                clearErrors();
                setIsIconDropdownOpen(false);
            } else {
                resetearFormulario();
            }
        } else {
            resetearFormulario();
        }
    }, [areaToEdit, isOpen]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (iconDropdownRef.current && !iconDropdownRef.current.contains(event.target)) {
                setIsIconDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (areaToEdit) {
            put(route('dashboard.areas.editar', areaToEdit.id), {
                onSuccess: () => {
                    resetearFormulario();
                    onClose();
                },
            });
        } else {
            post(route('dashboard.areas.crear'), {
                onSuccess: () => {
                    resetearFormulario();
                    onClose();
                },
            });
        }
    };

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
                {/* Backdrop global */}
                <div 
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" 
                    onClick={handleClose}
                />
                
                {/* Modal Content */}
                <form 
                    onSubmit={handleSubmit} 
                    className="bg-white rounded-2xl shadow-2xl w-full max-w-lg relative z-10 overflow-hidden flex flex-col max-h-[90dvh] my-auto animate-in fade-in zoom-in-95 duration-200 border border-slate-100"
                >
                    {/* Header Modal */}
                    <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex justify-between items-center shrink-0">
                        <div className="flex gap-3.5 items-center">
                            <div className="bg-slate-900 text-white p-2.5 rounded-xl shadow-sm">
                                <Layers className="w-5 h-5" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold text-slate-800 leading-tight">
                                    {areaToEdit ? 'Detalles del Área' : 'Registrar Nueva Área'}
                                </h2>
                                <p className="text-xs text-slate-400 font-medium mt-0.5">Complete la información del departamento técnico.</p>
                            </div>
                        </div>
                        <Tooltip text="Cerrar ventana sin guardar cambios." position="left">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="text-slate-400 hover:text-slate-600 transition-colors p-1.5 rounded-lg hover:bg-slate-50"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Body Modal */}
                    <div className="p-4 sm:p-6 overflow-y-auto flex-1 min-h-0 sleek-scrollbar">
                        <div className="space-y-4">
                            
                            {/* Input Nombre */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-1.5">
                                    <label htmlFor="area_nombre" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                                        Nombre del Área
                                    </label>
                                    <IconoAyuda text="Ingrese la denominación oficial del departamento técnico o unidad de práctica." />
                                </div>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                        <Layers className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <input
                                        id="area_nombre"
                                        type="text"
                                        value={data.nombre}
                                        onChange={(e) => setData('nombre', e.target.value)}
                                        className={`pl-10 w-full rounded-xl text-sm py-2.5 focus:ring focus:ring-amber-200/50 transition-colors bg-slate-50/50 hover:bg-slate-50 focus:bg-white placeholder:text-slate-400 font-medium ${errors.nombre ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-amber-500'}`}
                                        placeholder=""
                                    />
                                </div>
                                {errors.nombre && <p className="mt-1 text-xs text-red-500">{errors.nombre}</p>}
                            </div>

                            {/* Textarea Descripción */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-1.5">
                                    <label htmlFor="area_descripcion" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                                        Descripción
                                    </label>
                                    <IconoAyuda text="Resuma en una o dos oraciones las funciones principales, alcance y especialización del departamento." />
                                </div>
                                <div className="relative">
                                    <div className="absolute top-3 left-3.5 pointer-events-none">
                                        <Layers className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <textarea
                                        id="area_descripcion"
                                        rows="2"
                                        value={data.descripcion}
                                        onChange={(e) => setData('descripcion', e.target.value)}
                                        className={`pl-10 w-full rounded-xl text-sm py-2.5 focus:ring focus:ring-amber-200/50 transition-colors bg-slate-50/50 hover:bg-slate-50 focus:bg-white resize-none placeholder:text-slate-400 font-medium ${errors.descripcion ? 'border-red-500 focus:border-red-500' : 'border-slate-200 focus:border-amber-500'}`}
                                        placeholder=""
                                    ></textarea>
                                </div>
                                {errors.descripcion && <p className="mt-1 text-xs text-red-500">{errors.descripcion}</p>}
                            </div>

                            {/* Selector de Icono */}
                            <div>
                                <div className="flex items-center gap-1.5 mb-1.5">
                                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                                        Icono Representativo
                                    </label>
                                    <IconoAyuda text="Seleccione el ícono visual que identificará a esta área en tarjetas y listados públicos." />
                                </div>
                                
                                <div className="relative" ref={iconDropdownRef}>
                                    {/* Dropdown Button */}
                                    <button
                                        type="button"
                                        onClick={() => setIsIconDropdownOpen(!isIconDropdownOpen)}
                                        className="w-full flex items-center justify-between bg-slate-50/50 hover:bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 transition-colors focus:outline-none focus:border-amber-500 focus:ring focus:ring-amber-200/50"
                                    >
                                        <div className="flex items-center gap-3">
                                            {(() => {
                                                const SelectedIconData = ICONS.find(i => i.name === data.icono) || ICONS[0];
                                                const SelectedComponent = SelectedIconData.component;
                                                return (
                                                    <>
                                                        <div className="bg-amber-100 text-amber-600 p-1.5 rounded-lg">
                                                            <SelectedComponent className="w-4 h-4" />
                                                        </div>
                                                        <span className="text-sm font-semibold text-slate-700">
                                                            {SelectedIconData.label}
                                                        </span>
                                                    </>
                                                );
                                            })()}
                                        </div>
                                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isIconDropdownOpen ? 'rotate-180' : ''}`} />
                                    </button>

                                    {/* Dropdown Menu */}
                                    {isIconDropdownOpen && (
                                        <div className="absolute z-30 w-full mt-1.5 bg-white border border-slate-100 rounded-xl shadow-xl max-h-52 overflow-y-auto sleek-scrollbar animate-in fade-in slide-in-from-top-2 duration-200">
                                            <div className="p-2 grid grid-cols-1 sm:grid-cols-2 gap-1">
                                                {ICONS.map((ico) => {
                                                    const IconComp = ico.component;
                                                    const isSelected = data.icono === ico.name;
                                                    return (
                                                        <button
                                                            key={ico.name}
                                                            type="button"
                                                            onClick={() => {
                                                                setData('icono', ico.name);
                                                                setIsIconDropdownOpen(false);
                                                            }}
                                                            className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors text-left w-full ${
                                                                isSelected 
                                                                ? 'bg-amber-50 text-amber-600 font-bold' 
                                                                : 'hover:bg-slate-50 text-slate-600 font-medium'
                                                            }`}
                                                        >
                                                            <IconComp className={`w-4 h-4 ${isSelected ? 'text-amber-500' : 'text-slate-400'}`} />
                                                            <span className="text-xs truncate">{ico.label}</span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Toggle Estado */}
                            <div className="bg-emerald-50/40 border border-emerald-100 rounded-xl p-3.5 flex items-center justify-between shadow-xs">
                                <div className="flex items-center gap-3">
                                    <div className="bg-emerald-500 text-white rounded-lg p-1.5 shadow-xs">
                                        <ShieldCheck className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5 mb-0.5">
                                            <p className="font-bold text-slate-800 text-xs">Estado del Área</p>
                                            <IconoAyuda text="Defina si el área permanecerá activa y visible para asignaciones y consultas." />
                                        </div>
                                        <p className="text-xs font-semibold text-emerald-600">{data.estado ? 'Activo' : 'Inactivo'}</p>
                                    </div>
                                </div>
                                <Tooltip text={data.estado ? 'Desactivar área' : 'Activar área'} position="left">
                                    <button
                                        type="button"
                                        onClick={() => setData('estado', !data.estado)}
                                        className={`${data.estado ? 'bg-emerald-500' : 'bg-slate-200'} relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none`}
                                    >
                                        <span className={`${data.estado ? 'translate-x-5' : 'translate-x-0'} pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}></span>
                                    </button>
                                </Tooltip>
                            </div>

                            {/* Info Alert */}
                            <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-3 flex gap-2.5 shadow-xs">
                                <div className="text-slate-400 shrink-0 mt-0.5">
                                    <Info className="w-4 h-4" />
                                </div>
                                <p className="text-xs font-medium text-slate-500 leading-relaxed">
                                    Los cambios en el estado afectan la visibilidad del área para nuevas asignaciones de especialistas.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer Modal */}
                    <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-white border-t border-slate-100 flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3 mt-auto shrink-0">
                        <Tooltip text="Descartar cambios y cerrar este formulario." position="top" className="w-full sm:w-auto">
                            <button
                                type="button"
                                onClick={handleClose}
                                className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors"
                            >
                                Cancelar
                            </button>
                        </Tooltip>
                        <Tooltip
                            text={
                                processing
                                    ? 'Guardando los datos del área, aguarde un instante.'
                                    : areaToEdit
                                    ? 'Guardar las modificaciones realizadas en el área.'
                                    : 'Registrar la nueva área en el sistema.'
                            }
                            position="top"
                            className="w-full sm:w-auto"
                        >
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-slate-900 rounded-xl shadow-xs transition-colors flex justify-center gap-2 items-center disabled:opacity-75 disabled:cursor-not-allowed"
                            >
                                <Layers className="w-4 h-4" />
                                {processing ? 'Guardando...' : 'Guardar'}
                            </button>
                        </Tooltip>
                    </div>
                    
                    {/* Floating Edit Badge */}
                    {areaToEdit && (
                        <div className="absolute bottom-5 right-5 pointer-events-none hidden lg:flex items-center gap-3 bg-slate-900 text-white rounded-xl px-4 py-2.5 shadow-xl opacity-0">
                            <div className="bg-amber-500/20 text-amber-500 p-1.5 rounded-lg">
                                <Layers className="w-4 h-4" />
                            </div>
                            <div>
                                <p className="text-xs font-bold">Modo Edición</p>
                                <p className="text-[10px] text-slate-400 truncate w-32">{areaToEdit.nombre}</p>
                            </div>
                        </div>
                    )}
                </form>
            </div>
        </ModalPortal>
    );
}
