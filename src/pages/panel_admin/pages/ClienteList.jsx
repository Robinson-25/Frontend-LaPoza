import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";

export default function ClienteList() {

    const [clientes, setClientes] = useState([]);
    const [busqueda, setBusqueda] = useState("");

    useEffect(() => {

        cargarClientes();

    }, []);

    async function cargarClientes() {

        try {

            const response = await apiFetch(
                "http://127.0.0.1:8000/api/clientes/"
            );

            const data = await response.json();

            setClientes(data);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function eliminarCliente(id) {

        const resultado = await Swal.fire({
            title: "¿Eliminar cliente?",
            text: "Esta acción no se puede deshacer",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar"
        });

        if (!resultado.isConfirmed) return;

        try {

            await apiFetch(

                `http://127.0.0.1:8000/api/clientes/${id}/`,

                { method: "DELETE" }

            );

            Swal.fire({
                icon: "success",
                title: "Cliente eliminado",
                text: "El cliente fue eliminado correctamente",
                confirmButtonColor: "#2563eb"
            });

            cargarClientes();

        }

        catch (error) {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo eliminar el cliente"
            });

            console.log(error);

        }

    }

    const clientesFiltrados = clientes.filter(cliente => {

        const texto = busqueda.toLowerCase();

        return (
            cliente.nombre.toLowerCase().includes(texto) ||
            cliente.correo.toLowerCase().includes(texto) ||
            cliente.telefono?.includes(busqueda)
        );

    });

    // ← AGREGADO
    const hayFiltros = busqueda !== "";

    function limpiarFiltros() {
        setBusqueda("");
    }

    const inicialesAvatar = (nombre) =>
        nombre
            ? nombre.split(" ").map(n => n[0]).slice(0, 2).join("").toUpperCase()
            : "?";

    return (

        <DashboardLayout>

            <div className="p-4 sm:p-6 lg:p-8">

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">

                    <div>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Clientes
                        </h1>

                        <p className="text-sm text-slate-500 mt-0.5">
                            {clientesFiltrados.length} {clientesFiltrados.length === 1 ? "cliente encontrado" : "clientes encontrados"}
                        </p>

                    </div>

                    <Link
                        to="/clientes/nuevo"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-medium text-sm shadow-sm transition-colors inline-flex items-center gap-2 self-start sm:self-auto"
                    >
                        + Nuevo Cliente
                    </Link>

                </div>

                {/* Barra de filtros ← REEMPLAZA al buscador anterior */}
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

                    {hayFiltros && (
                        <button
                            onClick={limpiarFiltros}
                            className="text-sm text-slate-500 hover:text-slate-700 underline underline-offset-2 transition whitespace-nowrap"
                        >
                            Limpiar filtros
                        </button>
                    )}

                </div>

                {/* Tabla escritorio */}
                <div className="hidden md:block bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full text-sm">

                            <thead className="bg-slate-50 border-b border-slate-200">

                                <tr>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Cliente
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Correo
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Teléfono
                                    </th>

                                    <th className="text-right font-semibold text-slate-600 p-3.5">
                                        Acciones
                                    </th>

                                </tr>

                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {clientesFiltrados.map(cliente => (

                                    <tr
                                        key={cliente.id}
                                        className="hover:bg-slate-50/80 transition-colors"
                                    >

                                        <td className="p-3.5">

                                            <div className="flex items-center gap-3">

                                                <span className="font-medium text-slate-700">
                                                    {cliente.nombre}
                                                </span>

                                            </div>

                                        </td>

                                        <td className="p-3.5 text-slate-600">
                                            {cliente.correo}
                                        </td>

                                        <td className="p-3.5 text-slate-600">
                                            {cliente.telefono || <span className="text-slate-300">—</span>}
                                        </td>

                                        <td className="p-3.5">

                                            <div className="flex items-center justify-end gap-2">

                                                <Link
                                                    to={`/clientes/${cliente.id}`}
                                                    className="bg-amber-50 hover:bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                                >
                                                    Editar
                                                </Link>

                                                <button
                                                    onClick={() => eliminarCliente(cliente.id)}
                                                    className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                                >
                                                    Eliminar
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                    {clientesFiltrados.length === 0 && (

                        <div className="text-center py-12 text-slate-400 text-sm">
                            {busqueda
                                ? `Sin resultados para "${busqueda}"`
                                : "Aún no hay clientes registrados."
                            }
                        </div>

                    )}

                </div>

                {/* Cards móvil */}
                <div className="md:hidden space-y-3">

                    {clientesFiltrados.length === 0 && (

                        <div className="text-center py-12 text-slate-400 text-sm bg-white rounded-xl border border-slate-200">
                            {busqueda
                                ? `Sin resultados para "${busqueda}"`
                                : "Aún no hay clientes registrados."
                            }
                        </div>

                    )}

                    {clientesFiltrados.map(cliente => (

                        <div
                            key={cliente.id}
                            className="bg-white rounded-xl border border-slate-200 shadow-sm p-4"
                        >

                            <div className="flex items-center gap-3 mb-3">

                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-sm font-bold text-white shrink-0">
                                    {inicialesAvatar(cliente.nombre)}
                                </div>

                                <div className="min-w-0">

                                    <p className="font-semibold text-slate-800 text-sm truncate">
                                        {cliente.nombre}
                                    </p>

                                    <p className="text-xs text-slate-500 truncate">
                                        {cliente.correo}
                                    </p>

                                </div>

                            </div>

                            <p className="text-xs text-slate-500 mb-4">
                                <span className="text-slate-400">Teléfono: </span>
                                {cliente.telefono || "—"}
                            </p>

                            <div className="flex gap-2">

                                <Link
                                    to={`/clientes/${cliente.id}`}
                                    className="flex-1 text-center bg-amber-50 hover:bg-amber-100 text-amber-700 py-2 rounded-lg text-xs font-medium transition-colors"
                                >
                                    Editar
                                </Link>

                                <button
                                    onClick={() => eliminarCliente(cliente.id)}
                                    className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg text-xs font-medium transition-colors"
                                >
                                    Eliminar
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </DashboardLayout>

    );

}