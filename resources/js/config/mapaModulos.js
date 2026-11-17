/**
 * mapaModulos.js - SEJ Consultora
 * Mapa de dominios del sistema. Asocia el dominio con su ruta, título e ícono (SVG stroke).
 */

export const MAPA_DOMINIOS = {
    // ---- Seguridad y Accesos ----
    perfiles: {
        label: 'Perfiles',
        ruta: '/admin/seguridad/perfiles', // <-- AGREGADO: /seguridad
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />'
    },
    usuarios: {
        label: 'Usuarios',
        ruta: '/admin/usuarios', // <-- Este ESTÁ PERFECTO, por eso te cargaba
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />'
    },

    // ---- Admisión y Clientes ----
    admision: {
        label: 'Bandeja de Solicitudes',
        ruta: '/dashboard/admision',
        // Ícono de bandeja de entrada / embudo
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 3h6m-7 4h8m-9 4h10m-2.18 4H5.82a2 2 0 0 1-1.926-1.464L3.064 12.33A2 2 0 0 1 5 9.87h14a2 2 0 0 1 1.936 2.46l-.83 3.196A2 2 0 0 1 18.18 17H15m-3 0v4m0 0-3-3m3 3 3-3" />',
    },
    clientes: {
        label: 'Clientes',
        ruta: '/dashboard/clientes',
        // Ícono de portafolio / maletín
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.25c0 1.094-.896 1.983-2 1.983h-12.5c-1.104 0-2-.889-2-1.983v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />',
    },

    // ---- Servicios y Honorarios ----
    servicios: {
        label: 'Servicios',
        ruta: '/dashboard/servicios',
        // Ícono de moneda/billete
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />',
    },

    // ---- Gestión de Sedes Provinciales ----
    sedes: {
        label: 'Sedes',
        ruta: '/dashboard/sedes',
        // Ícono de edificio
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />'
    },

    // ---- Gestión de Áreas Técnicas (RF-9) ----
    areas: {
        label: 'Áreas',
        ruta: '/dashboard/areas',
        // Ícono de capas (Layers)
        icono: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 16.5l6 4.5 6-4.5M6 12l6 4.5 6-4.5M12 3l-6 4.5 6 4.5 6-4.5L12 3z" />',
    },

    // ---- Mi Perfil Profesional (RF-13.1) ----
    profesionales_perfil: {
        label: 'Mi Perfil Profesional',
        ruta: '/dashboard/profesionales/perfil',
        // Ícono de perfil / credencial
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />',
    },
};

export const SECCIONES_MENU = [
    'Seguridad y Accesos',
    'Gestión Operativa',
];
