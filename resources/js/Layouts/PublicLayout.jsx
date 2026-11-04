import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import '../../css/public.css';

export default function PublicLayout({ children, auth }) {
    const { url } = usePage();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isActive = (path) => {
        if (path === '/' && url === '/') return true;
        if (path !== '/' && url.startsWith(path)) return true;
        return false;
    };

    return (
        <div className="min-h-screen bg-sej-surface font-sans text-gray-600 flex flex-col antialiased selection:bg-sej-accent selection:text-white">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 transition-all">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo Institucional */}
                        <Link href="/" className="flex items-center gap-3 group">
                            <div className="w-10 h-10 rounded-xl bg-sej-primary flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                                <svg className="w-5 h-5 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l9-4 9 4v6c0 5.523-4.477 10-9 10S3 17.523 3 12V6z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4" />
                                </svg>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-extrabold text-2xl tracking-tight text-sej-primary leading-none">
                                    SEJ <span className="font-semibold text-gray-700 text-lg">consultora</span>
                                </span>
                                <span className="text-[10px] tracking-wider uppercase text-gray-600 font-semibold mt-0.5">
                                    Seguridad Económica y Jurídica
                                </span>
                            </div>
                        </Link>
                        
                        {/* Nav Links Desktop */}
                        <nav className="hidden md:flex items-center space-x-8">
                            <Link 
                                href="/" 
                                className={`text-sm font-medium transition-colors ${
                                    isActive('/') ? 'text-sej-primary font-bold border-b-2 border-sej-accent pb-1' : 'text-gray-600 hover:text-sej-primary'
                                }`}
                            >
                                Inicio
                            </Link>
                            <Link 
                                href="/servicios" 
                                className={`text-sm font-medium transition-colors ${
                                    isActive('/servicios') || isActive('/services') ? 'text-sej-primary font-bold border-b-2 border-sej-accent pb-1' : 'text-gray-600 hover:text-sej-primary'
                                }`}
                            >
                                Servicios y Profesionales
                            </Link>
                            <Link 
                                href="/nosotros" 
                                className={`text-sm font-medium transition-colors ${
                                    isActive('/nosotros') || isActive('/about') ? 'text-sej-primary font-bold border-b-2 border-sej-accent pb-1' : 'text-gray-600 hover:text-sej-primary'
                                }`}
                            >
                                Quiénes Somos
                            </Link>
                            <Link 
                                href="/contacto" 
                                className={`text-sm font-medium transition-colors ${
                                    isActive('/contacto') || isActive('/contact') ? 'text-sej-primary font-bold border-b-2 border-sej-accent pb-1' : 'text-gray-600 hover:text-sej-primary'
                                }`}
                            >
                                Contacto y Sedes
                            </Link>
                        </nav>

                        {/* CTA / Auth Links */}
                        <div className="hidden lg:flex items-center space-x-4">
                            {auth?.user ? (
                                <Link 
                                    href={route('dashboard')} 
                                    className="text-sm text-sej-primary font-semibold hover:text-sej-highlight transition inline-flex items-center gap-1.5"
                                >
                                    Ir al Panel Interno
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </Link>
                            ) : (
                                <>
                                    <Link 
                                        href="/contacto" 
                                        className="text-sm font-medium text-sej-primary border border-sej-primary/20 hover:border-sej-primary px-4 py-2 rounded-lg transition-colors"
                                    >
                                        Consulta Gratuita
                                    </Link>
                                    <Link 
                                        href="/servicios" 
                                        className="text-sm font-medium bg-sej-primary text-white hover:bg-opacity-95 px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all"
                                    >
                                        Servicios
                                    </Link>
                                    <Link 
                                        href={route('login')} 
                                        className="text-xs font-semibold text-gray-600 hover:text-sej-primary transition"
                                        title="Acceso restringido para socios y consultores"
                                    >
                                        Acceso Socios
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <div className="flex md:hidden items-center">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                type="button"
                                className="inline-flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-sej-primary hover:bg-gray-100 transition"
                                aria-label="Abrir menú"
                            >
                                {mobileMenuOpen ? (
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Dropdown */}
                {mobileMenuOpen && (
                    <div className="md:hidden border-b border-gray-200 bg-white px-4 pt-2 pb-6 space-y-3 shadow-lg">
                        <Link 
                            href="/" 
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-base font-medium text-gray-700 hover:text-sej-primary"
                        >
                            Inicio
                        </Link>
                        <Link 
                            href="/servicios" 
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-base font-medium text-gray-700 hover:text-sej-primary"
                        >
                            Servicios y Profesionales
                        </Link>
                        <Link 
                            href="/nosotros" 
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-base font-medium text-gray-700 hover:text-sej-primary"
                        >
                            Quiénes Somos
                        </Link>
                        <Link 
                            href="/contacto" 
                            onClick={() => setMobileMenuOpen(false)}
                            className="block py-2 text-base font-medium text-gray-700 hover:text-sej-primary"
                        >
                            Contacto y Sedes
                        </Link>
                        <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
                            <Link 
                                href="/contacto" 
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full text-center py-2.5 rounded-lg border border-sej-primary text-sej-primary font-medium"
                            >
                                Consulta Gratuita
                            </Link>
                            <Link 
                                href={route('login')} 
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-full text-center py-2.5 rounded-lg bg-gray-100 text-gray-700 font-medium"
                            >
                                Acceso Socios
                            </Link>
                        </div>
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer Corporativo (Fiel al PDF) */}
            <footer className="bg-sej-primary text-gray-300 pt-16 pb-12 border-t border-sej-primary/40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Columna 1: Identidad Institucional */}
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-white">
                                <svg className="w-5 h-5 text-sej-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l9-4 9 4v6c0 5.523-4.477 10-9 10S3 17.523 3 12V6z" />
                                </svg>
                            </div>
                            <span className="font-extrabold text-xl tracking-tight text-white">SEJ consultora</span>
                        </div>
                        <p className="text-sm text-gray-300 leading-relaxed mb-6">
                            Seguridad Económica y Jurídica. Consultoría de alto nivel para empresas y particulares.
                        </p>
                        {/* Redes */}
                        <div className="flex space-x-4">
                            <a href="#linkedin" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-sej-accent transition-colors" aria-label="LinkedIn">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                            </a>
                            <a href="#twitter" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-sej-accent transition-colors" aria-label="Twitter">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                            </a>
                        </div>
                    </div>
                    
                    {/* Columna 2: Navegación */}
                    <div>
                        <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5 border-l-2 border-sej-accent pl-3">
                            Navegación
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/" className="hover:text-white transition-colors">Inicio</Link></li>
                            <li><Link href="/nosotros" className="hover:text-white transition-colors">Quiénes Somos</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition-colors">Servicios y Profesionales</Link></li>
                            <li><Link href="/contacto" className="hover:text-white transition-colors">Contacto y Sedes</Link></li>
                        </ul>
                    </div>

                    {/* Columna 3: Especialidades */}
                    <div>
                        <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5 border-l-2 border-sej-accent pl-3">
                            Especialidades
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="/servicios" className="hover:text-white transition-colors">Derecho Mercantil</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition-colors">Auditoría Económica</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition-colors">Seguridad Jurídica</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition-colors">Consultoría Estratégica</Link></li>
                        </ul>
                    </div>

                    {/* Columna 4: Contacto Institucional */}
                    <div>
                        <h4 className="text-white font-semibold text-sm tracking-wider uppercase mb-5 border-l-2 border-sej-accent pl-3">
                            Contacto
                        </h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-sej-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <span className="text-gray-300">info@sejconsultora.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-sej-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <span className="text-gray-300">+54 370 443 8900</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-sej-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span className="text-gray-300">Formosa &bull; Chaco &bull; Santiago del Estero, Argentina</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-300 gap-4">
                    <p>&copy; {new Date().getFullYear()} SEJ Consultora. Todos los derechos reservados. Seguridad Económica y Jurídica.</p>
                    <div className="flex gap-6">
                        <Link href="/contacto" className="hover:text-white transition">Privacidad</Link>
                        <Link href="/contacto" className="hover:text-white transition">Términos Legales</Link>
                        <Link href="/nosotros" className="hover:text-white transition">Código Ético</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
