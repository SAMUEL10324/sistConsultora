import React from 'react';
import { X, Mail, Phone, MapPin, Briefcase, FileText, Activity, Clock } from 'lucide-react';

export default function SlideDetalleUsuario({ isOpen, onClose, usuario }) {
    if (!isOpen || !usuario) return null;

    const nombreCompleto = usuario.name ? `${usuario.name} ${usuario.apellido || ''}`.trim() : (usuario.nombre || 'Usuario');
    const avatar = usuario.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(nombreCompleto)}&background=random`;
    const isActive = usuario.estado === true || usuario.estado === 1 || usuario.estado === 'Activo';
    const estadoTexto = isActive ? 'Activo' : 'Inactivo';
    const codigo = usuario.matricula || (usuario.id ? `USR-${usuario.id.toString().padStart(3, '0')}` : usuario.codigo || '');
    const email = usuario.email || usuario.correo || 'Sin correo registrado';
    const telefono = usuario.telefono || usuario.celular || 'Sin teléfono';
    const areaNombre = usuario.area?.nombre || (typeof usuario.area === 'string' ? usuario.area : 'Sin área');
    const sedeNombre = usuario.sede?.nombre || (typeof usuario.sede === 'string' ? usuario.sede : 'Sin sede');
    const perfilNombre = usuario.perfiles && usuario.perfiles.length > 0
        ? usuario.perfiles.map(p => p.nombre).join(', ')
        : (usuario.perfil || 'Sin perfil');

    return (
        <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

            <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
                {/* Slide Panel */}
                <div className="w-screen max-w-md transform transition-transform duration-300 ease-in-out translate-x-0 bg-white shadow-2xl flex flex-col border-l border-gray-100">
                    
                    {/* Header */}
                    <div className="px-6 py-6 border-b border-gray-100 flex items-start justify-between bg-gray-50/80">
                        <div className="flex items-center">
                            <img className="h-16 w-16 rounded-full object-cover border-4 border-white shadow-sm" src={avatar} alt="" />
                            <div className="ml-4">
                                <h2 className="text-xl font-bold text-gray-900 tracking-tight">{nombreCompleto}</h2>
                                <p className="text-sm font-medium text-gray-500 flex items-center mt-1">
                                    <span className={`h-2.5 w-2.5 rounded-full mr-2 shadow-sm ${
                                        isActive ? 'bg-green-500' : 'bg-gray-400'
                                    }`}></span>
                                    {estadoTexto} {codigo ? `• ${codigo}` : ''}
                                </p>
                            </div>
                        </div>
                        <button
                            type="button"
                            className="rounded-full bg-white p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 focus:outline-none transition-colors border border-gray-200 shadow-sm"
                            onClick={onClose}
                        >
                            <span className="sr-only">Cerrar panel</span>
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Body Content */}
                    <div className="flex-1 overflow-y-auto px-6 py-6 custom-scrollbar bg-white">
                        
                        <div className="space-y-8">
                            {/* Contact Section */}
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 flex items-center uppercase tracking-wider mb-4">
                                    <FileText className="h-4 w-4 mr-2" />
                                    Datos de Contacto
                                </h3>
                                <div className="space-y-4 bg-gray-50/50 rounded-xl border border-gray-100 p-4">
                                    <div className="flex items-center">
                                        <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                                            <Mail className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-xs font-semibold text-gray-500">Correo Electrónico</p>
                                            <p className="text-sm font-medium text-gray-900">{email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                                            <Phone className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-xs font-semibold text-gray-500">Teléfono Celular</p>
                                            <p className="text-sm font-medium text-gray-900">{telefono}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Organizational Section */}
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 flex items-center uppercase tracking-wider mb-4">
                                    <Briefcase className="h-4 w-4 mr-2" />
                                    Información Organizacional
                                </h3>
                                <div className="space-y-4 bg-gray-50/50 rounded-xl border border-gray-100 p-4">
                                    <div className="flex items-center">
                                        <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                                            <Activity className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-xs font-semibold text-gray-500">Área Técnica</p>
                                            <p className="text-sm font-medium text-gray-900">{areaNombre}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                                            <MapPin className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-xs font-semibold text-gray-500">Sede Principal</p>
                                            <p className="text-sm font-medium text-gray-900">{sedeNombre}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center">
                                        <div className="bg-white p-2 rounded-lg border border-gray-100 shadow-sm">
                                            <Briefcase className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div className="ml-4">
                                            <p className="text-xs font-semibold text-gray-500">Perfil de Acceso</p>
                                            <p className="text-sm font-medium text-gray-900">{perfilNombre}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Activity History Mock */}
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 flex items-center uppercase tracking-wider mb-4">
                                    <Clock className="h-4 w-4 mr-2" />
                                    Historial de Actividad
                                </h3>
                                <div className="relative pl-4 border-l-2 border-gray-100 space-y-6 ml-2 mt-2">
                                    <div className="relative">
                                        <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-blue-500 ring-4 ring-white shadow-sm"></span>
                                        <p className="text-sm font-semibold text-gray-900">Inicio de sesión exitoso</p>
                                        <p className="text-xs font-medium text-gray-500 mt-0.5">Hoy, 09:30 AM</p>
                                    </div>
                                    <div className="relative">
                                        <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-300 ring-4 ring-white"></span>
                                        <p className="text-sm font-semibold text-gray-700">Actualización de perfil</p>
                                        <p className="text-xs font-medium text-gray-500 mt-0.5">Ayer, 15:45 PM</p>
                                    </div>
                                    <div className="relative">
                                        <span className="absolute -left-[21px] top-1 h-3 w-3 rounded-full bg-gray-300 ring-4 ring-white"></span>
                                        <p className="text-sm font-semibold text-gray-700">Alta de usuario en el sistema</p>
                                        <p className="text-xs font-medium text-gray-500 mt-0.5">12 Sep 2026, 11:00 AM</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* Footer Actions */}
                    <div className="px-6 py-5 border-t border-gray-100 bg-gray-50/80">
                        <button className="w-full justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm border border-gray-300 hover:bg-gray-50 transition-colors">
                            Enviar recordatorio de contraseña
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
