import Dropdown from '@/Components/Dropdown';
import MenuLateral from '@/Components/MenuLateral';
import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function AuthenticatedLayout({ header, children }) {
    const { auth } = usePage().props;
    const { url } = usePage();
    const user = auth.user;

    // Obtenemos los permisos desde las props
    const permissionsObj = auth.permissions || {};

    // Adaptamos los permisos para el MenuLateral que espera un array con el formato 'ver_dominio'
    const userPermissionsList = Object.keys(permissionsObj)
        .filter(key => key.endsWith('_ver') && permissionsObj[key])
        .map(key => `ver_${key.replace('_ver', '')}`);

    const [menuAbierto, setMenuAbierto] = useState(false);
    const cerrarMenu = () => setMenuAbierto(false);

    useEffect(() => {
        setMenuAbierto(false);
    }, [url]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setMenuAbierto(false);
        };
        const handleResize = () => {
            if (window.innerWidth >= 1024) setMenuAbierto(false);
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
            {/* Backdrop móvil y tablet */}
            <div
                aria-hidden="true"
                onClick={cerrarMenu}
                className={`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
                    menuAbierto ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />

            {/* Menú Lateral (Sidebar) */}
            <MenuLateral
                open={menuAbierto}
                onClose={cerrarMenu}
                user={user}
                userPermissions={userPermissionsList}
            />

            {/* Área Principal */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Navbar Superior */}
                <nav className="border-b border-gray-200 bg-white shadow-sm z-20 shrink-0">
                    <div className="px-3.5 sm:px-6">
                        <div className="flex h-16 justify-between items-center gap-3">
                            {/* Lado izquierdo: Hamburguesa + Header */}
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                <button
                                    type="button"
                                    onClick={() => setMenuAbierto((prev) => !prev)}
                                    aria-label={menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
                                    aria-expanded={menuAbierto}
                                    className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200/90 bg-white text-slate-700 hover:bg-slate-100 hover:text-slate-950 active:scale-95 transition-all shadow-2xs shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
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

                                {header && (
                                    <div className="min-w-0 truncate">
                                        {header}
                                    </div>
                                )}
                            </div>

                            {/* Acciones derecha */}
                            <div className="flex items-center gap-2 shrink-0">
                                <Link
                                    href="/"
                                    className="flex sm:hidden items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors shadow-2xs whitespace-nowrap"
                                >
                                    Ir al sitio
                                </Link>

                                <div className="hidden sm:flex sm:items-center">
                                    <div className="relative ms-3">
                                        <Dropdown>
                                            <Dropdown.Trigger>
                                                <span className="inline-flex rounded-md">
                                                    <button
                                                        type="button"
                                                        className="inline-flex items-center rounded-md border border-transparent bg-white px-3 py-2 text-sm font-medium leading-4 text-gray-500 transition duration-150 ease-in-out hover:text-gray-700 focus:outline-none"
                                                    >
                                                        {user.name}

                                                        <svg
                                                            className="-me-0.5 ms-2 h-4 w-4"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            viewBox="0 0 20 20"
                                                            fill="currentColor"
                                                        >
                                                            <path
                                                                fillRule="evenodd"
                                                                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                                                clipRule="evenodd"
                                                            />
                                                        </svg>
                                                    </button>
                                                </span>
                                            </Dropdown.Trigger>

                                            <Dropdown.Content>
                                                <Dropdown.Link
                                                    href={route('profile.edit')}
                                                >
                                                    Mi cuenta
                                                </Dropdown.Link>
                                                <Dropdown.Link
                                                    href={route('logout')}
                                                    method="post"
                                                    as="button"
                                                >
                                                    Cerrar sesión
                                                </Dropdown.Link>
                                            </Dropdown.Content>
                                        </Dropdown>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Contenido de la Página */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden p-3.5 sm:p-6 lg:p-8">
                    <div key={url} className="animate-fade-in-up">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
