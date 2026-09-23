import { useState, useEffect } from 'react';

// Estado global fuera del hook para mantener la persistencia
// al igual que el "reactive" fuera de la función en Vue.
let estadoGlobal = {
    mostrar: false,
    tipo: 'exito',   // exito | error | info
    titulo: '',
    mensaje: '',
};

let timeoutId = null;
const listeners = new Set(); // Para notificar a los componentes React que usan el hook

const notifyListeners = () => {
    listeners.forEach((listener) => listener(estadoGlobal));
};

export const mostrarToast = (tipo, titulo, mensaje, duracion = 4000) => {
    estadoGlobal = {
        ...estadoGlobal,
        tipo,
        titulo,
        mensaje,
        mostrar: true,
    };
    notifyListeners();

    if (timeoutId) clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
        ocultarToast();
    }, duracion);
};

export const ocultarToast = () => {
    estadoGlobal = { ...estadoGlobal, mostrar: false };
    notifyListeners();
    if (timeoutId) clearTimeout(timeoutId);
};

// Atajos
export const toastExito = (mensaje, titulo = 'Listo') => mostrarToast('exito', titulo, mensaje);
export const toastError = (mensaje, titulo = 'Error') => mostrarToast('error', titulo, mensaje);
export const toastInfo  = (mensaje, titulo = 'Info')  => mostrarToast('info', titulo, mensaje);

export function useToast() {
    const [estado, setEstado] = useState(estadoGlobal);

    useEffect(() => {
        // Suscribirse a los cambios cuando el componente se monta
        listeners.add(setEstado);
        
        // Limpiar la suscripción cuando el componente se desmonta
        return () => {
            listeners.delete(setEstado);
        };
    }, []);

    return {
        estado,
        mostrarToast,
        ocultarToast,
        toastExito,
        toastError,
        toastInfo,
    };
}
