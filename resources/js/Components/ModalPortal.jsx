import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

/**
 * ModalPortal
 * Renderiza el modal directamente en `document.body` utilizando React Portals.
 * Esto evita que transformaciones CSS (como animaciones de cambio de página),
 * overflow o márgenes del layout atrapen el backdrop o afecten el centrado.
 * Además bloquea el scroll de la página de fondo mientras el modal esté abierto.
 */
export default function ModalPortal({ children, isOpen = true }) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, [isOpen]);

    if (!isOpen || !mounted || typeof document === 'undefined') {
        return null;
    }

    return createPortal(children, document.body);
}
