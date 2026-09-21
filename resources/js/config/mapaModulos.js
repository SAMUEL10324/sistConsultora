/**
 * mapaModulos.js - SEJ Consultora
 * Mapa de dominios del sistema. Asocia el dominio con su ruta, título e ícono (SVG stroke).
 */

export const MAPA_DOMINIOS = {
    // ---- Seguridad y Accesos ----
    modulos: {
        label: 'Módulos del Sistema',
        ruta: '/admin/modulos',
        // Ícono de cuadrados (módulos)
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />',
    },
    perfiles: {
        label: 'Perfiles y Permisos',
        ruta: '/admin/perfiles',
        // Ícono de escudo con check
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />',
    },
    usuarios: {
        label: 'Gestión de Usuarios',
        ruta: '/admin/usuarios',
        // Ícono de grupo de usuarios
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />',
    },

    // ---- Admisión y Clientes ----
    admision: {
        label: 'Admisión y Solicitudes',
        ruta: '/dashboard/admision',
        // Ícono de bandeja de entrada / embudo
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 3h6m-7 4h8m-9 4h10m-2.18 4H5.82a2 2 0 0 1-1.926-1.464L3.064 12.33A2 2 0 0 1 5 9.87h14a2 2 0 0 1 1.936 2.46l-.83 3.196A2 2 0 0 1 18.18 17H15m-3 0v4m0 0-3-3m3 3 3-3" />',
    },
    clientes: {
        label: 'Cartera de Clientes',
        ruta: '/dashboard/clientes',
        // Ícono de portafolio / maletín
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M20.25 14.15v4.25c0 1.094-.896 1.983-2 1.983h-12.5c-1.104 0-2-.889-2-1.983v-4.25m16.5 0a2.18 2.18 0 0 0 .75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 0 0-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0 1 12 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 0 1-.673-.38m0 0A2.18 2.18 0 0 1 3 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 0 1 3.413-.387m7.5 0V5.25A2.25 2.25 0 0 0 13.5 3h-3a2.25 2.25 0 0 0-2.25 2.25v.894m7.5 0a48.667 48.667 0 0 0-7.5 0M12 12.75h.008v.008H12v-.008Z" />',
    },

    // ---- Servicios y Honorarios ----
    servicios: {
        label: 'Servicios y Honorarios',
        ruta: '/dashboard/servicios',
        // Ícono de moneda/billete
        icono: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />',
    }
};

export const SECCIONES_MENU = [
    'Seguridad y Accesos',
    'Gestión Operativa',
];
