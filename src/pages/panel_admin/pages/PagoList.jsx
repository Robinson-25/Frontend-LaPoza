import { useEffect, useState, useContext } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";
import { AuthContext } from "../context/AuthContext";

export default function PagoList() {

    const { user } = useContext(AuthContext);
    const [pagos, setPagos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [estadoFiltro, setEstadoFiltro] = useState("");

    const hoy = new Date().toISOString().split("T")[0];
    const [fechaFiltro, setFechaFiltro] = useState(hoy);

    useEffect(() => {

        cargarPagos();

    },  [busqueda, estadoFiltro, fechaFiltro]);

    async function cargarPagos() {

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
                `http://127.0.0.1:8000/api/pagos/?${params.toString()}`
            );

            const data = await response.json();

            setPagos(data);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function eliminarPago(id, codigoOperacion) {

        const resultado = await Swal.fire({
            title: "¿Reembolsar pago?",
            text: "El pago será reembolsado.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Sí, reembolsar",
            cancelButtonText: "Cancelar"
        });

        if (!resultado.isConfirmed) return;

        try {
            const esMpId = codigoOperacion && /^\d{8,}$/.test(codigoOperacion);

            if (esMpId) {
                const mpRes = await fetch(
                    `http://localhost:8080/pagos/reembolsar/${codigoOperacion}`,
                    { method: "POST" }
                );
                const mpData = await mpRes.json();

                if (!mpRes.ok) {
                    throw new Error(mpData.error || "Error al reembolsar en Mercado Pago");
                }
            }

            const response = await apiFetch(
                `http://127.0.0.1:8000/api/pagos/${id}/`,
                { method: "DELETE" }
            );
            const data = await response.json();

            if (!response.ok) throw new Error(data.detail);

            Swal.fire({
                icon: "success",
                title: "Reembolso exitoso",
                text: esMpId
                    ? "El dinero fue devuelto automáticamente al cliente."
                    : "Pago marcado como reembolsado. Recuerda devolver el dinero manualmente.",
                confirmButtonColor: "#2563eb"
            });

            cargarPagos();

        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: error.message,
                confirmButtonColor: "#dc2626"
            });
        }
    }

    const pagosFiltrados = pagos;

    const hayFiltros = busqueda || estadoFiltro || fechaFiltro !== hoy;

    function limpiarFiltros() {
        setBusqueda("");
        setEstadoFiltro("");
        setFechaFiltro(hoy);
    }

    const estadoBadge = (estado) => {

        const estilos = {
            PENDIENTE: "bg-amber-50 text-amber-700 ring-amber-600/20",
            PAGADO:    "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
            REEMBOLSADO: "bg-red-50 text-red-700 ring-red-600/20"
        };

        return estilos[estado] || "bg-slate-50 text-slate-600 ring-slate-500/20";

    };

    const metodoBadge = (metodo) => {

        const estilos = {
            EFECTIVO:      "bg-blue-50 text-blue-700 ring-blue-600/20",
            TRANSFERENCIA: "bg-violet-50 text-violet-700 ring-violet-600/20"
        };

        return estilos[metodo] || "bg-slate-50 text-slate-600 ring-slate-500/20";

    };

    return (

        <DashboardLayout>

            <div className="p-4 sm:p-6 lg:p-8">

                {/* Header */}
                <div className="flex items-center justify-between mb-5">

                    <div>
                        <h1 className="text-2xl font-bold text-slate-800">Pagos</h1>
                        <p className="text-sm text-slate-500 mt-0.5">
                            {pagosFiltrados.length} {pagosFiltrados.length === 1 ? "pago encontrado" : "pagos encontrados"}
                        </p>
                    </div>

                </div>

                {/* Barra de filtros */}

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 mb-5 flex flex-col sm:flex-row gap-3 items-start sm:items-center">

                    <div className="relative flex-1 w-full">

                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Buscar por código reserva, monto, método, estado, operación..."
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
                        <option value="PAGADO">PAGADO</option>
                        <option value="REEMBOLSADO">REEMBOLSADO</option>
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

                {/* Tabla escritorio */}
                <div className="hidden md:block bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full text-sm">

                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Código Reserva</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Monto</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Método</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Estado</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Código Operación</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Fecha Pago</th>
                                    <th className="text-right font-semibold text-slate-600 p-3.5">Acciones</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {pagosFiltrados.map(pago => (

                                    <tr key={pago.id} className="hover:bg-slate-50/80 transition-colors">

                                        <td className="p-3.5 font-medium text-slate-700">
                                            {pago.codigo_reserva}
                                        </td>

                                        <td className="p-3.5 font-semibold text-emerald-700">
                                            S/. {Number(pago.monto).toFixed(2)}
                                        </td>

                                        <td className="p-3.5">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${metodoBadge(pago.metodo_pago)}`}>
                                                {pago.metodo_pago}
                                            </span>
                                        </td>

                                        <td className="p-3.5">
                                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${estadoBadge(pago.estado)}`}>
                                                {pago.estado}
                                            </span>
                                        </td>

                                        <td className="p-3.5 text-slate-500 font-mono text-xs">
                                            {pago.codigo_operacion || <span className="text-slate-300">—</span>}
                                        </td>

                                        <td className="p-3.5 text-slate-600">
                                            {new Date(pago.fecha_pago).toLocaleString("es-PE", {
                                                day: "2-digit",
                                                month: "2-digit",
                                                year: "numeric",
                                                hour: "2-digit",
                                                minute: "2-digit"
                                            })}
                                        </td>

                                        <td className="p-3.5 text-right">
                                            {pago.estado === "PAGADO" &&
                                                (
                                                    pago.metodo_pago === "EFECTIVO" ||
                                                    (pago.metodo_pago === "TRANSFERENCIA" &&
                                                    user?.rol === "SUPERADMIN")
                                                ) && (
                                                    <button
                                                        onClick={() => eliminarPago(pago.id, pago.codigo_operacion)}
                                                        className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                                                    >
                                                        Reembolsar
                                                    </button>
                                            )}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                    {pagosFiltrados.length === 0 && (
                        <div className="text-center py-12 text-slate-400 text-sm">
                            {hayFiltros
                                ? "Sin resultados para los filtros aplicados."
                                : "Aún no hay pagos registrados."
                            }
                        </div>
                    )}

                </div>

                {/* Cards móvil */}
                <div className="md:hidden space-y-3">

                    {pagosFiltrados.length === 0 && (
                        <div className="text-center py-12 text-slate-400 text-sm bg-white rounded-xl border border-slate-200">
                            {hayFiltros
                                ? "Sin resultados para los filtros aplicados."
                                : "Aún no hay pagos registrados."
                            }
                        </div>
                    )}

                    {pagosFiltrados.map(pago => (

                        <div key={pago.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">

                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="text-xs text-slate-500 mb-0.5">Código reserva</p>
                                    <p className="font-semibold text-slate-800 text-sm">{pago.codigo_reserva}</p>
                                </div>
                                <span className="text-base font-bold text-emerald-700">
                                    S/. {Number(pago.monto).toFixed(2)}
                                </span>
                            </div>

                            <div className="flex items-center gap-2 flex-wrap">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${estadoBadge(pago.estado)}`}>
                                    {pago.estado}
                                </span>
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${metodoBadge(pago.metodo_pago)}`}>
                                    {pago.metodo_pago}
                                </span>
                            </div>

                            <div className="text-xs text-slate-500 space-y-1">
                                <p>
                                    <span className="text-slate-400">Operación: </span>
                                    <span className="font-mono">{pago.codigo_operacion || "—"}</span>
                                </p>
                                <p>
                                    <span className="text-slate-400">Fecha: </span>
                                    {new Date(pago.fecha_pago).toLocaleString("es-PE", {
                                        day: "2-digit", month: "2-digit", year: "numeric",
                                        hour: "2-digit", minute: "2-digit"
                                    })}
                                </p>
                            </div>

                            {pago.estado === "PAGADO" &&
                                (
                                    pago.metodo_pago === "EFECTIVO" ||
                                    (pago.metodo_pago === "TRANSFERENCIA" &&
                                    user?.rol === "SUPERADMIN")
                                ) && (
                                    <button
                                        onClick={() => eliminarPago(pago.id, pago.codigo_operacion)}
                                        className="w-full bg-red-50 hover:bg-red-100 text-red-600 py-2 rounded-lg text-xs font-medium transition-colors"
                                    >
                                        Reembolsar
                                    </button>
                            )}

                        </div>

                    ))}

                </div>

            </div>

        </DashboardLayout>

    );

}