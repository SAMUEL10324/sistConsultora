import React, { useEffect, useState } from 'react';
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

    // Cerrar el menú lateral automáticamente al navegar entre rutas
    useEffect(() => {
        setMenuAbierto(false);
    }, [url]);

    // Cerrar con Escape y al redimensionar a escritorio (>= 1024px)
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setMenuAbierto(false);
            }
        };

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setMenuAbierto(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="flex h-screen supports-[height:100dvh]:h-[100dvh] bg-slate-50 overflow-hidden">
            {/* Sidebar Overlay para móviles y tablets (< lg) */}
            <div
                aria-hidden="true"
                className={`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
                    menuAbierto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
                onClick={cerrarMenu}
            />

            <MenuLateral
                open={menuAbierto}
                onClose={cerrarMenu}
                user={user}
                userPermissions={userPermissionsList}
            />

            <div className="flex-1 flex flex-col min-w-0">
                <header className="flex items-center justify-between gap-3 px-3.5 sm:px-6 py-3 sm:py-4 bg-white border-b border-gray-200 shadow-sm z-20 relative shrink-0">
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                        {/* Botón Hamburguesa (Visible en móviles y tablets < lg) */}
                        <button
                            type="button"
                            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-950 active:scale-95 transition-all shadow-2xs shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                            onClick={() => setMenuAbierto((prev) => !prev)}
                            aria-label={menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
                            aria-expanded={menuAbierto}
                        >
                            <span className="relative w-5 h-3.5 flex flex-col justify-between items-center">
                                <span
                                    className={`block h-0.5 w-5 bg-current rounded-full transform transition-all duration-250 ease-in-out ${
                                        menuAbierto ? 'translate-y-1.5 rotate-45' : ''
                                    }`}
                                />
                                <span
                                    className={`block h-0.5 w-5 bg-current rounded-full transition-all duration-200 ease-in-out ${
                                        menuAbierto ? 'opacity-0 scale-x-0' : 'opacity-100'
                                    }`}
                                />
                                <span
                                    className={`block h-0.5 w-5 bg-current rounded-full transform transition-all duration-250 ease-in-out ${
                                        menuAbierto ? '-translate-y-1.5 -rotate-45' : ''
                                    }`}
                                />
                            </span>
                        </button>

                        <div className="min-w-0 flex-1">
                            <h1 className="text-base sm:text-xl font-bold text-slate-900 tracking-tight truncate">
                                {titulo}
                            </h1>
                            {migas && (
                                <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5 truncate">
                                    {migas}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center shrink-0">
                        <Link
                            href="/"
                            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-sm whitespace-nowrap"
                        >
                            <svg
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="shrink-0"
                            >
                                <line x1="19" y1="12" x2="5" y2="12" />
                                <polyline points="12 19 5 12 12 5" />
                            </svg>
                            <span>Ir al sitio</span>
                        </Link>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto overflow-x-hidden p-3.5 sm:p-5 lg:p-6">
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
