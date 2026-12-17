import React, { useState, useEffect, useMemo } from 'react';
import { router, usePage } from '@inertiajs/react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { toastExito, toastError } from '@/composables/useToast';
import {
    X,
    Search,
    Filter,
    UserPlus,
    Info,
    Check,
    MapPin,
    Crown,
    Loader2,
    Users,
    Briefcase
} from 'lucide-react';

export default function ModalVincularProfesionales({
    isOpen,
    onClose,
    sede,
    profesionales: propProfesionales = []
}) {
    const pageProps = usePage().props;
    const profesionales = useMemo(() => {
        if (propProfesionales && propProfesionales.length > 0) {
            return propProfesionales;
        }
        return pageProps.profesionales || pageProps.especialistas || [];
    }, [propProfesionales, pageProps.profesionales, pageProps.especialistas]);

    const [selectedIds, setSelectedIds] = useState([]);
    const [directorId, setDirectorId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [filtroEstado, setFiltroEstado] = useState('todos'); // todos | seleccionados | sin_sede | otra_sede
    const [showFiltros, setShowFiltros] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Sincronizar selección y director actuales al abrir el modal para una sede
    useEffect(() => {
        if (isOpen && sede) {
            const iniciales = profesionales
                .filter(p => p.sede_id != null && Number(p.sede_id) === Number(sede.id))
                .map(p => Number(p.id));

            const directorInicial = sede.director_id != null ? Number(sede.director_id) : null;
            if (directorInicial !== null && !iniciales.includes(directorInicial)) {
                iniciales.push(directorInicial);
            }

            setSelectedIds(iniciales);
            setDirectorId(directorInicial);
            setSearchTerm('');
            setFiltroEstado('todos');
            setShowFiltros(false);
            setIsSubmitting(false);
        }
    }, [isOpen, sede, profesionales]);

    const directorSeleccionado = useMemo(() => {
        if (directorId === null) return null;
        return profesionales.find(p => Number(p.id) === Number(directorId)) || null;
    }, [directorId, profesionales]);

    const filteredProfesionales = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();

        return profesionales.filter(prof => {
            const profId = Number(prof.id);
            const isSelected = selectedIds.includes(profId);
            const enOtraSede = prof.sede_id != null && sede && Number(prof.sede_id) !== Number(sede.id);
            const sinSede = prof.sede_id == null;

            if (filtroEstado === 'seleccionados' && !isSelected) return false;
            if (filtroEstado === 'sin_sede' && !sinSede) return false;
            if (filtroEstado === 'otra_sede' && !enOtraSede) return false;

            if (!term) return true;

            return (
                (prof.name && prof.name.toLowerCase().includes(term)) ||
                (prof.nombre && prof.nombre.toLowerCase().includes(term)) ||
                (prof.email && prof.email.toLowerCase().includes(term)) ||
                (prof.role && prof.role.toLowerCase().includes(term)) ||
                (prof.area_nombre && prof.area_nombre.toLowerCase().includes(term)) ||
                (prof.sede_nombre && prof.sede_nombre.toLowerCase().includes(term)) ||
                (prof.location && prof.location.toLowerCase().includes(term)) ||
                (prof.matricula && String(prof.matricula).toLowerCase().includes(term))
            );
        });
    }, [profesionales, searchTerm, filtroEstado, selectedIds, sede]);

    const toggleSelect = (id) => {
        const numId = Number(id);
        setSelectedIds(prev => {
            const exists = prev.includes(numId);
            if (exists) {
                if (directorId !== null && Number(directorId) === numId) {
                    setDirectorId(null);
                }
                return prev.filter(i => i !== numId);
            }
            return [...prev, numId];
        });
    };

    const toggleDirector = (e, id) => {
        e.stopPropagation();
        const numId = Number(id);

        if (directorId !== null && Number(directorId) === numId) {
            setDirectorId(null);
            return;
        }

        setDirectorId(numId);
        // Asegurar que el director quede vinculado a esta sede
        setSelectedIds(prev => (prev.includes(numId) ? prev : [...prev, numId]));
    };

    const desmarcarTodos = () => {
        setSelectedIds([]);
        setDirectorId(null);
    };

    const handleConfirmar = () => {
        if (!sede || isSubmitting) return;

        setIsSubmitting(true);
        router.post(
            route('dashboard.sedes.asociar', sede.id),
            {
                profesionales_ids: selectedIds,
                director_id: directorId
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setIsSubmitting(false);
                    toastExito(
                        directorSeleccionado
                            ? `Jurisdicción actualizada. Director asignado: ${directorSeleccionado.name}.`
                            : 'Jurisdicción de la sede actualizada correctamente.',
                        sede.nombre || 'Sedes Provinciales'
                    );
                    onClose();
                },
                onError: (errors) => {
                    setIsSubmitting(false);
                    const primerError = Object.values(errors || {})[0];
                    toastError(
                        primerError || 'No se pudo actualizar la vinculación de la sede.',
                        'Error al guardar'
                    );
                }
            }
        );
    };

    if (!isOpen || !sede) return null;

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6">
                {/* Overlay */}
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                    onClick={isSubmitting ? undefined : onClose}
                ></div>

                {/* Modal Panel */}
                <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[600px] mx-auto overflow-hidden animate-in fade-in zoom-in-95 duration-200 border border-slate-200 flex flex-col max-h-[90dvh]">
                    {/* Header */}
                    <div className="flex items-start justify-between p-4 sm:p-6 pb-3.5 sm:pb-4 border-b border-slate-100 shrink-0">
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center shrink-0 border border-slate-200/60">
                                <UserPlus className="w-5 h-5 text-slate-600" />
                            </div>
                            <div>
                                <h2 className="text-[19px] font-bold text-slate-900 leading-tight">
                                    Gestionar Jurisdicción
                                </h2>
                                <p className="text-[13px] text-slate-500 mt-1 font-medium">
                                    <span className="font-semibold text-slate-700">{sede.nombre}</span>
                                    {sede.provincia ? ` • ${sede.provincia}` : ''} — Vincule profesionales y elija al director de la sede.
                                </p>
                            </div>
                        </div>
                        <Tooltip text="Cerrar ventana sin guardar cambios." position="left">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isSubmitting}
                                className="text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors disabled:opacity-50"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </Tooltip>
                    </div>

                    {/* Body */}
                    <div className="p-4 sm:p-6 overflow-y-auto sleek-scrollbar space-y-4 sm:space-y-5 flex-1 min-h-0">
                        {/* Resumen del Director de la Sede */}
                        <div
                            className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors ${
                                directorSeleccionado
                                    ? 'bg-amber-50/70 border-amber-200/90'
                                    : 'bg-slate-50/80 border-dashed border-slate-300'
                            }`}
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <div
                                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border ${
                                        directorSeleccionado
                                            ? 'bg-amber-100 border-amber-200 text-amber-700'
                                            : 'bg-white border-slate-200 text-slate-400'
                                    }`}
                                >
                                    <Crown className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                        Director de la Sede
                                    </p>
                                    {directorSeleccionado ? (
                                        <p className="text-[14px] font-bold text-slate-900 truncate">
                                            {directorSeleccionado.name}
                                        </p>
                                    ) : (
                                        <p className="text-[12px] font-medium text-slate-500">
                                            Sin director asignado — Hacé clic en <span className="font-semibold text-slate-700">Director</span> en cualquier profesional.
                                        </p>
                                    )}
                                </div>
                            </div>

                            {directorSeleccionado && (
                                <Tooltip text="Quitar la designación de director de esta sede." position="left">
                                    <button
                                        type="button"
                                        onClick={() => setDirectorId(null)}
                                        disabled={isSubmitting}
                                        className="text-[11px] font-bold text-amber-800 hover:text-amber-950 bg-white/80 hover:bg-white border border-amber-200 px-2.5 py-1 rounded-lg transition-colors shrink-0 disabled:opacity-50"
                                    >
                                        Quitar
                                    </button>
                                </Tooltip>
                            )}
                        </div>

                        {/* Search & Filter */}
                        <div className="space-y-2.5">
                            <div className="flex items-center gap-2.5">
                                <div className="relative flex-1">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Search className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="block w-full pl-9 pr-8 py-2.5 bg-white border border-slate-200 rounded-lg text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-colors shadow-sm"
                                        placeholder="Buscar..."
                                    />
                                    {searchTerm && (
                                        <Tooltip text="Limpiar texto de búsqueda." position="top">
                                            <button
                                                type="button"
                                                onClick={() => setSearchTerm('')}
                                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </Tooltip>
                                    )}
                                </div>
                                <IconoAyuda
                                    text="Busque profesionales por nombre, área, correo, rol, sede actual o matrícula."
                                    position="top"
                                />
                                <Tooltip text="Mostrar u ocultar filtros rápidos por estado de asignación." position="top">
                                    <button
                                        type="button"
                                        onClick={() => setShowFiltros(prev => !prev)}
                                        className={`px-3 py-2.5 border rounded-lg transition-colors shadow-sm shrink-0 flex items-center justify-center ${
                                            showFiltros || filtroEstado !== 'todos'
                                                ? 'bg-slate-900 border-slate-900 text-white'
                                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                        }`}
                                    >
                                        <Filter className="w-4 h-4" />
                                    </button>
                                </Tooltip>
                            </div>

                            {showFiltros && (
                                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                                    {[
                                        { id: 'todos', label: 'Todos' },
                                        { id: 'seleccionados', label: 'Seleccionados' },
                                        { id: 'sin_sede', label: 'Sin sede asignada' },
                                        { id: 'otra_sede', label: 'En otra sede' }
                                    ].map(op => (
                                        <button
                                            key={op.id}
                                            type="button"
                                            onClick={() => setFiltroEstado(op.id)}
                                            className={`px-3 py-1 rounded-full text-[11px] font-bold border transition-colors ${
                                                filtroEstado === op.id
                                                    ? 'bg-slate-900 text-white border-slate-900'
                                                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                            }`}
                                        >
                                            {op.label}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Selection Count */}
                        <div className="flex items-center justify-between py-1">
                            <div className="flex items-center gap-2">
                                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-900 text-white text-[12px] font-bold">
                                    {selectedIds.length}
                                </span>
                                <span className="text-[13px] font-bold text-slate-700">
                                    {selectedIds.length === 1 ? 'profesional seleccionado' : 'profesionales seleccionados'}
                                </span>
                            </div>
                            {selectedIds.length > 0 && (
                                <Tooltip text="Quitar la selección de todos los profesionales y del director." position="top">
                                    <button
                                        type="button"
                                        onClick={desmarcarTodos}
                                        disabled={isSubmitting}
                                        className="text-[11px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors disabled:opacity-50"
                                    >
                                        DESMARCAR TODOS
                                    </button>
                                </Tooltip>
                            )}
                        </div>

                        {/* List Headers */}
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2 px-2 mt-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                INFORMACIÓN DEL PROFESIONAL
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                DIRECTOR / SELECCIÓN
                            </span>
                        </div>

                        {/* List */}
                        <div className="space-y-2.5 mt-3">
                            {filteredProfesionales.length > 0 ? (
                                filteredProfesionales.map(prof => {
                                    const profId = Number(prof.id);
                                    const isSelected = selectedIds.includes(profId);
                                    const isDirector = directorId !== null && Number(directorId) === profId;
                                    const enOtraSede = prof.sede_id != null && Number(prof.sede_id) !== Number(sede.id);

                                    return (
                                        <div
                                            key={prof.id}
                                            className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                                                isDirector
                                                    ? 'bg-amber-50/40 border-amber-300 shadow-sm'
                                                    : isSelected
                                                        ? 'bg-slate-50/80 border-slate-300 shadow-sm'
                                                        : 'bg-white border-slate-100 hover:border-slate-200'
                                            }`}
                                            onClick={() => !isSubmitting && toggleSelect(profId)}
                                        >
                                            <div className="flex items-center gap-3.5 min-w-0">
                                                <div className="relative shrink-0">
                                                    <img
                                                        src={prof.avatar}
                                                        alt={prof.name}
                                                        className={`w-[42px] h-[42px] rounded-full object-cover shadow-sm border-2 ${
                                                            isDirector ? 'border-amber-400' : 'border-slate-100'
                                                        }`}
                                                    />
                                                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white bg-emerald-500"></span>
                                                </div>
                                                <div className="min-w-0">
                                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                                        <p className="text-[14px] font-bold text-slate-900 leading-tight truncate">
                                                            {prof.name}
                                                        </p>
                                                        {isDirector && (
                                                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                                                                <Crown className="w-2.5 h-2.5" />
                                                                Director
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-[12px] font-medium text-slate-500 truncate mb-1 flex items-center gap-1.5">
                                                        <Briefcase className="w-3 h-3 text-slate-400 shrink-0" />
                                                        <span className="truncate">
                                                            {prof.role}
                                                            {prof.area_nombre ? ` • ${prof.area_nombre}` : ''}
                                                        </span>
                                                    </p>
                                                    <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider">
                                                        <MapPin className={`w-3 h-3 shrink-0 ${enOtraSede ? 'text-amber-500' : 'text-slate-400'}`} />
                                                        <span className={enOtraSede ? 'text-amber-700' : 'text-slate-400'}>
                                                            {enOtraSede
                                                                ? `Actualmente en: ${prof.sede_nombre || prof.location}`
                                                                : (prof.sede_id != null && Number(prof.sede_id) === Number(sede.id))
                                                                    ? `${sede.nombre}`
                                                                    : 'Sin sede asignada'}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2.5 shrink-0 pl-1">
                                                {/* Botón Designar / Quitar Director */}
                                                <Tooltip
                                                    text={
                                                        isDirector
                                                            ? 'Quitar como director asignado de esta sede.'
                                                            : 'Designar como director responsable de esta sede.'
                                                    }
                                                    position="top"
                                                >
                                                    <button
                                                        type="button"
                                                        disabled={isSubmitting}
                                                        onClick={(e) => toggleDirector(e, profId)}
                                                        className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold border inline-flex items-center gap-1.5 transition-all disabled:opacity-50 ${
                                                            isDirector
                                                                ? 'bg-amber-500 border-amber-500 text-white shadow-xs hover:bg-amber-600'
                                                                : 'bg-white border-slate-200 text-slate-500 hover:text-amber-700 hover:border-amber-300 hover:bg-amber-50/70'
                                                        }`}
                                                    >
                                                        <Crown className="w-3.5 h-3.5" />
                                                        <span className="hidden sm:inline">Director</span>
                                                    </button>
                                                </Tooltip>

                                                {/* Checkbox de vinculación */}
                                                <div
                                                    className={`w-5 h-5 rounded flex items-center justify-center transition-colors border ${
                                                        isSelected
                                                            ? 'bg-[#1e293b] border-[#1e293b] text-white'
                                                            : 'bg-white border-slate-300'
                                                    }`}
                                                >
                                                    {isSelected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="py-10 text-center bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
                                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                                    <p className="text-sm font-bold text-slate-700">
                                        No se encontraron profesionales
                                    </p>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {profesionales.length === 0
                                            ? 'No hay usuarios activos disponibles para vincular.'
                                            : 'Probá con otro término de búsqueda o cambiá el filtro activo.'}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Info Note */}
                        <div className="flex gap-3 p-4 bg-amber-50/60 border border-amber-100 rounded-lg mt-4">
                            <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                            <p className="text-[12.5px] text-amber-800/90 font-medium leading-relaxed">
                                <span className="font-bold">Nota Importante:</span> Al designar un director, quedará vinculado automáticamente a esta sede. Si un profesional pertenecía a otra jurisdicción, será reasignado aquí al confirmar.
                            </p>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50 border-t border-slate-200/60 flex items-center justify-between gap-3 rounded-b-xl shrink-0">
                        <Tooltip text="Cerrar sin guardar las modificaciones de vinculación." position="top">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isSubmitting}
                                className="text-[14px] font-semibold text-slate-500 hover:text-slate-700 transition-colors disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                        </Tooltip>
                        <Tooltip
                            text={
                                isSubmitting
                                    ? 'Guardando vinculaciones...'
                                    : 'Aplicar los profesionales vinculados y el director seleccionado para esta sede.'
                            }
                            position="top"
                        >
                            <button
                                type="button"
                                onClick={handleConfirmar}
                                disabled={isSubmitting}
                                className="px-5 py-2.5 bg-[#1e293b] text-white text-[14px] font-semibold rounded-lg hover:bg-[#0f172a] transition-all active:scale-95 shadow-sm inline-flex items-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Guardando...
                                    </>
                                ) : (
                                    <>
                                        <Check className="w-4 h-4" />
                                        Confirmar Vinculación
                                    </>
                                )}
                            </button>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
}
