import React from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Detalle({ auth, usuario }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Detalle de Usuario</h2>}
        >
            <Head title={`Detalle: ${usuario.name}`} />

            <div className="py-12">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-4">
                        <Link href="/admin/usuarios" className="text-blue-600 hover:text-blue-800 flex items-center">
                            &larr; Volver a Usuarios
                        </Link>
                    </div>

                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <div className="flex items-center justify-between border-b pb-4 mb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900">{usuario.name} {usuario.apellido}</h3>
                                <p className="text-gray-500">{usuario.email}</p>
                            </div>
                            <div>
                                <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${usuario.estado ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {usuario.estado ? 'Usuario Activo' : 'Usuario Inactivo'}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Información Personal y de Contacto */}
                            <div>
                                <h4 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-3">Información de Contacto</h4>
                                <ul className="space-y-2 text-gray-700">
                                    <li><span className="font-medium">Teléfono / Celular:</span> {usuario.telefono || 'No registrado'}</li>
                                    <li><span className="font-medium">Matrícula:</span> {usuario.matricula || 'No registrada'}</li>
                                    <li><span className="font-medium">Fecha de Alta:</span> {new Date(usuario.created_at).toLocaleDateString()}</li>
                                </ul>
                            </div>

                            {/* Ubicación y Estructura */}
                            <div>
                                <h4 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-3">Ubicación Organizacional</h4>
                                <ul className="space-y-2 text-gray-700">
                                    <li><span className="font-medium">Sede Asignada:</span> {usuario.sede ? usuario.sede.nombre : 'Sin sede'}</li>
                                    <li><span className="font-medium">Área Técnica:</span> {usuario.area ? usuario.area.nombre : 'Sin área'}</li>
                                </ul>
                            </div>
                        </div>

                        {/* Perfiles de Seguridad */}
                        <div className="mt-8">
                            <h4 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-3">Perfiles y Accesos de Seguridad</h4>
                            <div className="bg-gray-50 rounded p-4">
                                {usuario.perfiles && usuario.perfiles.length > 0 ? (
                                    <div className="flex flex-wrap gap-2">
                                        {usuario.perfiles.map(p => (
                                            <div key={p.id} className="bg-white border border-purple-200 px-4 py-2 rounded shadow-sm flex flex-col">
                                                <span className="text-purple-800 font-medium">{p.nombre}</span>
                                                <span className="text-xs text-gray-500">{p.descripcion}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500">Este usuario no tiene ningún perfil asignado actualmente. No podrá acceder a módulos restringidos.</p>
                                )}
                            </div>
                        </div>

                        {/* Historial o Auditorías (Mock) */}
                        <div className="mt-8">
                            <h4 className="text-lg font-semibold text-gray-800 border-b pb-2 mb-3">Historial de Actividad Reciente</h4>
                            <div className="bg-blue-50 border border-blue-100 rounded p-4 text-sm text-blue-800">
                                <p>Nota: El registro histórico detallado de acciones estará disponible en la fase de "Auditoría" (RF-3.8).</p>
                                <ul className="list-disc pl-5 mt-2 text-gray-600">
                                    <li>Cuenta creada el {new Date(usuario.created_at).toLocaleDateString()}</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
