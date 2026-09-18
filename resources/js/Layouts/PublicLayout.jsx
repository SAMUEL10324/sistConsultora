import { Link } from '@inertiajs/react';
import '../../css/public.css';

export default function PublicLayout({ children, auth }) {
    return (
        <div className="min-h-screen bg-sej-surface font-sans text-gray-600 flex flex-col">
            {/* Header / Navbar */}
            <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <svg className="w-8 h-8 text-sej-highlight" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                            </svg>
                            <span className="font-extrabold text-2xl tracking-tight text-sej-primary">SEJ consultora</span>
                        </div>
                        
                        {/* Nav Links */}
                        <nav className="hidden md:flex space-x-8">
                            <Link href="/" className="text-gray-500 hover:text-sej-primary font-medium transition">Inicio</Link>
                            <Link href="/servicios" className="text-gray-500 hover:text-sej-primary font-medium transition">Servicios</Link>
                            <Link href="/nosotros" className="text-gray-500 hover:text-sej-primary font-medium transition">Quiénes Somos</Link>
                            <Link href="/contacto" className="text-gray-500 hover:text-sej-primary font-medium transition">Contacto</Link>
                        </nav>

                        {/* CTA / Auth Links */}
                        <div className="flex items-center space-x-4">
                            {auth?.user ? (
                                <Link href={route('dashboard')} className="text-sej-primary font-medium hover:text-sej-highlight transition">
                                    Ir al Panel Interno &rarr;
                                </Link>
                            ) : (
                                <>
                                    <Link href={route('login')} className="text-gray-500 hover:text-sej-primary font-medium transition hidden sm:inline-block">
                                        Acceso Socios
                                    </Link>
                                    <Link href="/contacto" className="btn-outline hidden sm:inline-block px-5 py-2">
                                        Consulta Gratuita
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow">
                {children}
            </main>

            {/* Footer Corporativo */}
            <footer className="bg-sej-primary text-gray-300 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="col-span-1 md:col-span-1">
                        <div className="flex items-center gap-2 mb-6">
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                            </svg>
                            <span className="font-extrabold text-2xl tracking-tight text-white">SEJ consultora</span>
                        </div>
                        <p className="text-sm text-gray-400 mb-6">Seguridad Económica y Jurídica. Consultoría de alto nivel para empresas y particulares.</p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-white transition"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></a>
                            <a href="#" className="text-gray-400 hover:text-white transition"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
                        </div>
                    </div>
                    
                    <div>
                        <h4 className="text-white font-semibold mb-6">Navegación</h4>
                        <ul className="space-y-3">
                            <li><Link href="/" className="hover:text-white transition">Inicio</Link></li>
                            <li><Link href="/nosotros" className="hover:text-white transition">Quiénes Somos</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition">Servicios</Link></li>
                            <li><Link href="/contacto" className="hover:text-white transition">Contacto</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Especialidades</h4>
                        <ul className="space-y-3">
                            <li><Link href="/servicios" className="hover:text-white transition">Derecho Mercantil</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition">Auditoría Económica</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition">Seguridad Jurídica</Link></li>
                            <li><Link href="/servicios" className="hover:text-white transition">Consultoría Estratégica</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-semibold mb-6">Contacto</h4>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-sej-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                <span>info@sejconsultora.com</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-sej-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                <span>+54 900 000 000</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-sej-accent mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span>Formosa, Argentina</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} SEJ Consultora. Todos los derechos reservados. Seguridad Económica y Jurídica.
                </div>
            </footer>
        </div>
    );
}
