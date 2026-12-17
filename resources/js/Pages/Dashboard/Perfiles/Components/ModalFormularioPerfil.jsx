import React, { useEffect, useState } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, ChevronDown, ChevronRight } from 'lucide-react';
import { useForm } from '@inertiajs/react';

export default function ModalFormularioPerfil({ isOpen, onClose, perfil = null, modulos = [] }) {
    const isEdit = !!perfil;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nombre: '',
        descripcion: '',
        estado: true,
        permisos: []
    });

    const [openModules, setOpenModules] = useState({});

    useEffect(() => {
        if (isOpen) {
            if (isEdit && perfil) {
                // Mapear permisos existentes (soportar camelCase y snake_case)
                const permisos = perfil.perfil_permisos || perfil.perfilPermisos || [];
                let permisosExistentes = [];
                if (permisos.length > 0) {
                    permisosExistentes = permisos.map(p => ({
                        id_modulo: p.id_modulo,
                        id_funcionalidad: p.id_funcionalidad,
                        id_permiso: p.id_permiso
                    }));
                }

                setData({
                    nombre: perfil.nombre || '',
                    descripcion: perfil.descripcion || '',
                    estado: perfil.estado === true || perfil.estado === 1 || perfil.estado === 'Activo',
                    permisos: permisosExistentes
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [isOpen, perfil]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (isEdit) {
            put(route('admin.perfiles.editar', perfil.id), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        } else {
            post(route('admin.perfiles.crear'), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        }
    };

    const toggleModule = (moduleId) => {
        setOpenModules(prev => ({ ...prev, [moduleId]: !prev[moduleId] }));
    };

    const handleCheckboxChange = (id_modulo, id_funcionalidad, perm, isChecked) => {
        if (isChecked) {
            setData('permisos', [...data.permisos, { id_modulo, id_funcionalidad, id_permiso: perm.id_permiso }]);
        } else {
            // Si se destilda 'Ver', se quitan todos los permisos de esa funcionalidad
            if (perm.nombre.toLowerCase() === 'ver') {
                setData('permisos', data.permisos.filter(p => 
                    String(p.id_funcionalidad) !== String(id_funcionalidad)
                ));
            } else {
                // Si se destilda cualquier otro, solo se quita ese
                setData('permisos', data.permisos.filter(p => 
                    !(String(p.id_funcionalidad) === String(id_funcionalidad) && 
                      String(p.id_permiso) === String(perm.id_permiso))
                ));
            }
        }
    };

    const isPermisoChecked = (id_modulo, id_funcionalidad, id_permiso) => {
        return data.permisos.some(p => 
            String(p.id_funcionalidad) === String(id_funcionalidad) && 
            String(p.id_permiso) === String(id_permiso)
        );
    };

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4">
                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

                <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl h-[88dvh] sm:h-[85vh] overflow-hidden transform transition-all border border-gray-100 flex flex-col">
                    <form onSubmit={handleSubmit} className="flex flex-col h-full">
                        <div className="flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 shrink-0">
                            <h2 className="text-lg sm:text-xl font-bold text-gray-900 m-0">
                                {isEdit ? 'Editar perfil' : 'Nuevo perfil'}
                            </h2>
                            <Tooltip text="Cerrar formulario sin guardar cambios." position="left">
                                <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
                                    <X className="w-4 h-4" />
                                </button>
                            </Tooltip>
                        </div>

                        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 overflow-y-auto sleek-scrollbar flex-1">
                        <div>
                            <div className="flex items-center gap-1.5 mb-2">
                                <label htmlFor="perfil_nombre" className="block text-sm font-semibold text-gray-700">Nombre del perfil</label>
                                <IconoAyuda text="Ingrese el nombre del rol o perfil de acceso (por ejemplo, Administrador, Consultor o Auditor)." />
                            </div>
                            <input
                                id="perfil_nombre"
                                type="text"
                                value={data.nombre}
                                onChange={(e) => setData('nombre', e.target.value)}
                                className={`w-full border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm px-4 py-3 transition-colors ${errors.nombre ? 'border-red-500' : ''}`}
                                placeholder=""
                            />
                            {errors.nombre && <p className="mt-1.5 text-sm text-red-600">{errors.nombre}</p>}
                        </div>

                        <div>
                            <div className="flex items-center gap-1.5 mb-2">
                                <label htmlFor="perfil_descripcion" className="block text-sm font-semibold text-gray-700">Descripción</label>
                                <IconoAyuda text="Describa brevemente el alcance, nivel de autoridad y propósito de este perfil." />
                            </div>
                            <input
                                id="perfil_descripcion"
                                type="text"
                                value={data.descripcion}
                                onChange={(e) => setData('descripcion', e.target.value)}
                                className={`w-full border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm px-4 py-3 transition-colors ${errors.descripcion ? 'border-red-500' : ''}`}
                                placeholder=""
                            />
                            {errors.descripcion && <p className="mt-1.5 text-sm text-red-600">{errors.descripcion}</p>}
                        </div>

                        <div className="flex items-center gap-3 pt-2">
                            <Tooltip text={data.estado ? 'Desactivar perfil' : 'Activar perfil'} position="top">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={data.estado}
                                        onChange={(e) => setData('estado', e.target.checked)}
                                    />
                                    <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                </label>
                            </Tooltip>
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                                Perfil activo
                                <IconoAyuda text="Solo los perfiles activos otorgan permisos efectivos y pueden asignarse a nuevos usuarios." />
                            </span>
                        </div>
                        {errors.estado && <p className="mt-1.5 text-sm text-red-600">{errors.estado}</p>}

                        <div className="border-t border-gray-100 pt-6">
                            <div className="flex items-center gap-1.5 mb-4">
                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    MÓDULOS HABILITADOS Y PERMISOS
                                </h3>
                                <IconoAyuda text="Despliegue cada módulo y marque las acciones habilitadas. Si desmarca 'Ver', se revocan los demás permisos de esa funcionalidad." />
                            </div>

                            <div className="space-y-3">
                                {modulos.map((modulo) => {
                                    const isOpen = openModules[modulo.id];
                                    return (
                                        <div key={modulo.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                                            <button 
                                                type="button" 
                                                onClick={() => toggleModule(modulo.id)}
                                                className={`w-full flex items-center justify-between p-4 transition-colors ${isOpen ? 'bg-gray-50/50 border-b border-gray-100' : 'hover:bg-gray-50/50'}`}
                                            >
                                                <span className="text-sm font-bold text-gray-900">{modulo.nombre}</span>
                                                {isOpen ? <ChevronDown className="w-4 h-4 text-gray-500" /> : <ChevronRight className="w-4 h-4 text-gray-500" />}
                                            </button>
                                            
                                            {isOpen && (
                                                <div className="p-4 bg-white grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {modulo.funcionalidades && modulo.funcionalidades.map((func) => (
                                                        <div key={func.id_funcionalidad} className="space-y-3">
                                                            <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">{func.nombre}</h4>
                                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                                                                {func.permisos && func.permisos.map((perm) => (
                                                                    <label key={perm.id_permiso} className="flex items-center gap-2 cursor-pointer group">
                                                                        <div className="relative flex items-center justify-center">
                                                                            <input 
                                                                                type="checkbox" 
                                                                                className="peer appearance-none w-4 h-4 border border-gray-300 rounded focus:ring-0 checked:bg-white checked:border-gray-800 transition-colors cursor-pointer"
                                                                                checked={isPermisoChecked(modulo.id, func.id_funcionalidad, perm.id_permiso)}
                                                                                onChange={(e) => handleCheckboxChange(modulo.id, func.id_funcionalidad, perm, e.target.checked)}
                                                                            />
                                                                            <svg className="absolute w-3 h-3 text-gray-800 pointer-events-none opacity-0 peer-checked:opacity-100" viewBox="0 0 14 14" fill="none">
                                                                                <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                                            </svg>
                                                                        </div>
                                                                        <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">{perm.nombre}</span>
                                                                    </label>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                    {(!modulo.funcionalidades || modulo.funcionalidades.length === 0) && (
                                                        <p className="text-sm text-gray-400 italic">No hay funcionalidades configuradas para este módulo.</p>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-gray-50/50 border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3 shrink-0">
                        <Tooltip text="Descartar cambios y cerrar esta ventana." position="top" className="w-full sm:w-auto">
                            <button type="button" onClick={onClose} className="w-full sm:w-auto px-5 py-2.5 text-sm font-bold text-gray-900 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 focus:outline-none transition-colors">
                                Cancelar
                            </button>
                        </Tooltip>
                        <Tooltip
                            text={
                                processing
                                    ? 'Guardando configuración del perfil...'
                                    : isEdit
                                    ? 'Guardar los cambios realizados en el perfil y sus permisos.'
                                    : 'Crear el nuevo perfil con los permisos seleccionados.'
                            }
                            position="top"
                            className="w-full sm:w-auto"
                        >
                            <button type="submit" disabled={processing} className={`w-full sm:w-auto px-5 py-2.5 text-sm font-bold text-gray-900 bg-[#E8B931] rounded-xl hover:bg-[#d6a928] focus:outline-none shadow-sm transition-colors ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}>
                                {processing ? 'Guardando...' : (isEdit ? 'Guardar cambios' : 'Crear perfil')}
                            </button>
                        </Tooltip>
                    </div>
                </form>
            </div>
        </div>
    </ModalPortal>
    );
}
