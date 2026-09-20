import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router } from '@inertiajs/react';
import ModalFormularioUsuario from './Components/ModalFormularioUsuario';
import ModalAsignarPerfiles from './Components/ModalAsignarPerfiles';

export default function Index({ auth, usuarios, filters, sedes, areas, perfiles }) {
    const [isFormModalOpen, setIsFormModalOpen] = useState(false);
    const [isPerfilModalOpen, setIsPerfilModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const [search, setSearch] = useState(filters.search || '');
    const [sedeId, setSedeId] = useState(filters.sede_id || '');
    const [areaId, setAreaId] = useState(filters.area_id || '');

    const handleFilter = () => {
        router.get('/admin/usuarios', {
            search,
            sede_id: sedeId,
            area_id: areaId
        }, { preserveState: true });
    };

    const handleCreate = () => {
        setSelectedUser(null);
        setIsFormModalOpen(true);
    };

    const handleEdit = (usuario) => {
        setSelectedUser(usuario);
        setIsFormModalOpen(true);
    };

    const handleAssignProfiles = (usuario) => {
        setSelectedUser(usuario);
        setIsPerfilModalOpen(true);
    };

    const handleToggleStatus = (usuario) => {
        const action = usuario.estado ? 'deshabilitar' : 'activar';
        if (confirm(`¿Estás seguro de que deseas ${action} a "${usuario.name}"?`)) {
            router.put(`/admin/usuarios/${usuario.id}/estado`, {}, {
                preserveScroll: true
            });
        }
    };

    const viewDetails = (usuario) => {
        router.get(`/admin/usuarios/${usuario.id}/detalle`);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Gestión de Usuarios</h2>}
        >
            <Head title="Usuarios" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex flex-col md:flex-row justify-between items-center mb-6 space-y-4 md:space-y-0">
                            <h3 className="text-lg font-medium text-gray-900">Listado de Usuarios</h3>
                            <button
                                onClick={handleCreate}
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                            >
                                + Nuevo Usuario
                            </button>
                        </div>

                        {/* Filtros */}
                        <div className="mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
                            <input
                                type="text"
                                placeholder="Buscar por nombre o apellido..."
                                className="border-gray-300 rounded-md shadow-sm"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <select
                                className="border-gray-300 rounded-md shadow-sm"
                                value={sedeId}
                                onChange={(e) => setSedeId(e.target.value)}
                            >
                                <option value="">Todas las Sedes</option>
                                {sedes.map(s => (
                                    <option key={s.id} value={s.id}>{s.nombre}</option>
                                ))}
                            </select>
                            <select
                                className="border-gray-300 rounded-md shadow-sm"
                                value={areaId}
                                onChange={(e) => setAreaId(e.target.value)}
                            >
                                <option value="">Todas las Áreas</option>
                                {areas.map(a => (
                                    <option key={a.id} value={a.id}>{a.nombre}</option>
                                ))}
                            </select>
                            <button
                                onClick={handleFilter}
                                className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
                            >
                                Filtrar
                            </button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre Completo</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contacto</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ubicación</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Perfiles</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {usuarios.data.map((usuario) => (
                                        <tr key={usuario.id}>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="font-medium text-gray-900">{usuario.name} {usuario.apellido}</div>
                                                <div className="text-sm text-gray-500">Mat: {usuario.matricula || 'N/A'}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{usuario.email}</div>
                                                <div className="text-sm text-gray-500">{usuario.telefono || 'Sin teléfono'}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">{usuario.sede ? usuario.sede.nombre : 'Sin Sede'}</div>
                                                <div className="text-sm text-gray-500">{usuario.area ? usuario.area.nombre : 'Sin Área'}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-wrap gap-1">
                                                    {usuario.perfiles && usuario.perfiles.map(p => (
                                                        <span key={p.id} className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-800">
                                                            {p.nombre}
                                                        </span>
                                                    ))}
                                                    {(!usuario.perfiles || usuario.perfiles.length === 0) && (
                                                        <span className="text-xs text-gray-400">Sin perfil</span>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <button
                                                    onClick={() => handleToggleStatus(usuario)}
                                                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full hover:opacity-80 transition ${usuario.estado ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                                                >
                                                    {usuario.estado ? 'Activo' : 'Inactivo'}
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <button onClick={() => viewDetails(usuario)} className="text-blue-600 hover:text-blue-900 mr-3">Detalle</button>
                                                <button onClick={() => handleAssignProfiles(usuario)} className="text-purple-600 hover:text-purple-900 mr-3">Perfiles</button>
                                                <button onClick={() => handleEdit(usuario)} className="text-indigo-600 hover:text-indigo-900">Editar</button>
                                            </td>
                                        </tr>
                                    ))}
                                    {usuarios.data.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="px-6 py-4 text-center text-sm text-gray-500">
                                                No se encontraron usuarios.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Paginación simple */}
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-sm text-gray-700">
                                Mostrando {usuarios.from || 0} a {usuarios.to || 0} de {usuarios.total}
                            </span>
                            <div className="flex gap-2">
                                {usuarios.links.map((link, index) => (
                                    <button
                                        key={index}
                                        onClick={() => link.url && router.get(link.url)}
                                        disabled={!link.url || link.active}
                                        className={`px-3 py-1 border rounded ${link.active ? 'bg-blue-50 border-blue-500 text-blue-600' : 'bg-white text-gray-700 hover:bg-gray-50'} ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            <ModalFormularioUsuario
                isOpen={isFormModalOpen}
                onClose={() => setIsFormModalOpen(false)}
                usuario={selectedUser}
                sedes={sedes}
                areas={areas}
                perfiles={perfiles}
            />

            <ModalAsignarPerfiles
                isOpen={isPerfilModalOpen}
                onClose={() => setIsPerfilModalOpen(false)}
                usuario={selectedUser}
                perfiles={perfiles}
            />
        </AuthenticatedLayout>
    );
}
