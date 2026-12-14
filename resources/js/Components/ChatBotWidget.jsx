import React, { useState, useRef, useEffect } from 'react';
import { Link } from '@inertiajs/react';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import {
    MessageSquare,
    Send,
    X,
    RotateCcw,
    Sparkles,
    ArrowUpRight,
} from 'lucide-react';

const SALUDO_INICIAL = {
    id: 'welcome',
    role: 'model',
    text: 'Bienvenido a SEJ Consultora. Soy su asistente virtual en Seguridad Económica y Jurídica. ¿En qué área puedo orientarle hoy?',
};

const PREGUNTAS_FRECUENTES = [
    '¿Qué servicios ofrecen?',
    '¿Cómo solicito asesoramiento?',
    '¿Atienden a empresas y particulares?',
    'Horarios y modalidades de atención',
];

export default function ChatBotWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([SALUDO_INICIAL]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading, isOpen]);

    useEffect(() => {
        if (isOpen) {
            const timer = setTimeout(() => {
                inputRef.current?.focus();
            }, 200);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    const enviarMensaje = async (textoConsulta) => {
        const textoLimpio = (textoConsulta ?? input).trim();
        if (!textoLimpio || isLoading) return;

        const nuevoMensajeUsuario = {
            id: `user-${Date.now()}`,
            role: 'user',
            text: textoLimpio,
        };

        const historialParaApi = messages
            .filter((m) => m.id !== 'welcome')
            .slice(-6)
            .map((m) => ({
                role: m.role,
                text: m.text,
            }));

        setMessages((prev) => [...prev, nuevoMensajeUsuario]);
        setInput('');
        setIsLoading(true);

        try {
            let replyText = '';

            if (window.axios) {
                const response = await window.axios.post('/asistente-chat', {
                    message: textoLimpio,
                    history: historialParaApi,
                });
                replyText = response.data?.reply;
            } else {
                const csrfToken = document
                    .querySelector('meta[name="csrf-token"]')
                    ?.getAttribute('content');

                const res = await fetch('/asistente-chat', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Accept: 'application/json',
                        ...(csrfToken ? { 'X-CSRF-TOKEN': csrfToken } : {}),
                    },
                    body: JSON.stringify({
                        message: textoLimpio,
                        history: historialParaApi,
                    }),
                });
                const data = await res.json();
                replyText = data?.reply;
            }

            setMessages((prev) => [
                ...prev,
                {
                    id: `model-${Date.now()}`,
                    role: 'model',
                    text:
                        replyText ||
                        'Gracias por su consulta. Le invitamos a visitar la sección «Contacto y Sedes» para que un profesional senior analice su caso.',
                },
            ]);
        } catch {
            setMessages((prev) => [
                ...prev,
                {
                    id: `model-${Date.now()}`,
                    role: 'model',
                    text: 'En este momento puede dejarnos su requerimiento directamente en la sección «Contacto y Sedes» para que un consultor especializado se comunique con usted.',
                },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        enviarMensaje(input);
    };

    const limpiarConversacion = () => {
        setMessages([SALUDO_INICIAL]);
        setInput('');
    };

    const mostrarSugerencias = messages.length <= 1 && !isLoading;

    return (
        <>
            {/* Ventana Flotante del Asistente */}
            <div
                aria-hidden={!isOpen}
                className={`fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 rounded-2xl shadow-2xl border border-slate-200 bg-white overflow-hidden transition-all duration-300 ease-out origin-bottom-right ${
                    isOpen
                        ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto visible'
                        : 'opacity-0 translate-y-4 scale-95 pointer-events-none invisible'
                }`}
            >
                {/* Cabecera Institucional */}
                <div className="bg-[#0B192C] px-4 py-3.5 flex items-center justify-between border-b border-amber-400/25">
                    <div className="flex items-center gap-3">
                        <div className="relative shrink-0">
                            <img
                                src="/images/logo-sej.png"
                                alt="SEJ Consultora"
                                className="w-9 h-9 rounded-full object-cover border border-amber-400/50 shadow-sm"
                            />
                            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0B192C]" />
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5">
                                <h3 className="text-sm font-extrabold text-white tracking-tight leading-none">
                                    Asistente SEJ
                                </h3>
                                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            </div>
                            <p className="text-[11px] text-slate-300 font-medium mt-1 flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                <span>En línea • IA Consultiva</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-1">
                        <button
                            type="button"
                            onClick={limpiarConversacion}
                            title="Reiniciar conversación"
                            aria-label="Reiniciar conversación"
                            className="p-2 rounded-xl text-slate-300 hover:text-amber-300 hover:bg-white/10 transition-colors cursor-pointer"
                        >
                            <RotateCcw className="w-4 h-4" />
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            title="Cerrar asistente"
                            aria-label="Cerrar asistente"
                            className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Cuerpo de Mensajes */}
                <div className="p-4 h-80 sm:h-96 overflow-y-auto bg-slate-50/80 space-y-3.5">
                    {messages.map((msg) => {
                        const esUsuario = msg.role === 'user';
                        return (
                            <div
                                key={msg.id}
                                className={`flex ${esUsuario ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                                        esUsuario
                                            ? 'bg-[#0B192C] text-white rounded-br-xs shadow-sm'
                                            : 'bg-white text-slate-700 border border-slate-200/90 rounded-bl-xs shadow-2xs'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        );
                    })}

                    {/* Preguntas frecuentes rápidas (Pills) */}
                    {mostrarSugerencias && (
                        <div className="pt-1 space-y-2">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-1">
                                Consultas frecuentes
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                                {PREGUNTAS_FRECUENTES.map((pregunta, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => enviarMensaje(pregunta)}
                                        className="text-left text-xs font-medium px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:border-amber-400 hover:bg-amber-50/50 hover:text-[#0B192C] transition-all duration-200 shadow-2xs cursor-pointer active:scale-95"
                                    >
                                        {pregunta}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Indicador "Escribiendo..." */}
                    {isLoading && (
                        <div className="flex justify-start">
                            <div className="bg-white border border-slate-200/90 rounded-2xl rounded-bl-xs px-4 py-2.5 shadow-2xs inline-flex items-center gap-2">
                                <div className="flex items-center gap-1">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.3s]" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce [animation-delay:-0.15s]" />
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" />
                                </div>
                                <span className="text-[11px] font-medium text-slate-400">
                                    Escribiendo...
                                </span>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Pie: Acción directa a Contacto y Sedes + Input de mensaje */}
                <div className="bg-white border-t border-slate-200/80 p-3 space-y-2.5">
                    <div className="flex items-center justify-between px-1">
                        <span className="text-[11px] text-slate-400 font-medium">
                            ¿Requiere atención personalizada?
                        </span>
                        <Link
                            href="/contacto"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B192C] hover:text-amber-600 transition-colors"
                        >
                            <span>Ir a Contacto y Sedes</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                    </div>

                    <form onSubmit={handleSubmit} className="flex items-center gap-2">
                        <input
                            ref={inputRef}
                            type="text"
                            maxLength={500}
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                            placeholder=""
                            className="flex-1 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#0B192C]/15 focus:border-[#0B192C] transition-all disabled:opacity-60"
                        />
                        <IconoAyuda
                            text="Escriba su pregunta sobre servicios, horarios o modalidades de atención (máx. 500 caracteres)."
                            position="top"
                        />
                        <Tooltip
                            text={
                                isLoading
                                    ? 'Esperando respuesta del asistente...'
                                    : !input.trim()
                                    ? 'Escriba una consulta para habilitar el envío.'
                                    : 'Enviar consulta al asistente virtual.'
                            }
                            position="top"
                        >
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                aria-label="Enviar consulta"
                                className="p-2.5 rounded-xl bg-[#0B192C] text-amber-400 hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm cursor-pointer shrink-0"
                            >
                                <Send className="w-4 h-4" />
                            </button>
                        </Tooltip>
                    </form>
                </div>
            </div>

            {/* Botón Flotante Principal del Asistente */}
            <Tooltip
                text={isOpen ? 'Cerrar asistente virtual.' : 'Abrir Asistente Virtual de SEJ Consultora.'}
                position="left"
                className="fixed bottom-6 right-6 z-50"
            >
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Cerrar asistente virtual' : 'Abrir asistente virtual'}
                    className="w-14 h-14 rounded-full bg-[#0B192C] border border-amber-400/50 text-amber-400 shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center cursor-pointer group"
                >
                {isOpen ? (
                    <X className="w-6 h-6 text-amber-400 transition-transform duration-300 group-hover:rotate-90" />
                ) : (
                    <div className="relative flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-amber-400 transition-transform duration-300 group-hover:scale-110" />
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#0B192C]" />
                    </div>
                )}
                </button>
            </Tooltip>
        </>
    );
}
