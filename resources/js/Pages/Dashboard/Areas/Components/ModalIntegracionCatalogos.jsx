import React, { useState, useEffect, useMemo } from 'react';
import { router, usePage } from '@inertiajs/react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X, Search, Users, Briefcase, Info, ArrowRight, Check, Loader2 } from 'lucide-react';

export default function ModalIntegracionCatalogos({ isOpen, onClose, area, profesionales: propProfesionales = [] }) {
    const pageProps = usePage().props;
    const profesionales = (propProfesionales && propProfesionales.length > 0)
        ? propProfesionales
        : (pageProps.profesionales || pageProps.especialistas || []);

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedIds, setSelectedIds] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Inicializar los profesionales seleccionados según los que ya pertenecen al área en la BD
    useEffect(() => {
        if (isOpen && area) {
            const iniciales = profesionales
                .filter(p => p.area_id != null && Number(p.area_id) === Number(area.id))
                .map(p => p.id);
            setSelectedIds(iniciales);
            setSearchTerm('');
        }
    }, [isOpen, area, profesionales]);

    // Filtrado en tiempo real por nombre, rol, especialidad o correo
    const filteredProfesionales = useMemo(() => {
        const term = searchTerm.toLowerCase().trim();
        if (!term) return profesionales;
        return profesionales.filter(p =>
            (p.nombre && p.nombre.toLowerCase().includes(term)) ||
            (p.name && p.name.toLowerCase().includes(term)) ||
            (p.rol && p.rol.toLowerCase().includes(term)) ||
            (p.role && p.role.toLowerCase().includes(term)) ||
            (p.especialidad && p.especialidad.toLowerCase().includes(term)) ||
            (p.email && p.email.toLowerCase().includes(term)) ||
            (p.area_nombre && p.area_nombre.toLowerCase().includes(term))
        );
    }, [profesionales, searchTerm]);

    const vinculadosCount = selectedIds.length;

    const toggleVinculacion = (id) => {
        setSelectedIds(prev =>
            prev.some(item => Number(item) === Number(id))
                ? prev.filter(item => Number(item) !== Number(id))
                : [...prev, id]
        );
    };

    const handleClearSelection = () => {
        setSelectedIds([]);
    };

    const handleSelectAllFiltered = () => {
        const filteredIds = filteredProfesionales.map(p => p.id);
        const allSelected = filteredIds.every(id => selectedIds.some(item => Number(item) === Number(id)));
        if (allSelected) {
            setSelectedIds(prev => prev.filter(id => !filteredIds.some(fId => Number(fId) === Number(id))));
        } else {
            setSelectedIds(prev => Array.from(new Set([...prev, ...filteredIds])));
        }
    };

    const handleSave = () => {
        if (!area || isSubmitting) return;

        setIsSubmitting(true);
        router.post(
            route('dashboard.areas.asociar', area.id),
            {
                profesionales_ids: selectedIds
            },
            {
                preserveScroll: true,
                onSuccess: () => {
                    setIsSubmitting(false);
                    onClose();
                },
                onError: () => {
                    setIsSubmitting(false);
                }
            }
        );
    };

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
                {/* Backdrop */}
                <div
                    className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-200"
                    onClick={isSubmitting ? undefined : onClose}
                />

                {/* Floating Modal Panel */}
                <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col max-h-[90dvh] my-auto animate-in fade-in zoom-in-95 duration-200 border border-slate-100">
                    {/* Header */}
                    <div className="p-4 sm:p-6 border-b border-slate-100 bg-white shrink-0">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                                <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                                    <Briefcase className="w-6 h-6 text-slate-800" />
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-800">
                                        {area?.nombre || 'Profesionales'}
                                    </h2>
                                    <p className="text-xs text-slate-400 font-bold tracking-widest uppercase mt-0.5">
                                        Gestión de integración
                                    </p>
                                </div>
                            </div>
                            <Tooltip text="Cerrar ventana sin aplicar cambios." position="left">
                                <button
                                    onClick={onClose}
                                    disabled={isSubmitting}
                                    className="text-slate-400 hover:text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors p-2 rounded-xl disabled:opacity-50"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </Tooltip>
                        </div>
                        <p className="text-sm text-slate-500 font-medium mt-4">
                            Administración de profesionales vinculados a este departamento.
                        </p>
                    </div>

                    {/* Search */}
                    <div className="p-4 sm:p-6 border-b border-slate-100 bg-slate-50/50 shrink-0">
                        <div className="flex items-center gap-2">
                            <div className="relative flex-1">
                                <Search className="w-5 h-5 absolute left-3.5 top-3 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Buscar..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-11 pr-4 py-2.5 border-slate-200 rounded-xl text-sm font-medium focus:border-amber-500 focus:ring focus:ring-amber-200/50 transition-colors bg-white shadow-sm placeholder:text-slate-400 text-slate-800"
                                />
                            </div>
                            <IconoAyuda
                                text="Busque profesionales por nombre, rol, especialidad, correo electrónico o área actual."
                                position="left"
                            />
                        </div>
                    </div>

                    {/* List Content */}
                    <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50/30 sleek-scrollbar min-h-0">
                        <div>
                            <div className="flex justify-between items-center mb-5">
                                    <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
                                        <span className="w-2 h-2 rounded-full bg-slate-800" />
                                        <p className="text-[10px] font-bold text-slate-700 tracking-widest uppercase">
                                            {vinculadosCount} Vinculados
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        {filteredProfesionales.length > 0 && (
                                            <Tooltip
                                                text="Marcar o desmarcar en bloque todos los profesionales visibles en el filtro actual."
                                                position="top"
                                            >
                                                <button
                                                    type="button"
                                                    onClick={handleSelectAllFiltered}
                                                    className="text-[10px] font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider transition-colors"
                                                >
                                                    {filteredProfesionales.every(p => selectedIds.some(id => Number(id) === Number(p.id)))
                                                        ? 'Deseleccionar todos'
                                                        : 'Seleccionar visibles'}
                                                </button>
                                            </Tooltip>
                                        )}
                                        {selectedIds.length > 0 && (
                                            <Tooltip text="Quitar toda la selección actual de profesionales." position="top">
                                                <button
                                                    type="button"
                                                    onClick={handleClearSelection}
                                                    className="text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-wider transition-colors"
                                                >
                                                    Limpiar
                                                </button>
                                            </Tooltip>
                                        )}
                                    </div>
                                </div>

                                {filteredProfesionales.length > 0 ? (
                                    <div className="space-y-3">
                                        {filteredProfesionales.map((esp) => {
                                            const isSelected = selectedIds.some(id => Number(id) === Number(esp.id));
                                            const isFromOtherArea = esp.area_id != null && Number(esp.area_id) !== Number(area?.id);
                                            const nombre = esp.nombre || esp.name || 'Sin nombre';
                                            const rol = esp.rol || esp.role || 'Profesional';
                                            const especialidad = esp.especialidad || 'Consultoría Especializada';

                                            return (
                                                <div
                                                    key={esp.id}
                                                    onClick={() => toggleVinculacion(esp.id)}
                                                    className={`p-4 rounded-2xl border flex items-center gap-4 cursor-pointer transition-all ${
                                                        isSelected
                                                            ? 'border-amber-400 bg-amber-50/40 shadow-sm'
                                                            : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
                                                    }`}
                                                >
                                                    <div className="relative flex-shrink-0">
                                                        {esp.avatar ? (
                                                            <img
                                                                src={esp.avatar}
                                                                alt={nombre}
                                                                className="w-12 h-12 rounded-full object-cover border border-slate-200 shadow-sm"
                                                            />
                                                        ) : (
                                                            <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shadow-sm">
                                                                <Users className="w-5 h-5 text-slate-400" />
                                                            </div>
                                                        )}
                                                        <div
                                                            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                                                                esp.status === 'online'
                                                                    ? 'bg-emerald-500'
                                                                    : esp.status === 'away'
                                                                    ? 'bg-amber-400'
                                                                    : 'bg-slate-400'
                                                            }`}
                                                        />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-sm font-bold text-slate-800 truncate">
                                                            {nombre}
                                                        </h4>
                                                        <p className="text-xs text-slate-500 font-medium truncate mt-0.5">
                                                            {rol} • <span className="text-slate-700">{especialidad}</span>
                                                        </p>
                                                        {isFromOtherArea && (
                                                            <span className="inline-block mt-1 text-[10px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                                                                Actualmente en {esp.area_nombre || 'otra área'}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center">
                                                        <div
                                                            className={`w-5 h-5 rounded-[4px] flex items-center justify-center border transition-all ${
                                                                isSelected
                                                                    ? 'bg-slate-900 border-slate-900 text-white'
                                                                    : 'border-slate-300 bg-slate-50'
                                                            }`}
                                                        >
                                                            {isSelected && (
                                                                <Check className="w-3.5 h-3.5" strokeWidth={3} />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="py-12 text-center text-slate-400">
                                        <Users className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                                        <p className="text-sm font-medium">
                                            {profesionales.length === 0
                                                ? 'No hay profesionales registrados en la base de datos.'
                                                : 'No se encontraron profesionales que coincidan con la búsqueda.'}
                                        </p>
                                    </div>
                                )}
                            </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="p-4 sm:p-6 border-t border-slate-100 bg-white shrink-0">
                        <div className="bg-slate-900 text-white rounded-2xl p-3 sm:p-4 flex gap-3 mb-3.5 sm:mb-5 shadow-lg">
                            <Info className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                            <p className="text-xs font-medium leading-relaxed text-slate-300">
                                Al guardar, se actualizarán los profesionales asignados a este departamento técnico en tiempo real.
                            </p>
                        </div>
                        <div className="flex gap-3">
                            <Tooltip text="Cerrar sin modificar las vinculaciones actuales." position="top">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    disabled={isSubmitting}
                                    className="px-5 py-3.5 text-sm font-bold text-slate-600 hover:text-slate-800 hover:bg-slate-100 bg-white border border-slate-200 rounded-xl transition-colors text-center disabled:opacity-50"
                                >
                                    Cancelar
                                </button>
                            </Tooltip>
                            <Tooltip
                                text={
                                    isSubmitting
                                        ? 'Guardando vinculaciones...'
                                        : 'Guardar la lista de profesionales asignados a este departamento.'
                                }
                                position="top"
                                className="flex-1"
                            >
                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={isSubmitting}
                                    className="w-full px-5 py-3.5 text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-md transition-colors flex justify-center items-center gap-2 disabled:opacity-75"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="w-4 h-4 animate-spin" /> Guardando...
                                        </>
                                    ) : (
                                        <>
                                            Aplicar Cambios <ArrowRight className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </Tooltip>
                        </div>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
}
