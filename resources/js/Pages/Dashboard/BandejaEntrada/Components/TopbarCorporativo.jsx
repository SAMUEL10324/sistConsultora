import React from 'react';
import { Search, Bell, ChevronDown, Menu, Home } from 'lucide-react';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';

export default function TopbarCorporativo({ 
    user = { name: 'Elena Rivera', role: 'Administradora' },
    onOpenMobileMenu = () => {} 
}) {
    return (
        <header className="h-16 bg-white border-b border-gray-200/80 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 shadow-[0_1px_3px_rgba(0,0,0,0.03)]">
            {/* Izquierda: Botón hamburguesa móvil y Breadcrumbs */}
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={onOpenMobileMenu}
                    className="p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 lg:hidden"
                    aria-label="Abrir menú"
                >
                    <Menu className="w-5 h-5" />
                </button>

                <nav className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 font-medium">
                    <div className="flex items-center gap-1.5 hover:text-gray-700 cursor-pointer">
                        <Home className="w-3.5 h-3.5 text-gray-400" />
                        <span>Dashboard</span>
                    </div>
                    <span className="text-gray-300">›</span>
                    <span className="text-gray-900 font-semibold">Bandeja de Solicitudes</span>
                </nav>
            </div>

            {/* Derecha: Buscador superior, Notificaciones y Perfil */}
            <div className="flex items-center gap-3 sm:gap-5">
                {/* Campo de búsqueda superior */}
                <div className="hidden md:flex items-center gap-1.5 w-56 lg:w-72">
                    <div className="relative flex-1">
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder="Buscar..."
                            className="w-full pl-9 pr-3 py-1.5 text-xs bg-gray-50/80 border border-gray-200 rounded-lg placeholder-gray-400 text-gray-700 focus:outline-none focus:bg-white focus:border-blue-500 transition-colors"
                        />
                    </div>
                    <IconoAyuda text="Búsqueda rápida de solicitudes y expedientes." position="bottom" />
                </div>

                {/* Notificación con punto rojo */}
                <div className="relative">
                    <Tooltip text="Ver notificaciones recientes." position="bottom">
                        <button
                            type="button"
                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors relative"
                            aria-label="Notificaciones"
                        >
                            <Bell className="w-4 h-4 text-gray-600" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
                        </button>
                    </Tooltip>
                </div>

                {/* Perfil del Usuario */}
                <div className="flex items-center gap-2.5 pl-2 sm:pl-4 border-l border-gray-200 cursor-pointer group">
                    <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-800 ring-2 ring-gray-100 shrink-0">
                        <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150"
                            alt={user?.name || 'Elena Rivera'}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                // Fallback si no hay conexión externa
                                e.target.onerror = null;
                                e.target.parentElement.innerHTML = `<div class="w-full h-full bg-slate-900 text-amber-400 flex items-center justify-center text-xs font-bold">ER</div>`;
                            }}
                        />
                    </div>
                    <div className="hidden sm:block text-left leading-tight">
                        <p className="text-xs font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                            {user?.name || 'Elena Rivera'}
                        </p>
                        <p className="text-[11px] text-gray-500">
                            {user?.role || 'Administradora'}
                        </p>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600 transition-transform" />
                </div>
            </div>
        </header>
    );
}
