import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";

export default function AdminList() {

    const [admins, setAdmins] = useState([]);
    const [busqueda, setBusqueda] = useState("");       
    const [estadoFiltro, setEstadoFiltro] = useState(""); 

    useEffect(() => {
        
    cargarAdmins();

    }, [busqueda, estadoFiltro]);

    async function cargarAdmins() {

        try {

            const params = new URLSearchParams();

            if (busqueda.trim() !== "") {
                params.append("busqueda", busqueda);
            }

            if (estadoFiltro !== "") {
                params.append("estado", estadoFiltro);
            }

            const response = await apiFetch(
                `http://127.0.0.1:8000/api/admins/?${params.toString()}`
            );

            const data = await response.json();

            setAdmins(data);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function eliminarAdmin(id) {

        const resultado = await Swal.fire({

            title: "¿Eliminar recepcionista?",

            text: "Esta acción no se puede deshacer",

            icon: "warning",

            showCancelButton: true,

            confirmButtonColor: "#dc2626",

            cancelButtonColor: "#6b7280",

            confirmButtonText: "Sí, eliminar",

            cancelButtonText: "Cancelar"

        });

        if (!resultado.isConfirmed) {

            return;

        }

        try {

            await apiFetch(

                `http://127.0.0.1:8000/api/admins/${id}/`,

                {

                    method: "DELETE"

                }

            );

            Swal.fire({

                icon: "success",

                title: "Recepcionista eliminado",

                text: "El recepcionista fue eliminado correctamente",

                confirmButtonColor: "#2563eb"

            });

            cargarAdmins();

        }

        catch (error) {

            Swal.fire({

                icon: "error",

                title: "Error",

                text: "No se pudo eliminar el recepcionista"

            });

            console.log(error);

        }

    }

    const adminsFiltrados = admins;
    
    const hayFiltros = busqueda !== "" || estadoFiltro !== "";

    function limpiarFiltros() {
        setBusqueda("");
        setEstadoFiltro("");
    }

    return (

        <DashboardLayout>

            <div className="p-6 sm:p-8">

                <div className="flex items-center justify-between mb-6 flex-wrap gap-3">

                    <div>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Recepcionistas
                        </h1>

                        <p className="text-sm text-slate-500 mt-0.5">
                            {adminsFiltrados.length} {adminsFiltrados.length === 1 ? "recepcionista registrado" : "recepcionistas registrados"}
                        </p>

                    </div>

                    <Link
                        to="/superadmin/admins/nuevo"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-medium text-sm shadow-sm transition-colors inline-flex items-center gap-2"
                    >
                        + Nuevo Recepcionista
                    </Link>

                </div>

                
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 mb-5 flex flex-col sm:flex-row gap-3 items-start sm:items-center">

                    <div className="relative flex-1 w-full">

                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Buscar por nombre, correo o teléfono..."
                            className="border border-slate-300 rounded-lg pl-9 pr-4 py-2.5 w-full text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />

                    </div>

                    <select
                        className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition w-full sm:w-auto"
                        value={estadoFiltro}
                        onChange={(e) => setEstadoFiltro(e.target.value)}
                    >
                        <option value="">Todos los estados</option>
                        <option value="ACTIVO">Activo</option>
                        <option value="INACTIVO">Inactivo</option>
                    </select>

                    {hayFiltros && (
                        <button
                            onClick={limpiarFiltros}
                            className="text-sm text-slate-500 hover:text-slate-700 underline underline-offset-2 transition whitespace-nowrap"
                        >
                            Limpiar filtros
                        </button>
                    )}

                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full text-sm">

                            <thead className="bg-slate-50 border-b border-slate-200">

                                <tr>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Nombre
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Correo
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Teléfono
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Estado
                                    </th>

                                    <th className="text-right font-semibold text-slate-600 p-3.5">
                                        Acciones
                                    </th>

                                </tr>

                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {
                                    adminsFiltrados.map(admin => (

                                        <tr
                                            key={admin.id}
                                            className="hover:bg-slate-50/80 transition-colors"
                                        >

                                            <td className="p-3.5 font-medium text-slate-700">
                                                {admin.nombre}
                                            </td>

                                            <td className="p-3.5 text-slate-600">
                                                {admin.correo}
                                            </td>

                                            <td className="p-3.5 text-slate-600">
                                                {admin.telefono}
                                            </td>

                                            <td className="p-3.5">

                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${
                                                    admin.activo
                                                        ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                                                        : "bg-slate-100 text-slate-500 ring-slate-400/20"
                                                }`}>
                                                    {admin.activo ? "Activo" : "Inactivo"}
                                                </span>

                                            </td>

                                            <td className="p-3.5">

                                                <div className="flex items-center justify-end gap-2">

                                                    <Link
                                                        to={`/superadmin/admins/${admin.id}`}
                                                        className="bg-amber-50 hover:bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                                    >
                                                        Editar
                                                    </Link>

                                                    <button
                                                        onClick={() => eliminarAdmin(admin.id)}
                                                        className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                                    >
                                                        Eliminar
                                                    </button>

                                                </div>

                                            </td>

                                        </tr>

                                    ))
                                }

                            </tbody>

                        </table>

                    </div>

                    {adminsFiltrados.length === 0 && (

                        <div className="text-center py-12 text-slate-400 text-sm">
                            {hayFiltros
                                ? "Sin resultados para los filtros aplicados."
                                : "Aún no hay recepcionistas registrados."
                            }
                        </div>

                    )}

                </div>

            </div>

        </DashboardLayout>

    );

}