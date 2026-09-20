import React, { useEffect } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useForm } from '@inertiajs/react';

export default function ModalFormularioPerfil({ isOpen, onClose, perfil = null }) {
    const isEdit = !!perfil;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        nombre: '',
        descripcion: '',
        estado: true,
    });

    useEffect(() => {
        if (isOpen) {
            if (isEdit && perfil) {
                setData({
                    nombre: perfil.nombre || '',
                    descripcion: perfil.descripcion || '',
                    estado: perfil.estado === true || perfil.estado === 1 || perfil.estado === 'Activo'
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
            put(`/admin/seguridad/perfiles/${perfil.id}`, {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        } else {
            post('/admin/seguridad/perfiles', {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        }
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            {/* Overlay */}
            <div 
                className="absolute inset-0 bg-sej-primary/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Box */}
            <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all border border-gray-100">
                <form onSubmit={handleSubmit}>
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
                        <h3 className="text-lg font-bold text-sej-primary">
                            {isEdit ? 'Editar Perfil' : 'Nuevo Perfil'}
                        </h3>
                        <button 
                            type="button"
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-1.5 rounded-lg transition-colors"
                        >
                            <XMarkIcon className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6 space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Nombre del perfil
                            </label>
                            <input 
                                type="text" 
                                value={data.nombre}
                                onChange={(e) => setData('nombre', e.target.value)}
                                className={`w-full border-gray-300 rounded-lg shadow-sm focus:border-sej-highlight focus:ring-sej-highlight sm:text-sm px-4 py-2.5 transition-colors ${errors.nombre ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                                placeholder="Ej. Analista Contable"
                            />
                            {errors.nombre && <p className="mt-1.5 text-sm text-red-600">{errors.nombre}</p>}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                Descripción
                            </label>
                            <input 
                                type="text" 
                                value={data.descripcion}
                                onChange={(e) => setData('descripcion', e.target.value)}
                                className={`w-full border-gray-300 rounded-lg shadow-sm focus:border-sej-highlight focus:ring-sej-highlight sm:text-sm px-4 py-2.5 transition-colors ${errors.descripcion ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''}`}
                                placeholder="Breve descripción de la función del perfil"
                            />
                            {errors.descripcion && <p className="mt-1.5 text-sm text-red-600">{errors.descripcion}</p>}
                        </div>

                        {/* Toggle Switch */}
                        <div className="flex items-center gap-3 pt-2">
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input 
                                    type="checkbox" 
                                    className="sr-only peer" 
                                    checked={data.estado}
                                    onChange={(e) => setData('estado', e.target.checked)}
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-500"></div>
                            </label>
                            <span className="text-sm font-medium text-gray-700">Perfil activo</span>
                        </div>
                        {errors.estado && <p className="mt-1.5 text-sm text-red-600">{errors.estado}</p>}
                    </div>

                    {/* Footer */}
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                        <button 
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none transition-colors"
                        >
                            Cancelar
                        </button>
                        <button 
                            type="submit"
                            disabled={processing}
                            className={`px-4 py-2 text-sm font-medium text-white bg-sej-accent rounded-lg hover:bg-sej-accentHover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sej-accent shadow-sm transition-colors ${processing ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {processing ? 'Guardando...' : (isEdit ? 'Guardar Cambios' : 'Crear Perfil')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
