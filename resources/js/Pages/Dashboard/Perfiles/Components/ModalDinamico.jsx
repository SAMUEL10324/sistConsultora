import React, { useState, useEffect } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import SelectorPicker from '@/Components/SelectorPicker';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, Search, ChevronDown, ShieldCheck } from 'lucide-react';
import { useForm } from '@inertiajs/react';

export default function ModalDinamico({ type, onClose, item = null, profiles = [], modules = [], funcionalidades = [] }) {
    const isModule = type === 'module';
    const isAssign = type === 'assign';
    const isEdit = !!item;

    const [searchTerm, setSearchTerm] = useState('');

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm(
        isAssign 
            ? { perfiles_id: [] }
            : { nombre: '', descripcion: '', estado: true, funcionalidades_id: [] }
    );

    useEffect(() => {
        if (isAssign && item) {
            // item is a User
            const assignedIds = item.perfiles ? item.perfiles.map(p => p.id) : [];
            setData('perfiles_id', assignedIds);
        } else if (isModule && item) {
            // item is a Module
            const funcIds = item.funcionalidades ? item.funcionalidades.map(f => f.id_funcionalidad) : [];
            setData({
                nombre: item.nombre || '',
                descripcion: item.descripcion || '',
                estado: item.estado === true || item.estado === 1,
                funcionalidades_id: funcIds
            });
        } else {
            reset();
        }
        clearErrors();
    }, [type, item]);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (isAssign) {
            put(route('admin.usuarios.perfiles.actualizar', item.id), {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        } else if (isModule) {
            if (isEdit) {
                put(route('admin.modulos.editar', item.id), {
                    onSuccess: () => {
                        onClose();
                        reset();
                    },
                    preserveScroll: true
                });
            } else {
                post(route('admin.modulos.crear'), {
                    onSuccess: () => {
                        onClose();
                        reset();
                    },
                    preserveScroll: true
                });
            }
        }
    };

    const handleProfileToggle = (perfilId) => {
        const newPerfiles = data.perfiles_id.includes(perfilId)
            ? data.perfiles_id.filter(id => id !== perfilId)
            : [...data.perfiles_id, perfilId];
        setData('perfiles_id', newPerfiles);
    };

    const handleFuncionalidadToggle = (funcId) => {
        const newFuncIds = data.funcionalidades_id.includes(funcId)
            ? data.funcionalidades_id.filter(id => id !== funcId)
            : [...data.funcionalidades_id, funcId];
        setData('funcionalidades_id', newFuncIds);
    };

    if (isAssign) {
        return (
            <ModalPortal isOpen={!!type}>
                <div className="modal-backdrop z-[60] flex items-center justify-center fixed inset-0 bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4">
                    <form onSubmit={handleSubmit} className="custom-modal assign-modal bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all border border-gray-100 flex flex-col max-h-[90dvh]">
                        <div className="modal-head flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 shrink-0">
                            <div>
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">ASIGNACIÓN DE PERFILES</span>
                                <h2 className="text-lg font-bold text-sej-primary m-0">Gestionar perfiles</h2>
                            </div>
                            <Tooltip text="Cerrar ventana sin guardar cambios." position="left">
                                <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-lg transition-colors">
                                    <X className="w-5 h-5" />
                                </button>
                            </Tooltip>
                        </div>
                        
                        <div className="p-4 sm:p-6 overflow-y-auto sleek-scrollbar flex-1 min-h-0">
                            {item && (
                                <div className="selected-user flex items-center p-3.5 sm:p-4 bg-gray-50 rounded-xl mb-5 sm:mb-6">
                                    <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-xl font-bold text-white shadow-sm bg-[#0056b3]">
                                        {item.name ? item.name.substring(0, 2).toUpperCase() : 'US'}
                                    </div>
                                    <div className="ml-3.5 min-w-0">
                                        <b className="block text-sm font-bold text-gray-900 truncate">{item.name} {item.apellido}</b>
                                        <span className="block text-xs sm:text-sm text-gray-500 truncate">{item.email}</span>
                                    </div>
                                </div>
                            )}

                            <div className="modal-section mb-2">
                                <div className="flex items-center gap-1.5 mb-4">
                                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider m-0">PERFILES DISPONIBLES</h3>
                                    <IconoAyuda text="Marque uno o más perfiles para otorgar al usuario los permisos correspondientes." />
                                </div>
                                <div className="space-y-3">
                                    {profiles.map((p) => (
                                        <label className="flex items-start gap-3 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition-colors" key={p.id}>
                                            <input 
                                                type="checkbox" 
                                                className="mt-1 w-4 h-4 text-sej-highlight border-gray-300 rounded focus:ring-sej-highlight cursor-pointer"
                                                checked={data.perfiles_id.includes(p.id)}
                                                onChange={() => handleProfileToggle(p.id)}
                                            />
                                            <div>
                                                <b className="block text-sm font-bold text-gray-900">{p.nombre}</b>
                                                <small className="block text-xs text-gray-500 mt-0.5">{p.descripcion}</small>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            {errors.perfiles_id && <p className="mt-1.5 text-sm text-red-600">{errors.perfiles_id}</p>}
                            
                            <p className="hint text-xs text-gray-500 mt-4 italic">Los cambios se aplican al próximo inicio de sesión del usuario.</p>
                        </div>

                        <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-gray-50 border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3 shrink-0">
                            <Tooltip text="Cancelar y cerrar sin modificar los perfiles asignados." position="top" className="w-full sm:w-auto">
                                <button type="button" className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none transition-colors" onClick={onClose}>Cancelar</button>
                            </Tooltip>
                            <Tooltip
                                text={processing ? 'Guardando asignación de perfiles...' : 'Aplicar los perfiles seleccionados a este usuario.'}
                                position="top"
                                className="w-full sm:w-auto"
                            >
                                <button type="submit" disabled={processing} className={`w-full sm:w-auto px-4 py-2 text-sm font-medium text-white bg-sej-accent rounded-lg hover:bg-sej-accentHover focus:outline-none shadow-sm transition-colors ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}>
                                    {processing ? 'Guardando...' : 'Guardar cambios'}
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                </div>
            </ModalPortal>
        );
    }

    return (
        <ModalPortal isOpen={!!type}>
            <div className="modal-backdrop z-[60] flex items-center justify-center fixed inset-0 bg-slate-900/60 backdrop-blur-sm p-3 sm:p-4">
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden transform transition-all border border-gray-100 flex flex-col max-h-[90dvh]">
                    <div className="modal-head flex items-center justify-between px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 shrink-0">
                        <h2 className="text-lg sm:text-xl font-bold text-gray-900 m-0">{isEdit ? 'Editar módulo' : 'Nuevo módulo'}</h2>
                        <Tooltip text="Cerrar formulario sin guardar cambios." position="left">
                            <button type="button" onClick={onClose} className="text-gray-500 hover:text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
                                <X className="w-4 h-4" />
                            </button>
                        </Tooltip>
                    </div>

                    <div className="p-4 sm:p-6 overflow-y-auto sleek-scrollbar space-y-5 sm:space-y-6 flex-1 min-h-0">
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <label htmlFor="modulo_nombre" className="block text-sm font-semibold text-gray-700">Nombre del módulo</label>
                            <IconoAyuda text="Ingrese la denominación del módulo tal como aparecerá en el sistema y en la matriz de permisos." />
                        </div>
                        <input
                            id="modulo_nombre"
                            type="text"
                            value={data.nombre}
                            onChange={e => setData('nombre', e.target.value)}
                            className={`w-full border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm px-4 py-3 transition-colors ${errors.nombre ? 'border-red-500' : ''}`}
                            placeholder=""
                        />
                        {errors.nombre && <p className="mt-1.5 text-sm text-red-600">{errors.nombre}</p>}
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5 mb-2">
                            <label htmlFor="modulo_descripcion" className="block text-sm font-semibold text-gray-700">Descripción</label>
                            <IconoAyuda text="Explique brevemente qué procesos o registros administra este módulo." />
                        </div>
                        <input
                            id="modulo_descripcion"
                            type="text"
                            value={data.descripcion}
                            onChange={e => setData('descripcion', e.target.value)}
                            className={`w-full border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm px-4 py-3 transition-colors ${errors.descripcion ? 'border-red-500' : ''}`}
                            placeholder=""
                        />
                        {errors.descripcion && <p className="mt-1.5 text-sm text-red-600">{errors.descripcion}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2 pb-2">
                        <div className="flex items-center gap-3">
                            <Tooltip text={data.estado ? 'Desactivar módulo' : 'Activar módulo'} position="top">
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={data.estado}
                                        onChange={e => setData('estado', e.target.checked)}
                                    />
                                    <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                                </label>
                            </Tooltip>
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700">
                                Módulo activo
                                <IconoAyuda text="Controla si el módulo está habilitado para ser asignado en perfiles y mostrado en el menú." />
                            </span>
                        </div>
                        <div className="flex items-center gap-3 justify-between sm:justify-end">
                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 whitespace-nowrap">
                                Sección en el menú
                                <IconoAyuda text="Indica en qué grupo del menú lateral se ubicará este módulo." />
                            </span>
                            <SelectorPicker
                                width=""
                                className="flex-1 sm:flex-initial sm:w-40 max-w-[190px]"
                                value={data.seccion || 'Principal'}
                                onChange={(val) => setData('seccion', val)}
                                options={[
                                    { value: 'Principal', label: 'Principal' },
                                    { value: 'Configuración', label: 'Configuración' },
                                ]}
                                triggerClassName="py-2 px-3 text-sm rounded-xl border-gray-200 bg-white"
                            />
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-6">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex items-center gap-1.5">
                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                                    FUNCIONALIDADES DISPONIBLES
                                </h3>
                                <IconoAyuda text="Seleccione las funcionalidades que formarán parte de este módulo." />
                            </div>
                            <span className="px-2.5 py-1 text-xs font-bold text-blue-700 bg-blue-50 rounded-full">
                                {data.funcionalidades_id.length} seleccionadas
                            </span>
                        </div>

                        <div className="mb-4 flex items-center gap-2">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="flex-1 border-gray-200 rounded-xl shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm px-4 py-3 transition-colors"
                                placeholder="Buscar..."
                            />
                            <IconoAyuda text="Filtre las funcionalidades por nombre o descripción." position="left" />
                        </div>

                        <div className="space-y-3 pr-2">
                            {funcionalidades
                                .filter(item => 
                                    item.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                    (item.descripcion && item.descripcion.toLowerCase().includes(searchTerm.toLowerCase()))
                                )
                                .map((item, index) => {
                                const isChecked = data.funcionalidades_id.includes(item.id_funcionalidad);
                                return (
                                    <label 
                                        key={item.id_funcionalidad || index} 
                                        className={`flex items-start gap-4 p-4 border rounded-xl cursor-pointer transition-colors ${isChecked ? 'border-blue-400 bg-blue-50/20' : 'border-gray-200 hover:bg-gray-50'}`}
                                    >
                                        <input 
                                            type="checkbox" 
                                            className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                                            checked={isChecked}
                                            onChange={() => handleFuncionalidadToggle(item.id_funcionalidad)}
                                        />
                                        <div>
                                            <b className="block text-sm font-bold text-gray-900 leading-none mb-1.5">{item.nombre}</b>
                                            <span className="block text-xs font-mono text-blue-600 mb-1">
                                                {/* Simulando un código tipo slug basado en el nombre */}
                                                {item.nombre.toLowerCase().replace(/[^a-z0-9]/g, '.')}
                                            </span>
                                            <small className="block text-xs text-gray-500">{item.descripcion}</small>
                                        </div>
                                    </label>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-gray-50/50 border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-end gap-2.5 sm:gap-3 shrink-0">
                    <Tooltip text="Descartar cambios y cerrar esta ventana." position="top" className="w-full sm:w-auto">
                        <button type="button" className="w-full sm:w-auto px-5 py-2.5 text-sm font-bold text-gray-900 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 focus:outline-none transition-colors" onClick={onClose}>Cancelar</button>
                    </Tooltip>
                    <Tooltip
                        text={
                            processing
                                ? 'Guardando configuración del módulo...'
                                : isEdit
                                ? 'Guardar los cambios del módulo.'
                                : 'Crear el nuevo módulo con las funcionalidades seleccionadas.'
                        }
                        position="top"
                        className="w-full sm:w-auto"
                    >
                        <button type="submit" disabled={processing} className={`w-full sm:w-auto px-5 py-2.5 text-sm font-bold text-gray-900 bg-[#E8B931] rounded-xl hover:bg-[#d6a928] focus:outline-none shadow-sm transition-colors ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}>
                            {processing ? 'Guardando...' : (isEdit ? 'Guardar Cambios' : 'Crear módulo')}
                        </button>
                    </Tooltip>
                </div>
            </form>
        </div>
    </ModalPortal>
    );
}
