import React, { useEffect } from 'react';
import ModalPortal from '@/Components/ModalPortal';
import Tooltip, { IconoAyuda } from '@/Components/Tooltip';
import { useForm } from '@inertiajs/react';

export default function ModalAsignarPerfiles({ isOpen, onClose, usuario, perfiles = [] }) {
    const { data, setData, put, processing, errors, reset, clearErrors } = useForm({
        perfiles_id: []
    });

    useEffect(() => {
        if (isOpen && usuario) {
            setData('perfiles_id', usuario.perfiles ? usuario.perfiles.map(p => p.id) : []);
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
        if (usuario) {
            put(`/admin/usuarios/${usuario.id}/perfiles`, {
                onSuccess: () => {
                    onClose();
                    reset();
                },
                preserveScroll: true
            });
        }
    };

    if (!isOpen || !usuario) return null;

    return (
        <ModalPortal isOpen={isOpen}>
            <div className="fixed inset-0 z-50 flex items-center justify-center overflow-x-hidden overflow-y-auto outline-none focus:outline-none">
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
            
            <div className="relative w-full max-w-lg mx-auto my-6 z-50">
                <div className="relative flex flex-col w-full bg-white border-0 rounded-lg shadow-lg outline-none focus:outline-none">
                    <div className="flex items-start justify-between p-5 border-b border-solid rounded-t">
                        <h3 className="text-xl font-semibold">
                            Asignar Perfiles
                        </h3>
                        <Tooltip text="Cerrar ventana sin guardar cambios." position="left">
                            <button className="p-1 ml-auto bg-transparent border-0 text-black opacity-50 float-right text-3xl leading-none outline-none focus:outline-none" onClick={onClose}>
                                <span className="bg-transparent text-black opacity-50 h-6 w-6 text-2xl block outline-none">×</span>
                            </button>
                        </Tooltip>
                    </div>

                    <div className="relative p-6 flex-auto">
                        <div className="mb-4 text-gray-700 text-sm">
                            Usuario: <strong>{usuario.name} {usuario.apellido}</strong><br/>
                            <span className="inline-flex items-center gap-1.5">
                                Selecciona los perfiles que deseas asignar a este usuario.
                                <IconoAyuda text="Puede asignar uno o más perfiles; los permisos otorgados se combinarán automáticamente." />
                            </span>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-60 overflow-y-auto border p-2 rounded bg-gray-50">
                                {perfiles.map(p => (
                                    <label key={p.id} className="flex items-center space-x-2 p-2 hover:bg-gray-100 rounded cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="form-checkbox text-blue-600"
                                            checked={data.perfiles_id.includes(p.id)}
                                            onChange={() => handlePerfilChange(p.id)}
                                        />
                                        <span className="text-sm font-medium text-gray-800">{p.nombre}</span>
                                    </label>
                                ))}
                            </div>
                            {errors.perfiles_id && <p className="text-red-500 text-xs italic mt-2">{errors.perfiles_id}</p>}

                            <div className="flex items-center justify-end pt-6">
                                <Tooltip text="Cancelar y cerrar sin modificar los perfiles asignados." position="top">
                                    <button className="text-gray-500 bg-transparent font-bold uppercase px-6 py-2 text-sm outline-none mr-1 mb-1" type="button" onClick={onClose}>Cancelar</button>
                                </Tooltip>
                                <Tooltip
                                    text={processing ? 'Guardando perfiles asignados...' : 'Aplicar los perfiles seleccionados a este usuario.'}
                                    position="top"
                                >
                                    <button className="bg-purple-600 text-white active:bg-purple-700 font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none mr-1 mb-1" type="submit" disabled={processing}>
                                        {processing ? 'Guardando...' : 'Actualizar Perfiles'}
                                    </button>
                                </Tooltip>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </ModalPortal>
    );
}
