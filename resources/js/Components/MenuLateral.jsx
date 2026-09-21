import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { MAPA_DOMINIOS } from '../config/mapaModulos';

export default function MenuLateral({ user, userPermissions = [] }) {
    const { url } = usePage();

    // Comprueba si el usuario tiene el permiso del dominio (ej: "ver_usuarios")
    const hasPermission = (domain) => {
        return userPermissions.includes(`ver_${domain}`); 
    };

    // Estructura lógica para el Sidebar (Agrupando dominios bajo secciones)
    const sidebarStructure = [
        {
            seccion: 'Gestión Operativa',
            dominios: ['admision', 'clientes', 'servicios']
        },
        {
            seccion: 'Seguridad y Accesos',
            dominios: ['modulos', 'perfiles', 'usuarios']
        }
    ];

    return (
        <aside className="w-64 bg-slate-900 text-white min-h-screen flex flex-col shadow-2xl sticky top-0">
            {/* Header del Sidebar */}
            <div className="p-6 border-b border-slate-800">
                <h2 className="text-xl font-bold tracking-tight text-blue-400">SEJ Consultora</h2>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">Panel Interno</p>
            </div>

            {/* Navegación basada en MAPA_DOMINIOS */}
            <nav className="flex-1 px-4 py-6 overflow-y-auto">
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
                                            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                                                isActive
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
            <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold shadow-lg text-white">
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{user?.name || 'Usuario'}</p>
                        <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
