import React, { useState } from 'react';
import { X, Sparkles, User, Briefcase, Mail, Phone, Hash, AlertCircle } from 'lucide-react';

export default function ModalNuevaSolicitud({ 
    isOpen, 
    onClose, 
    onGuardar, 
    estadoInicial = 'nuevas' 
}) {
    if (!isOpen) return null;

    const [form, setForm] = useState({
        nombre: '',
        cuit: '',
        servicio: 'Asesoría Impositiva',
        prioridad: 'MEDIA',
        email: '',
        telefono: '',
        mensaje: '',
        estado: estadoInicial
    });

    const [errores, setErrores] = useState({});

    const servicios = [
        'Asesoría Impositiva',
        'Auditoría Técnica',
        'Gestión de Habilitaciones',
        'Consultoría Legal',
        'Planificación Fiscal',
        'Constitución de Sociedades'
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Validación básica
        const errs = {};
        if (!form.nombre.trim()) errs.nombre = 'El nombre o razón social es obligatorio';
        if (!form.cuit.trim()) errs.cuit = 'El CUIT es obligatorio';

        if (Object.keys(errs).length > 0) {
            setErrores(errs);
            return;
        }

        const now = new Date();
        const fechaFormateada = `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`;

        onGuardar({
            ...form,
            id: Math.floor(Math.random() * 9000) + 1030,
            codigo: `SOL-${Math.floor(Math.random() * 900) + 1030}`,
            fecha: fechaFormateada
        });

        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-slate-50/60">
                    <div>
                        <h3 className="text-base font-bold text-gray-900">
                            Registrar Nueva Solicitud
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                            Cree una consulta entrante para admisión en SEJ Consultora
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Formulario */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Nombre del Solicitante / Empresa *
                        </label>
                        <div className="relative">
                            <User className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <input
                                type="text"
                                placeholder="Ej: Roberto Morales o Agropecuaria del Sur S.A."
                                value={form.nombre}
                                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                                className={`w-full pl-9 pr-3 py-2 text-sm border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                                    errores.nombre ? 'border-red-500' : 'border-gray-200'
                                }`}
                            />
                        </div>
                        {errores.nombre && (
                            <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" /> {errores.nombre}
                            </p>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                                CUIT *
                            </label>
                            <div className="relative">
                                <Hash className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    placeholder="20-30456789-2"
                                    value={form.cuit}
                                    onChange={(e) => setForm({ ...form, cuit: e.target.value })}
                                    className={`w-full pl-9 pr-3 py-2 text-sm border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none ${
                                        errores.cuit ? 'border-red-500' : 'border-gray-200'
                                    }`}
                                />
                            </div>
                            {errores.cuit && (
                                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> {errores.cuit}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                                Prioridad
                            </label>
                            <select
                                value={form.prioridad}
                                onChange={(e) => setForm({ ...form, prioridad: e.target.value })}
                                className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                            >
                                <option value="ALTA">Alta</option>
                                <option value="MEDIA">Media</option>
                                <option value="BAJA">Baja</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Servicio Solicitado
                        </label>
                        <div className="relative">
                            <Briefcase className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <select
                                value={form.servicio}
                                onChange={(e) => setForm({ ...form, servicio: e.target.value })}
                                className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                            >
                                {servicios.map((srv) => (
                                    <option key={srv} value={srv}>{srv}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                                Correo Electrónico
                            </label>
                            <div className="relative">
                                <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="email"
                                    placeholder="contacto@ejemplo.com"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-xs font-semibold text-gray-700 mb-1">
                                Teléfono
                            </label>
                            <div className="relative">
                                <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                <input
                                    type="text"
                                    placeholder="+54 11 4000-0000"
                                    value={form.telefono}
                                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                                    className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1">
                            Mensaje o Consulta
                        </label>
                        <textarea
                            rows={3}
                            placeholder="Detalles sobre el requerimiento o antecedentes del cliente..."
                            value={form.mensaje}
                            onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
                            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        ></textarea>
                    </div>

                    {/* Footer */}
                    <div className="pt-3 border-t border-gray-100 flex items-center justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-5 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-sm transition-all"
                        >
                            Crear Solicitud
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
