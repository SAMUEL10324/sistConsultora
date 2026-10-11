import React, { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import MenuLateral from '@/Components/MenuLateral';
import ToastMensaje from '@/Components/ToastMensaje';
import { useToast } from '@/composables/useToast';

export default function DashboardLayout({ children, titulo = '', migas = '' }) {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const { estado, ocultarToast } = useToast();
    const { auth } = usePage().props;
    const { url } = usePage();
    const user = auth?.user;
    const permissionsObj = auth?.permissions || {};
    
    // Adaptamos los permisos igual que en AuthenticatedLayout
    const userPermissionsList = Object.keys(permissionsObj)
        .filter(key => key.endsWith('_ver') && permissionsObj[key])
        .map(key => `ver_${key.replace('_ver', '')}`);

    const cerrarMenu = () => setMenuAbierto(false);

    return (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
            {/* Sidebar Overlay para móviles */}
            <div
                className={`sidebar-overlay ${menuAbierto ? 'open' : ''}`}
                onClick={cerrarMenu}
            />

            <MenuLateral 
                open={menuAbierto} 
                user={user} 
                userPermissions={userPermissionsList} 
            />

            <div className="flex-1 flex flex-col min-w-0">
                <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 shadow-sm z-10 relative">
                    <div className="flex items-center gap-4">
                        {/* Hamburger (Solo visible en móviles por el CSS) */}
                        <button
                            className={`topbar-hamburger ${menuAbierto ? 'open' : ''}`}
                            onClick={() => setMenuAbierto(!menuAbierto)}
                            aria-label="Abrir menú"
                        >
                            <span className="ham-bar" />
                            <span className="ham-bar" />
                            <span className="ham-bar" />
                        </button>

                        <div>
                            <h1 className="text-xl font-bold text-slate-900 tracking-tight">{titulo}</h1>
                            {migas && <div className="text-xs text-slate-500 font-medium mt-0.5">{migas}</div>}
                        </div>
                    </div>

                    <div className="flex items-center">
                        <Link href="/" className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                            <svg 
                                width="16" 
                                height="16" 
                                viewBox="0 0 24 24" 
                                fill="none"
                                stroke="currentColor" 
                                strokeWidth="2"
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                            >
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            Ir al sitio
                        </Link>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6">
                    <div className="panel-page-wrap">
                        <div key={url} className="animate-fade-in-up">
                            {children}
                        </div>
                    </div>
                </main>
            </div>

            <ToastMensaje 
                mostrar={estado.mostrar}
                tipo={estado.tipo}
                titulo={estado.titulo}
                mensaje={estado.mensaje}
                onCerrar={ocultarToast}
            />
        </div>
    );
}
