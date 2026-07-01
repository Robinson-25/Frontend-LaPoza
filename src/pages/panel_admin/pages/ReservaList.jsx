import { useEffect, useState, useContext } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function ReservaList() {

    const [reservas, setReservas] = useState([]);
    const { user } = useContext(AuthContext);

    const [busqueda, setBusqueda] = useState("");
    const [estadoFiltro, setEstadoFiltro] = useState("");
    const hoy = new Date().toISOString().split("T")[0];
    const [fechaFiltro, setFechaFiltro] = useState(hoy);
    
    const estadoBadge = (estado) => {

        const estilos = {

            Pendiente: "bg-amber-50 text-amber-700 ring-amber-600/20",
            Pagado: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
            Cancelado: "bg-red-50 text-red-700 ring-red-600/20"

        };

        return estilos[estado] || "bg-slate-50 text-slate-600 ring-slate-500/20";

    };

    useEffect(() => {

        cargarReservas();

    }, [busqueda, estadoFiltro, fechaFiltro]);

    async function cargarReservas() {

        try {

            const params = new URLSearchParams();

            if (busqueda) {
                params.append("busqueda", busqueda);
            }

            if (estadoFiltro) {
                params.append("estado", estadoFiltro);
            }

            if (fechaFiltro) {
                params.append("fecha", fechaFiltro);
            }

            const response = await apiFetch(

                `http://127.0.0.1:8000/api/reservas/?${params.toString()}`

            );

            const data = await response.json();

            setReservas(data);

        }

        catch (error) {

            console.log(error);

        }

    }
    async function cancelarReserva(id) {

        const resultado = await Swal.fire({
            title: "¿Cancelar reserva?",
            text: "La reserva se marcará como cancelada",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Sí, cancelar",
            cancelButtonText: "No"
        });

        if (!resultado.isConfirmed) return;

        try {

            const response = await apiFetch(
                `http://127.0.0.1:8000/api/reservas/${id}/`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        estado: "Cancelado"
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "No se pudo cancelar la reserva");
            }

            Swal.fire({
                icon: "success",
                title: "Reserva cancelada",
                text: "La reserva fue cancelada correctamente",
                confirmButtonColor: "#2563eb"
            });

            cargarReservas();

        } catch (error) {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message,
                confirmButtonColor: "#dc2626"
            });

        }
    }

    async function reactivarReserva(id) {

        const resultado = await Swal.fire({

            title: "¿Reactivar reserva?",

            text: "La reserva volverá al estado Pendiente",

            icon: "question",

            showCancelButton: true,

            confirmButtonColor: "#2563eb",

            cancelButtonColor: "#6b7280",

            confirmButtonText: "Sí, reactivar",

            cancelButtonText: "Cancelar"

        });

        if (!resultado.isConfirmed) {

            return;

        }

        try {

            const response = await apiFetch(

                `http://127.0.0.1:8000/api/reservas/${id}/`,

                {

                    method: "PATCH",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify({

                        estado: "Pendiente"

                    })

                }

            );

            const data = await response.json();

            if (!response.ok) {

                throw new Error(
                    data.detail ||
                    data.hora?.[0] ||
                    data.estado?.[0] ||
                    "No se pudo reactivar la reserva."
                );

            }

            Swal.fire({

                icon: "success",

                title: "Reserva reactivada",

                text: data.detail,

                confirmButtonColor: "#2563eb"

            });

            cargarReservas();

        }

        catch (error) {

            Swal.fire({

                icon: "error",

                title: "Error",

                text: error.message,

                confirmButtonColor: "#2563eb"

            });

        }

    }

    const reservasFiltradas = reservas;

    const hayFiltros = busqueda || estadoFiltro || fechaFiltro !== hoy;

    function limpiarFiltros() {
        setBusqueda("");
        setEstadoFiltro("");
        setFechaFiltro(hoy);
    }

    return (

        <DashboardLayout>

            <div className="p-6 sm:p-8">

                <div className="flex items-center justify-between mb-6 flex-wrap gap-3">

                    <div>

                        <h1 className="text-2xl font-bold text-slate-800">

                            Reservas

                        </h1>

                        <p className="text-sm text-slate-500 mt-0.5">

                            {reservasFiltradas.length} {reservasFiltradas.length === 1 ? "reserva encontrada" : "reservas encontradas"}

                        </p>

                    </div>

                    <Link
                        to="/reservas/nueva"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2.5 rounded-lg font-medium text-sm shadow-sm transition-colors inline-flex items-center gap-2"
                    >

                        + Nueva Reserva

                    </Link>

                </div>

                {/* Filtros */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 mb-5 flex flex-col sm:flex-row gap-3 items-start sm:items-center">

                    <div className="relative flex-1 w-full">

                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Buscar por código, usuario, hora, tipo reserva, estado..."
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
                        <option value="Pendiente">Pendiente</option>
                        <option value="Pagado">Pagado</option>
                        <option value="Cancelado">Cancelado</option>
                        <option value="Cancelado por reembolso">Cancelado por reembolso</option>
                    </select>

                    <input
                        type="date"
                        className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition w-full sm:w-auto"
                        value={fechaFiltro}
                        onChange={(e) => setFechaFiltro(e.target.value)}
                    />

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
                                        Código
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Usuario
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Fecha
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Hora
                                    </th>

                                    <th className="text-left font-semibold text-slate-600 p-3.5">
                                        Tipo Reserva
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

                                    reservasFiltradas.map(reserva => (

                                        <tr
                                            key={reserva.id}
                                            className="hover:bg-slate-50/80 transition-colors"
                                        >

                                            <td className="p-3.5 font-medium text-slate-700">

                                                {reserva.codigo_reserva}

                                            </td>

                                            <td className="p-3.5 text-slate-600">

                                                {reserva.usuario_nombre}

                                            </td>

                                            <td className="p-3.5 text-slate-600">

                                                {reserva.fecha}

                                            </td>

                                            <td className="p-3.5 text-slate-600">

                                                {reserva.hora}

                                            </td>

                                            <td className="p-3.5 text-slate-600">

                                                {reserva.tipo_reserva}

                                            </td>

                                            <td className="p-3.5">

                                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${estadoBadge(reserva.estado)}`}>

                                                    {reserva.estado}

                                                </span>

                                            </td>

                                            <td className="p-3.5">

                                                <div className="flex items-center justify-end gap-2">

                                                    <Link
                                                        to={`/reservas/${reserva.id}`}
                                                        className="bg-amber-50 hover:bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                                    >

                                                        Detalle

                                                    </Link>

                                                    {
                                                        reserva.estado === "Pendiente" &&

                                                        <Link
                                                            to={`/reservas/${reserva.id}/pagar`}
                                                            className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                                        >

                                                            Pagar

                                                        </Link>
                                                    }

                                                    {
                                                        reserva.estado === "Pendiente" &&

                                                        <button
                                                            onClick={() => cancelarReserva(reserva.id)}
                                                            className="bg-red-50 hover:bg-red-100 text-red-700 px-3 py-1.5 rounded-lg text-xs font-medium"
                                                        >
                                                            Cancelar
                                                        </button>
                                                    }

                                                    {
                                                        reserva.estado === "Cancelado" &&
                                                        user?.rol === "SUPERADMIN" &&
                                                        reserva.fecha >= hoy &&

                                                        <button
                                                            onClick={() => reactivarReserva(reserva.id)}
                                                            className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-xs font-medium"
                                                        >
                                                            Reactivar
                                                        </button>
                                                    }

                                                </div>

                                            </td>

                                        </tr>

                                    ))

                                }

                            </tbody>

                        </table>

                    </div>

                    {

                        reservasFiltradas.length === 0 && (

                            <div className="text-center py-12 text-slate-400 text-sm">

                                {hayFiltros
                                    ? "Sin resultados para los filtros aplicados."
                                    : "Aún no hay reservas registradas."
                                }

                            </div>

                        )

                    }

                </div>

            </div>

        </DashboardLayout>

    );

}