import React, { useState, useEffect } from 'react';
import { X, ChevronDown, ChevronRight } from 'lucide-react';
import { router } from '@inertiajs/react';
import axios from 'axios';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';

export default function GestorPermisos({ isOpen, onClose, perfil = null }) {
    const [expandedModules, setExpandedModules] = useState({});
    const [funcionalidades, setFuncionalidades] = useState([]);
    
    // selectedPermisos: un Set con formato "id_funcionalidad-id_permiso"
    const [selectedPermisos, setSelectedPermisos] = useState(new Set());
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (isOpen && perfil) {
            fetchPermisos();
        } else {
            setFuncionalidades([]);
            setSelectedPermisos(new Set());
            setExpandedModules({});
        }
    }, [isOpen, perfil]);

    const fetchPermisos = async () => {
        setLoading(true);
        try {
            const { data } = await axios.get(`/admin/seguridad/perfiles/${perfil.id}/permisos`);
            setFuncionalidades(data.funcionalidades || []);
            
            const initialSelected = new Set();
            if (data.perfil_permisos) {
                data.perfil_permisos.forEach(p => {
                    initialSelected.add(`${p.id_funcionalidad}-${p.id_permiso}`);
                });
            }
            setSelectedPermisos(initialSelected);
        } catch (error) {
            console.error("Error cargando permisos", error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    const toggleModule = (id) => {
        setExpandedModules(prev => ({ ...prev, [id]: !prev[id] }));
    };

    const handleTogglePermiso = (id_funcionalidad, id_permiso) => {
        const key = `${id_funcionalidad}-${id_permiso}`;
        const newSelected = new Set(selectedPermisos);
        if (newSelected.has(key)) {
            newSelected.delete(key);
        } else {
            newSelected.add(key);
        }
        setSelectedPermisos(newSelected);
    };

    const handleMasterToggle = (funcionalidad, e) => {
        e.stopPropagation();
        
        if (!funcionalidad.permisos || funcionalidad.permisos.length === 0) return;

        const allSelected = funcionalidad.permisos.every(perm => 
            selectedPermisos.has(`${funcionalidad.id_funcionalidad}-${perm.id_permiso}`)
        );

        const newSelected = new Set(selectedPermisos);

        if (allSelected) {
            // Desmarcar todos
            funcionalidad.permisos.forEach(perm => {
                newSelected.delete(`${funcionalidad.id_funcionalidad}-${perm.id_permiso}`);
            });
        } else {
            // Marcar todos
            funcionalidad.permisos.forEach(perm => {
                newSelected.add(`${funcionalidad.id_funcionalidad}-${perm.id_permiso}`);
            });
        }
        
        setSelectedPermisos(newSelected);
    };

    const handleSave = () => {
        setSaving(true);
        
        const permisosToSave = Array.from(selectedPermisos).map(key => {
            const [id_funcionalidad, id_permiso] = key.split('-');
            return {
                id_funcionalidad: parseInt(id_funcionalidad, 10),
                id_permiso: parseInt(id_permiso, 10)
            };
        });

        router.put(`/admin/seguridad/perfiles/${perfil.id}/permisos`, {
            permisos: permisosToSave
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setSaving(false);
                onClose();
            },
            onError: () => {
                setSaving(false);
                alert('Ocurrió un error al guardar los permisos.');
            }
        });
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Overlay */}
            <div className="absolute inset-0 bg-sej-primary/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

            {/* Modal Box */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col transform transition-all border border-gray-100 max-h-[85vh]">
                {/* Header */}
                <div className="flex flex-col border-b border-gray-100 px-6 py-5">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-sej-primary">
                            Configurar Permisos
                        </h3>
                        <Tooltip text="Cerrar ventana sin guardar cambios." position="left">
                            <button type="button" disabled={saving} onClick={onClose} className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-lg transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                        Modificando accesos para el perfil: <span className="font-semibold text-sej-primary">{perfil?.nombre || ''}</span>
                    </p>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto custom-scrollbar flex-1 bg-gray-50/30">
                    <div className="flex items-center gap-1.5 mb-4">
                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                            Módulos y Funcionalidades Disponibles
                        </h4>
                        <IconoAyuda text="Expanda cada sección para elegir permisos individuales o utilice el interruptor para activar/desactivar todos en bloque." />
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center py-10">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sej-highlight"></div>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {funcionalidades.map((mod) => {
                                const isExpanded = expandedModules[mod.id_funcionalidad];
                                const allSelected = mod.permisos && mod.permisos.length > 0 && mod.permisos.every(perm => 
                                    selectedPermisos.has(`${mod.id_funcionalidad}-${perm.id_permiso}`)
                                );
                                
                                return (
                                    <div key={mod.id_funcionalidad} className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm transition-shadow hover:shadow-md">
                                        <div 
                                            className="flex items-center justify-between px-4 py-3.5 cursor-pointer hover:bg-gray-50 select-none transition-colors"
                                            onClick={() => toggleModule(mod.id_funcionalidad)}
                                        >
                                            <div className="flex items-center gap-3 flex-1">
                                                <div className="text-gray-400">
                                                    {isExpanded ? <ChevronDown className="w-4 h-4 stroke-2"/> : <ChevronRight className="w-4 h-4 stroke-2"/>}
                                                </div>
                                                <span className="text-sm font-semibold text-gray-800">{mod.nombre}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Tooltip
                                                    text={allSelected ? 'Quitar todos los permisos de esta funcionalidad.' : 'Habilitar todos los permisos de esta funcionalidad.'}
                                                    position="left"
                                                >
                                                    <label className="relative inline-flex items-center cursor-pointer" onClick={(e) => handleMasterToggle(mod, e)}>
                                                        <input type="checkbox" className="sr-only peer" checked={allSelected || false} readOnly />
                                                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-sej-highlight"></div>
                                                    </label>
                                                </Tooltip>
                                            </div>
                                        </div>

                                        {isExpanded && mod.permisos && (
                                            <div className="px-4 pb-4 pt-2 bg-gray-50/50 border-t border-gray-100">
                                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-3 gap-x-4 mt-2 pl-7">
                                                    {mod.permisos.map(permiso => {
                                                        const isChecked = selectedPermisos.has(`${mod.id_funcionalidad}-${permiso.id_permiso}`);
                                                        return (
                                                            <label key={permiso.id_permiso} className="flex items-center gap-2.5 cursor-pointer group">
                                                                <input 
                                                                    type="checkbox" 
                                                                    className="w-4 h-4 text-sej-highlight border-gray-300 rounded focus:ring-sej-highlight cursor-pointer" 
                                                                    checked={isChecked}
                                                                    onChange={() => handleTogglePermiso(mod.id_funcionalidad, permiso.id_permiso)}
                                                                />
                                                                <span className="text-sm font-medium text-gray-600 group-hover:text-gray-900 capitalize transition-colors">
                                                                    {permiso.nombre}
                                                                </span>
                                                            </label>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-white border-t border-gray-100 flex justify-end gap-3 rounded-b-2xl">
                    <Tooltip text="Descartar cambios y cerrar esta ventana." position="top">
                        <button type="button" disabled={saving} onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                            Cancelar
                        </button>
                    </Tooltip>
                    <Tooltip
                        text={
                            saving
                                ? 'Guardando permisos...'
                                : loading
                                ? 'Cargando listado de permisos...'
                                : 'Aplicar los permisos seleccionados para este perfil.'
                        }
                        position="top"
                    >
                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={saving || loading}
                            className={`px-4 py-2 text-sm font-medium text-white bg-sej-accent rounded-lg hover:bg-sej-accentHover shadow-sm transition-colors ${saving || loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {saving ? 'Guardando...' : 'Guardar Permisos'}
                        </button>
                    </Tooltip>
                </div>
            </div>
        </div>
    );
}
