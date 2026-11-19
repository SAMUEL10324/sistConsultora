import React, { useState, useRef, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { MAPA_DOMINIOS } from '../config/mapaModulos';
import { User, Globe, LogOut, ChevronUp } from 'lucide-react';

export default function MenuLateral({ user, userPermissions = [], open = false }) {
    const { url } = usePage();

    // Comprueba si el usuario tiene el permiso del dominio (ej: "ver_usuarios")
    const hasPermission = (domain) => {
        return userPermissions.includes(`ver_${domain}`);
    };

    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);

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
        <aside className="w-64 bg-slate-900 text-white h-screen max-h-screen flex flex-col shadow-2xl sticky top-0 shrink-0 self-start z-30">
            {/* Header del Sidebar */}
            <div className="py-4 px-6 border-b border-slate-800 shrink-0 flex items-center justify-center">
                <img
                    src="/images/logo-sej.png"
                    alt="SEJ Consultora"
                    className="w-20 h-20 mx-auto rounded-full object-cover shadow-lg"
                />
            </div>

            {/* Navegación basada en MAPA_DOMINIOS */}
            <nav className="flex-1 px-4 py-6 overflow-y-auto custom-scrollbar">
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
                                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${isActive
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
                                            <span className="text-sm">{moduloInfo.label}</span>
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
                                onClick={() => setIsUserMenuOpen(false)}
                            >
                                <User className="w-4 h-4 text-gray-500" />
                                Mi cuenta
                            </Link>
                            <Link
                                href="/"
                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                onClick={() => setIsUserMenuOpen(false)}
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
                    <ChevronUp className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`} />
                </button>
            </div>
        </aside>
    );
}
