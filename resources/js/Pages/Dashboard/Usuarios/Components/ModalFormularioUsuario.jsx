import React, { useEffect } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import SelectorPicker from '@/Components/SelectorPicker';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { X } from 'lucide-react';
import { useForm } from '@inertiajs/react';

export default function ModalFormularioUsuario({ isOpen, onClose, usuario, sedes, areas, perfiles }) {
    const isEditing = !!usuario;

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        apellido: '',
        email: '',
        celular: '',
        matricula: '',
        perfiles_id: [],
        area_id: '',
        sede_id: ''
    });

    useEffect(() => {
        if (isOpen) {
            if (isEditing) {
                setData({
                    name: usuario.name || '',
                    apellido: usuario.apellido || '',
                    email: usuario.email || '',
                    celular: usuario.telefono || '',
                    matricula: usuario.matricula || '',
                    perfiles_id: usuario.perfiles?.map(p => p.id) || [],
                    area_id: usuario.area_id || '',
                    sede_id: usuario.sede_id || ''
                });
            } else {
                reset();
            }
        }
    }, [isOpen, usuario]);

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEditing) {
            put(route('admin.usuarios.editar', usuario.id), {
                onSuccess: () => onClose(),
            });
        } else {
            post(route('admin.usuarios.crear'), {
                onSuccess: () => onClose(),
            });
        }
    };

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-50 overflow-y-auto">
                {/* Backdrop */}
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

                {/* Modal Panel */}
                <div className="flex min-h-full items-center justify-center p-3 sm:p-6 text-center">
                <div className="relative transform overflow-hidden rounded-xl bg-white text-left shadow-2xl transition-all w-full max-w-2xl max-h-[90dvh] flex flex-col">
                    
                    {/* Header */}
                    <div className="bg-white px-4 sm:px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0">
                        <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                            {isEditing ? 'Editar usuario interno' : 'Nuevo usuario interno'}
                        </h3>
                        <Tooltip text="Cerrar formulario sin guardar cambios." position="left">
                            <button
                                type="button"
                                className="rounded-md bg-white border border-gray-200 p-1.5 text-gray-400 hover:text-gray-500 hover:bg-gray-50 focus:outline-none transition-colors shadow-sm"
                                onClick={onClose}
                            >
                                <span className="sr-only">Cerrar</span>
                                <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                        </Tooltip>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
                        {/* Body */}
                        <div className="px-4 sm:px-6 py-5 sm:py-6 overflow-y-auto sleek-scrollbar flex-1">
                            
                            <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mb-5 border-b border-gray-100 pb-2">
                                Datos Personales
                            </h4>

                            <div className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <label htmlFor="name" className="block text-[13px] font-bold leading-6 text-gray-700">Nombre *</label>
                                            <IconoAyuda text="Ingrese el nombre de pila oficial del usuario interno." />
                                        </div>
                                        <input type="text" id="name" placeholder="" value={data.name} onChange={e => setData('name', e.target.value)} className={`mt-1 block w-full rounded-md border py-2 px-3 text-gray-900 shadow-sm focus:ring-1 sm:text-sm sm:leading-6 outline-none transition-shadow ${errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500'}`} />
                                        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <label htmlFor="apellido" className="block text-[13px] font-bold leading-6 text-gray-700">Apellido *</label>
                                            <IconoAyuda text="Ingrese el apellido completo del usuario tal como figura en su documentación." />
                                        </div>
                                        <input type="text" id="apellido" placeholder="" value={data.apellido} onChange={e => setData('apellido', e.target.value)} className={`mt-1 block w-full rounded-md border py-2 px-3 text-gray-900 shadow-sm focus:ring-1 sm:text-sm sm:leading-6 outline-none transition-shadow ${errors.apellido ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500'}`} />
                                        {errors.apellido && <p className="mt-1 text-xs text-red-500">{errors.apellido}</p>}
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center gap-1.5">
                                        <label htmlFor="email" className="block text-[13px] font-bold leading-6 text-gray-700">Email *</label>
                                        <IconoAyuda text="Dirección de correo electrónico corporativo que se utilizará como usuario de acceso y notificaciones." />
                                    </div>
                                    <input type="email" id="email" placeholder="" value={data.email} onChange={e => setData('email', e.target.value)} className={`mt-1 block w-full rounded-md border py-2 px-3 text-gray-900 shadow-sm focus:ring-1 sm:text-sm sm:leading-6 outline-none transition-shadow ${errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500'}`} />
                                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <label htmlFor="celular" className="block text-[13px] font-bold leading-6 text-gray-700">Celular</label>
                                            <IconoAyuda text="Ingrese el número con código de área, sin el 0 inicial, sin el 15 y sin el prefijo +549 (solo dígitos)." />
                                        </div>
                                        <input type="text" id="celular" placeholder="" value={data.celular} onChange={e => setData('celular', e.target.value)} className={`mt-1 block w-full rounded-md border py-2 px-3 text-gray-900 shadow-sm focus:ring-1 sm:text-sm sm:leading-6 outline-none transition-shadow ${errors.celular ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500'}`} />
                                        {errors.celular && <p className="mt-1 text-xs text-red-500">{errors.celular}</p>}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <label htmlFor="matricula" className="block text-[13px] font-bold leading-6 text-gray-700">Matrícula</label>
                                            <IconoAyuda text="Número de matrícula o registro profesional habilitante (campo opcional)." />
                                        </div>
                                        <input type="text" id="matricula" placeholder="" value={data.matricula} onChange={e => setData('matricula', e.target.value)} className={`mt-1 block w-full rounded-md border py-2 px-3 text-gray-900 shadow-sm focus:ring-1 sm:text-sm sm:leading-6 outline-none transition-shadow ${errors.matricula ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500'}`} />
                                        {errors.matricula && <p className="mt-1 text-xs text-red-500">{errors.matricula}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <div className="flex items-center gap-1.5 mb-1">
                                            <label htmlFor="area_id" className="block text-[13px] font-bold leading-6 text-gray-700">Área</label>
                                            <IconoAyuda text="Departamento técnico al que pertenecerá el usuario dentro de la consultora." />
                                        </div>
                                        <SelectorPicker
                                            id="area_id"
                                            width="100%"
                                            value={data.area_id}
                                            onChange={(val) => setData('area_id', val)}
                                            placeholder="Seleccionar Área"
                                            error={!!errors.area_id}
                                            options={[
                                                { value: '', label: 'Seleccionar Área' },
                                                ...(Array.isArray(areas) ? areas.map(area => ({ value: area.id, label: area.nombre })) : [])
                                            ]}
                                            triggerClassName="py-2 px-3 text-sm rounded-md border-gray-200 bg-white"
                                        />
                                        {errors.area_id && <p className="mt-1 text-xs text-red-500">{errors.area_id}</p>}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-1.5 mb-1">
                                            <label htmlFor="sede_id" className="block text-[13px] font-bold leading-6 text-gray-700">Sede</label>
                                            <IconoAyuda text="Sede provincial o jurisdicción física principal asignada al usuario." />
                                        </div>
                                        <SelectorPicker
                                            id="sede_id"
                                            width="100%"
                                            value={data.sede_id}
                                            onChange={(val) => setData('sede_id', val)}
                                            placeholder="Seleccionar Sede"
                                            error={!!errors.sede_id}
                                            options={[
                                                { value: '', label: 'Seleccionar Sede' },
                                                ...(Array.isArray(sedes) ? sedes.map(sede => ({ value: sede.id, label: sede.nombre })) : [])
                                            ]}
                                            triggerClassName="py-2 px-3 text-sm rounded-md border-gray-200 bg-white"
                                        />
                                        {errors.sede_id && <p className="mt-1 text-xs text-red-500">{errors.sede_id}</p>}
                                    </div>
                                </div>

                                {!isEditing && (
                                    <div className="pt-2">
                                        <div className="flex items-center gap-1.5">
                                            <label className="block text-[13px] font-bold leading-6 text-gray-700">Contraseña temporal *</label>
                                            <IconoAyuda text="El sistema genera una clave segura de uso único que el usuario deberá reemplazar en su primer inicio de sesión." />
                                        </div>
                                        <div className="mt-1 block w-full rounded-md border border-gray-200 bg-gray-50 py-2 px-3 text-gray-500 sm:text-sm sm:leading-6">
                                            Generada automáticamente por el sistema
                                        </div>
                                        <p className="mt-2 text-[13px] text-gray-500 leading-relaxed">
                                            La contraseña temporal será enviada al correo del usuario cuando el sistema de correo esté configurado. El usuario deberá cambiarla en su primer inicio de sesión.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="bg-gray-50/50 px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 sm:gap-3 border-t border-gray-100 rounded-b-xl shrink-0">
                            <Tooltip text="Descartar cambios y cerrar esta ventana." position="top" className="w-full sm:w-auto">
                                <button
                                    type="button"
                                    className="w-full sm:w-auto rounded-lg bg-white px-5 py-2 text-[13px] font-bold text-gray-700 shadow-sm border border-gray-200 hover:bg-gray-50 transition-colors"
                                    onClick={onClose}
                                    disabled={processing}
                                >
                                    Cancelar
                                </button>
                            </Tooltip>
                            <Tooltip
                                text={
                                    processing
                                        ? 'Procesando solicitud...'
                                        : isEditing
                                        ? 'Guardar las modificaciones del usuario.'
                                        : 'Dar de alta el nuevo usuario con los datos ingresados.'
                                }
                                position="top"
                                className="w-full sm:w-auto"
                            >
                                <button
                                    type="submit"
                                    className="w-full sm:w-auto rounded-lg bg-[#f5b025] px-5 py-2 text-[13px] font-bold text-gray-900 shadow-sm hover:bg-[#dca021] transition-colors disabled:opacity-50"
                                    disabled={processing}
                                >
                                    {isEditing ? 'Guardar cambios' : 'Crear usuario'}
                                </button>
                            </Tooltip>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </ModalPortal>
);
}
