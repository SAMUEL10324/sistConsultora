import React, { useState, useRef, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { MAPA_DOMINIOS } from '../config/mapaModulos';
import { User, Globe, LogOut, ChevronUp, X } from 'lucide-react';

export default function MenuLateral({ user, userPermissions = [], open = false, onClose = () => {} }) {
    const { url } = usePage();

    // Comprueba si el usuario tiene el permiso del dominio (ej: "ver_usuarios")
    const hasPermission = (domain) => {
        return userPermissions.includes(`ver_${domain}`);
    };

    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);

    // Cerrar popover de usuario cuando se cierra el drawer móvil
    useEffect(() => {
        if (!open) {
            setIsUserMenuOpen(false);
        }
    }, [open]);

    // Cerrar menú si se hace click fuera
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setIsUserMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Estructura lógica para el Sidebar (Agrupando dominios bajo secciones)
    const sidebarStructure = [
        {
            seccion: 'Gestión Operativa',
            dominios: ['admision', 'clientes', 'servicios', 'sedes', 'areas', 'profesionales_perfil']
        },
        {
            seccion: 'Seguridad y Accesos',
            dominios: ['perfiles', 'usuarios']
        }
    ];

    return (
        <aside
            aria-label="Menú lateral de módulos"
            className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-slate-900 text-white h-screen supports-[height:100dvh]:h-[100dvh] max-h-screen supports-[height:100dvh]:max-h-[100dvh] flex flex-col shadow-2xl transform transition-transform duration-300 ease-in-out lg:static lg:z-30 lg:w-64 lg:max-w-none lg:translate-x-0 lg:shrink-0 lg:self-start ${
                open ? 'translate-x-0' : '-translate-x-full'
            }`}
        >
            {/* Header del Sidebar */}
            <div className="relative py-4 px-6 border-b border-slate-800 shrink-0 flex items-center justify-center">
                <img
                    src="/images/logo-sej.png"
                    alt="SEJ Consultora"
                    className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full object-cover shadow-lg"
                />
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar menú lateral"
                    className="lg:hidden absolute right-3 top-3 w-9 h-9 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/90 active:scale-95 flex items-center justify-center transition-all focus:outline-none focus:ring-2 focus:ring-blue-500/40"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Navegación basada en MAPA_DOMINIOS */}
            <nav className="flex-1 px-4 py-5 sm:py-6 overflow-y-auto custom-scrollbar">
                {sidebarStructure.map((grupo) => {
                    // Filtramos los dominios que el usuario sí puede ver en esta sección
                    const dominiosPermitidos = grupo.dominios.filter(dominio => hasPermission(dominio));

                    // Si no tiene permisos para ningún dominio de esta sección, no la renderizamos
                    if (dominiosPermitidos.length === 0) return null;

                    return (
                        <div key={grupo.seccion} className="mb-6">
                            {/* Título de la Sección */}
                            <h3 className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                                {grupo.seccion}
                            </h3>

                            {/* Renderizado de los Ítems (Mapeo) */}
                            <div className="space-y-1">
                                {dominiosPermitidos.map((dominioCode) => {
                                    // Buscamos los datos visuales en nuestro Mapper
                                    const moduloInfo = MAPA_DOMINIOS[dominioCode];

                                    // Prevención de errores si un dominio no existe en el mapper
                                    if (!moduloInfo) return null;

                                    const isActive = url.startsWith(moduloInfo.ruta);

                                    return (
                                        <Link
                                            key={dominioCode}
                                            href={moduloInfo.ruta}
                                            onClick={() => onClose?.()}
                                            className={`flex items-center gap-3 px-3 py-2.5 lg:py-2 rounded-lg transition-all duration-200 ${isActive
                                                ? 'bg-blue-600/15 text-blue-400 font-medium'
                                                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                                }`}
                                        >
                                            {/* Renderizado de SVG Crudo pasándole las props de Tailwind */}
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                strokeWidth={1.5}
                                                stroke="currentColor"
                                                className="w-5 h-5 shrink-0"
                                                dangerouslySetInnerHTML={{ __html: moduloInfo.icono }}
                                            />
                                            <span className="text-sm leading-snug">{moduloInfo.label}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </nav>

            {/* Footer de Usuario */}
            <div className="p-4 border-t border-slate-800 bg-slate-900/50 relative shrink-0" ref={userMenuRef}>

                {/* Menú Desplegable (Popover) */}
                {isUserMenuOpen && (
                    <div className="absolute bottom-full left-4 right-4 mb-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                        <div className="px-4 py-3 border-b border-gray-100">
                            <p className="text-sm font-semibold text-gray-900 truncate">
                                {user?.email}
                            </p>
                        </div>
                        <div className="py-1">
                            <Link
                                href="/profile"
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                onClick={() => {
                                    setIsUserMenuOpen(false);
                                    onClose?.();
                                }}
                            >
                                <User className="w-4 h-4 text-gray-500" />
                                Mi cuenta
                            </Link>
                            <Link
                                href="/"
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                onClick={() => {
                                    setIsUserMenuOpen(false);
                                    onClose?.();
                                }}
                            >
                                <Globe className="w-4 h-4 text-gray-500" />
                                Ir al sitio
                            </Link>
                        </div>
                        <div className="border-t border-gray-100 py-1">
                            <Link
                                href={route('logout')}
                                method="post"
                                as="button"
                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors text-left"
                            >
                                <LogOut className="w-4 h-4" />
                                Cerrar sesión
                            </Link>
                        </div>
                    </div>
                )}

                {/* Botón de Perfil */}
                <button
                    type="button"
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="w-full flex items-center gap-3 p-2 -m-2 rounded-xl hover:bg-slate-800/80 transition-colors focus:outline-none"
                >
                    {user?.foto_perfil_url ? (
                        <img
                            src={user.foto_perfil_url}
                            alt={user?.name || 'Usuario'}
                            className="w-9 h-9 rounded-full object-cover border border-slate-700 shadow-lg shrink-0"
                        />
                    ) : (
                        <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold shadow-lg text-white shrink-0">
                            {user?.name?.charAt(0) || 'U'}
                        </div>
                    )}
                    <div className="flex-1 min-w-0 text-left">
                        <p className="text-sm font-medium text-white truncate">{user?.name || 'Usuario'}</p>
                        <p className="text-xs text-slate-400 truncate">
                            {user?.perfiles?.length > 0
                                ? user.perfiles.map(p => p.nombre).join(', ')
                                : 'Sin perfil'}
                        </p>
                    </div>
                    <ChevronUp className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>
            </div>
        </aside>
    );
}
