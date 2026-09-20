import React, { useEffect } from 'react';
import { useForm } from '@inertiajs/react';

export default function ModalFormularioUsuario({ isOpen, onClose, usuario = null, sedes = [], areas = [], perfiles = [] }) {
    const isEdit = !!usuario;

    const { data, setData, post, put, processing, errors, reset, clearErrors } = useForm({
        name: '',
        apellido: '',
        email: '',
        celular: '',
        matricula: '',
        sede_id: '',
        area_id: '',
        perfiles_id: []
    });

    useEffect(() => {
        if (isOpen) {
            if (isEdit && usuario) {
                setData({
                    name: usuario.name,
                    apellido: usuario.apellido || '',
                    email: usuario.email,
                    celular: usuario.telefono || '',
                    matricula: usuario.matricula || '',
                    sede_id: usuario.sede_id || '',
                    area_id: usuario.area_id || '',
                    perfiles_id: usuario.perfiles ? usuario.perfiles.map(p => p.id) : []
                });
            } else {
                reset();
            }
            clearErrors();
        }
    }, [isOpen, usuario]);

    const handlePerfilChange = (id) => {
        let newIds = [...data.perfiles_id];
        if (newIds.includes(id)) {
            newIds = newIds.filter(pId => pId !== id);
        } else {
            newIds.push(id);
        }
        setData('perfiles_id', newIds);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isEdit) {
            put(`/admin/usuarios/${usuario.id}`, {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        } else {
            post('/admin/usuarios', {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
            
            <div className="relative w-full max-w-3xl mx-auto my-6 z-50">
                <div className="relative flex flex-col w-full bg-white border-0 rounded-lg shadow-lg outline-none focus:outline-none">
                    <div className="flex items-start justify-between p-5 border-b border-solid rounded-t border-blueGray-200">
                        <h3 className="text-xl font-semibold">
                            {isEdit ? 'Editar Usuario' : 'Registrar Nuevo Usuario'}
                        </h3>
                        <button className="p-1 ml-auto bg-transparent border-0 text-black opacity-50 float-right text-3xl leading-none outline-none focus:outline-none" onClick={onClose}>
                            <span className="bg-transparent text-black opacity-50 h-6 w-6 text-2xl block outline-none">×</span>
                        </button>
                    </div>
                    
                    <div className="relative p-6 flex-auto max-h-[70vh] overflow-y-auto">
                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Nombre *</label>
                                    <input type="text" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.name ? 'border-red-500' : ''}`} value={data.name} onChange={(e) => setData('name', e.target.value)} required />
                                    {errors.name && <p className="text-red-500 text-xs italic mt-1">{errors.name}</p>}
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Apellido *</label>
                                    <input type="text" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.apellido ? 'border-red-500' : ''}`} value={data.apellido} onChange={(e) => setData('apellido', e.target.value)} required />
                                    {errors.apellido && <p className="text-red-500 text-xs italic mt-1">{errors.apellido}</p>}
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico *</label>
                                    <input type="email" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.email ? 'border-red-500' : ''}`} value={data.email} onChange={(e) => setData('email', e.target.value)} required />
                                    {errors.email && <p className="text-red-500 text-xs italic mt-1">{errors.email}</p>}
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Celular</label>
                                    <input type="text" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.celular ? 'border-red-500' : ''}`} value={data.celular} onChange={(e) => setData('celular', e.target.value)} />
                                    {errors.celular && <p className="text-red-500 text-xs italic mt-1">{errors.celular}</p>}
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Matrícula (Opcional)</label>
                                    <input type="text" className={`shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline ${errors.matricula ? 'border-red-500' : ''}`} value={data.matricula} onChange={(e) => setData('matricula', e.target.value)} />
                                    {errors.matricula && <p className="text-red-500 text-xs italic mt-1">{errors.matricula}</p>}
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Sede *</label>
                                    <select className={`shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none ${errors.sede_id ? 'border-red-500' : ''}`} value={data.sede_id} onChange={(e) => setData('sede_id', e.target.value)}>
                                        <option value="">Seleccione una Sede</option>
                                        {sedes.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                                    </select>
                                    {errors.sede_id && <p className="text-red-500 text-xs italic mt-1">{errors.sede_id}</p>}
                                </div>
                                <div className="mb-4">
                                    <label className="block text-gray-700 text-sm font-bold mb-2">Área (Opcional)</label>
                                    <select className={`shadow border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none ${errors.area_id ? 'border-red-500' : ''}`} value={data.area_id} onChange={(e) => setData('area_id', e.target.value)}>
                                        <option value="">Seleccione un Área</option>
                                        {areas.map(a => <option key={a.id} value={a.id}>{a.nombre}</option>)}
                                    </select>
                                    {errors.area_id && <p className="text-red-500 text-xs italic mt-1">{errors.area_id}</p>}
                                </div>
                            </div>

                            {!isEdit && (
                                <div className="mb-4 border-t pt-4 mt-2">
                                    <label className="block text-gray-700 text-sm font-bold mb-3">Perfiles Iniciales *</label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {perfiles.map(p => (
                                            <label key={p.id} className="flex items-center space-x-2 p-2 bg-gray-50 rounded">
                                                <input
                                                    type="checkbox"
                                                    className="form-checkbox text-blue-600"
                                                    checked={data.perfiles_id.includes(p.id)}
                                                    onChange={() => handlePerfilChange(p.id)}
                                                />
                                                <span className="text-sm">{p.nombre}</span>
                                            </label>
                                        ))}
                                    </div>
                                    {errors.perfiles_id && <p className="text-red-500 text-xs italic mt-1">{errors.perfiles_id}</p>}
                                    <p className="text-xs text-gray-500 mt-2">Al registrar el usuario se enviará una contraseña temporal a su correo.</p>
                                </div>
                            )}

                            <div className="flex items-center justify-end pt-4 border-t border-solid rounded-b mt-4">
                                <button className="text-gray-500 bg-transparent font-bold uppercase px-6 py-2 text-sm outline-none mr-1 mb-1" type="button" onClick={onClose}>Cancelar</button>
                                <button className="bg-blue-600 text-white active:bg-blue-700 font-bold uppercase text-sm px-6 py-3 rounded shadow outline-none mr-1 mb-1" type="submit" disabled={processing}>
                                    {processing ? 'Guardando...' : (isEdit ? 'Guardar Cambios' : 'Registrar Usuario')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
