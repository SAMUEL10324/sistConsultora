import React from 'react';
import { 
    LayoutDashboard, 
    ShieldCheck, 
    Users, 
    Settings, 
    LogOut, 
    Shield, 
    Inbox,
    FileSpreadsheet,
    X
} from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function SidebarCorporativo({ 
    activeItem = 'bandeja', 
    mobileOpen = false, 
    onCloseMobile = () => {} 
}) {
    const navItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
        { id: 'perfiles', label: 'Administración de Perfiles y Permisos', icon: ShieldCheck, href: '/admin/seguridad/perfiles' },
        { id: 'solicitudes', label: 'Bandeja de Solicitudes', icon: Inbox, href: '#', active: true },
        { id: 'usuarios', label: 'Gestión de Usuarios', icon: Users, href: '/admin/usuarios' },
        { id: 'configuracion', label: 'Configuración del Sistema', icon: Settings, href: '#' },
    ];

    return (
        <>
            {/* Backdrop para pantallas pequeñas */}
            {mobileOpen && (
                <div 
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                    onClick={onCloseMobile}
                />
            )}

            <aside className={`
                fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#0B1527] text-white flex flex-col justify-between transition-transform duration-300 ease-in-out border-r border-slate-800/80
                lg:static lg:translate-x-0
                ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div>
                    {/* Header del Logo */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/80">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-[#d49b28] flex items-center justify-center text-slate-950 shadow-md">
                                <Shield className="w-5 h-5 fill-current" />
                            </div>
                            <div className="leading-tight">
                                <h1 className="text-base font-bold text-white tracking-tight flex items-center gap-1.5">
                                    SEJ Consultora
                                </h1>
                                <span className="text-[11px] text-slate-400 font-medium">CorpAdmin Nexus</span>
                            </div>
                        </div>

                        {/* Botón cerrar en móvil */}
                        <button 
                            type="button" 
                            onClick={onCloseMobile} 
                            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Menú de Navegación */}
                    <nav className="p-4 space-y-1.5">
                        {navItems.map((item) => {
                            const IconComponent = item.icon;
                            const isCurrent = item.id === activeItem || item.active;

                            return (
                                <a
                                    key={item.id}
                                    href={item.href}
                                    className={`
                                        flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group
                                        ${isCurrent 
                                            ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40 font-semibold' 
                                            : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                                        }
                                    `}
                                >
                                    <div className="flex items-center gap-3 truncate">
                                        <IconComponent className={`w-4 h-4 shrink-0 ${isCurrent ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`} />
                                        <span className="truncate">{item.label}</span>
                                    </div>
                                    {isCurrent && (
                                        <span className="text-xs text-blue-200">›</span>
                                    )}
                                </a>
                            );
                        })}
                    </nav>
                </div>

                {/* Footer del Sidebar con botón Cerrar Sesión */}
                <div className="p-4 border-t border-slate-800/80">
                    <form method="POST" action="/logout">
                        <button
                            type="submit"
                            className="w-full flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-xl transition-colors"
                        >
                            <LogOut className="w-4 h-4 shrink-0 text-slate-400" />
                            <span>Cerrar sesión</span>
                        </button>
                    </form>
                </div>
            </aside>
        </>
    );
}
