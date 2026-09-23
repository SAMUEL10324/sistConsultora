import React from 'react';
import { createPortal } from 'react-dom';

export default function ToastMensaje({
    mostrar = false,
    tipo = 'exito', // exito | error | info
    titulo = '',
    mensaje = '',
    onCerrar
}) {
    if (!mostrar) return null;

    const toastContent = (
        <div className={`toast ${tipo}`}>
            <div className="toast-icon">
                {tipo === 'exito' && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 6 9 17l-5-5"/>
                    </svg>
                )}

                {tipo === 'error' && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9"/>
                        <path d="M15 9 9 15"/>
                        <path d="M9 9l6 6"/>
                    </svg>
                )}

                {tipo === 'info' && (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="9"/>
                        <path d="M12 11v5"/>
                        <path d="M12 8h.01"/>
                    </svg>
                )}
            </div>

            <div className="toast-body">
                {titulo && <strong>{titulo}</strong>}
                <span>{mensaje}</span>
            </div>

            <button type="button" className="toast-close" onClick={onCerrar}>
                &times;
            </button>
        </div>
    );

    // Usamos createPortal (el equivalente de React a <Teleport to="body">)
    // Nos aseguramos de estar en el cliente antes de renderizar
    if (typeof window !== 'undefined') {
        return createPortal(toastContent, document.body);
    }

    return null;
}
