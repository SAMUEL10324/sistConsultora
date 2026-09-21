import React from 'react';
import { X, AlertCircle } from 'lucide-react';

export default function ModalFormularioUsuario({ isOpen, onClose, usuario }) {
    if (!isOpen) return null;

    const isEditing = !!usuario;

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto">
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

            {/* Modal Panel */}
            <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
                <div className="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-2xl border border-gray-100">
                    
                    {/* Header */}
                    <div className="bg-white px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                        <div>
                            <h3 className="text-xl font-bold leading-6 text-gray-900 tracking-tight">
                                {isEditing ? 'Editar Usuario Interno' : 'Registrar Usuario Interno'}
                            </h3>
                            <p className="mt-1 text-sm text-gray-500">
                                {isEditing ? 'Modifique los datos del especialista.' : 'Complete la información para dar de alta al nuevo especialista.'}
                            </p>
                        </div>
                        <button
                            type="button"
                            className="rounded-full bg-white p-1 text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none transition-colors"
                            onClick={onClose}
                        >
                            <span className="sr-only">Cerrar</span>
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="px-6 py-6">
                        {!isEditing && (
                            <div className="mb-6 rounded-lg bg-blue-50 p-4 border border-blue-100 shadow-sm">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <AlertCircle className="h-5 w-5 text-blue-600" aria-hidden="true" />
                                    </div>
                                    <div className="ml-3 flex-1 md:flex md:justify-between">
                                        <p className="text-sm text-blue-800 font-medium">
                                            Al registrar, el sistema generará y enviará una contraseña temporal al correo del especialista.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}

                        <form className="space-y-5">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="nombre" className="block text-sm font-semibold leading-6 text-gray-700">Nombre</label>
                                    <input type="text" id="nombre" defaultValue={usuario?.nombre.split(' ')[0]} className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none transition-shadow" />
                                </div>
                                <div>
                                    <label htmlFor="apellido" className="block text-sm font-semibold leading-6 text-gray-700">Apellido</label>
                                    <input type="text" id="apellido" defaultValue={usuario?.nombre.split(' ')[1]} className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none transition-shadow" />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div>
                                    <label htmlFor="celular" className="block text-sm font-semibold leading-6 text-gray-700">Celular</label>
                                    <input type="text" id="celular" defaultValue={usuario?.telefono} className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none transition-shadow" />
                                </div>
                                <div>
                                    <label htmlFor="matricula" className="block text-sm font-semibold leading-6 text-gray-700">Matrícula (Opcional)</label>
                                    <input type="text" id="matricula" className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none transition-shadow" />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="correo" className="block text-sm font-semibold leading-6 text-gray-700">Correo Electrónico</label>
                                <input type="email" id="correo" defaultValue={usuario?.correo} className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none transition-shadow" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-gray-100 pt-6 mt-2">
                                <div>
                                    <label htmlFor="perfil" className="block text-sm font-semibold leading-6 text-gray-700">Perfil</label>
                                    <select id="perfil" defaultValue={usuario?.perfil} className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none cursor-pointer">
                                        <option value="">Seleccionar Perfil</option>
                                        <option>Administrador</option>
                                        <option>Supervisor Técnico</option>
                                        <option>Consultor Senior</option>
                                        <option>Analista de Datos</option>
                                        <option>Auditor Externo</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="area" className="block text-sm font-semibold leading-6 text-gray-700">Área</label>
                                    <select id="area" defaultValue={usuario?.area} className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none cursor-pointer">
                                        <option value="">Seleccionar Área</option>
                                        <option>Recursos Humanos</option>
                                        <option>Ingeniería Civil</option>
                                        <option>Impacto Ambiental</option>
                                        <option>Geotecnia</option>
                                        <option>Legal & Técnica</option>
                                    </select>
                                </div>
                                <div>
                                    <label htmlFor="sede" className="block text-sm font-semibold leading-6 text-gray-700">Sede</label>
                                    <select id="sede" defaultValue={usuario?.sede} className="mt-1 block w-full rounded-lg border border-gray-300 py-2 px-3 text-gray-900 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm sm:leading-6 outline-none cursor-pointer">
                                        <option value="">Seleccionar Sede</option>
                                        <option>Buenos Aires</option>
                                        <option>Córdoba</option>
                                        <option>Santa Fe</option>
                                        <option>Mendoza</option>
                                        <option>Tucumán</option>
                                    </select>
                                </div>
                            </div>
                        </form>
                    </div>

                    {/* Footer */}
                    <div className="bg-gray-50 px-6 py-4 flex items-center justify-end gap-3 border-t border-gray-100 rounded-b-2xl">
                        <button
                            type="button"
                            className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm border border-gray-300 hover:bg-gray-50 transition-colors"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>
                        <button
                            type="button"
                            className="rounded-lg bg-[#0056b3] px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
                            onClick={onClose}
                        >
                            {isEditing ? 'Guardar Cambios' : 'Registrar Usuario'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
