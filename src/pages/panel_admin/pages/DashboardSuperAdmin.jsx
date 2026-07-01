import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import CardDashboard from "../components/CardDashboard";
import GraficoPagos from "../components/GraficoPagos";
import GraficoMetodosPago from "../components/GraficoMetodosPago";
import GraficoIngresosMetodo from "../components/GraficoIngresosMetodo";
import GraficoReservasFecha from "../components/GraficoReservasFecha";
import { apiFetch } from "../services/api";

export default function DashboardSuperAdmin() {

    const [datos, setDatos] = useState({
        total_usuarios: 0,
        total_reservas: 0,
        reservas_pendientes: 0,
        reservas_pagadas: 0,
        reservas_canceladas: 0,
        ingresos_totales: 0,
        metodos_pago: [],
        ingresos_metodo: [],
        reservas_por_fecha: []
    });

    const [mes, setMes] = useState(new Date().getMonth() + 1);
    const [anio, setAnio] = useState(new Date().getFullYear());

    useEffect(() => { cargarDashboard(); }, [mes, anio]);

    async function cargarDashboard() {
        try {
            const response = await apiFetch(
                `http://127.0.0.1:8000/api/dashboard/?mes=${mes}&anio=${anio}`
            );
            const data = await response.json();
            setDatos(data);
        } catch (error) {
            console.log(error);
        }
    }

    const meses = [
        "Enero","Febrero","Marzo","Abril","Mayo","Junio",
        "Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"
    ];

    return (

        <DashboardLayout>

            {/* Contenedor que ocupa exactamente el viewport sin scroll */}
            <div className="h-screen flex flex-col gap-4 p-6 overflow-hidden">

                {/* Header */}
                <div className="flex items-center justify-between shrink-0">

                    <div>
                        <h1 className="text-lg font-bold text-slate-800 tracking-tight">
                            Dashboard
                        </h1>
                        <p className="text-xs text-slate-400 mt-0.5">
                            {meses[mes - 1]} {anio}
                        </p>
                    </div>

                    <div className="flex items-center gap-2">

                        <select
                            className="border border-slate-200 bg-white rounded-lg px-3 py-1.5 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition shadow-sm"
                            value={mes}
                            onChange={(e) => setMes(e.target.value)}
                        >
                            {meses.map((nombre, i) => (
                                <option key={i + 1} value={i + 1}>{nombre}</option>
                            ))}
                        </select>

                        <input
                            type="number"
                            className="border border-slate-200 bg-white rounded-lg px-3 py-1.5 text-sm text-slate-600 w-20 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition shadow-sm"
                            value={anio}
                            onChange={(e) => setAnio(e.target.value)}
                        />

                    </div>

                </div>

                {/* Cards — altura fija */}
                <div className="grid grid-cols-6 gap-3 shrink-0">

                    <CardDashboard
                        titulo="Usuarios"
                        valor={datos.total_usuarios}
                        link="/clientes"
                        icono="fi fi-sr-user"
                        color="slate"
                    />
                    <CardDashboard
                        titulo="Reservas"
                        valor={datos.total_reservas}
                        link="/reservas"
                        icono="fi fi-br-calendar-pen"
                        color="emerald"
                    />
                    <CardDashboard
                        titulo="Pendientes"
                        valor={datos.reservas_pendientes}
                        link="/reservas"
                        icono="fi fi-br-hourglass-end"
                        color="amber"
                    />
                    <CardDashboard
                        titulo="Pagadas"
                        valor={datos.reservas_pagadas}
                        link="/pagos"
                        icono="fi fi-ss-wallet-arrow"
                        color="emerald"
                    />
                    <CardDashboard
                        titulo="Canceladas"
                        valor={datos.reservas_canceladas}
                        link="/reservas"
                        icono="fi fi-sr-circle-xmark"
                        color="red"
                    />
                    <CardDashboard
                        titulo="Ingresos"
                        valor={`S/. ${datos.ingresos_totales}`}
                        link="/pagos"
                        icono="fi fi-sr-money-bill-wave"
                        color="emerald"
                    />

                </div>

                {/* Gráficos — ocupan el resto del espacio disponible */}
                <div className="flex-1 grid grid-cols-3 gap-3 min-h-0">

                    {/* Reservas por fecha — 2/3 */}
                    <div className="col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col min-h-0">

                        <div className="flex items-center justify-between mb-3 shrink-0">
                            <div>
                                <h2 className="text-sm font-semibold text-slate-800">
                                    Reservas por fecha
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Actividad diaria · {meses[mes - 1]} {anio}
                                </p>
                            </div>
                            <span className="text-xs text-emerald-600 font-medium bg-emerald-50 px-2.5 py-1 rounded-full">
                                {datos.total_reservas} total
                            </span>
                        </div>

                        <div className="flex-1 min-h-0">
                            <GraficoReservasFecha reservas={datos.reservas_por_fecha} />
                        </div>

                    </div>

                    {/* Donut — 1/3 */}
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col min-h-0">

                        <div className="mb-3 shrink-0">
                            <h2 className="text-sm font-semibold text-slate-800">
                                Estado de pagos
                            </h2>
                            <p className="text-xs text-slate-400">
                                Pendientes vs pagados
                            </p>
                        </div>

                        <div className="flex-1 flex items-center justify-center min-h-0">
                            <GraficoPagos
                                pagosPendientes={datos.reservas_pendientes}
                                pagosCompletados={datos.reservas_pagadas}
                            />
                        </div>

                        <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-center shrink-0">
                            <div>
                                <p className="text-base font-bold text-slate-800">{datos.reservas_pagadas}</p>
                                <p className="text-xs text-slate-400">Pagadas</p>
                            </div>
                            <div>
                                <p className="text-base font-bold text-slate-800">{datos.reservas_pendientes}</p>
                                <p className="text-xs text-slate-400">Pendientes</p>
                            </div>
                        </div>

                    </div>

                </div>

                {/* Fila inferior — altura fija proporcional */}
                <div className="grid grid-cols-2 gap-3 shrink-0" style={{ height: "26%" }}>

                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col min-h-0">

                        <div className="mb-2 shrink-0">
                            <h2 className="text-sm font-semibold text-slate-800">
                                Métodos de pago
                            </h2>
                            <p className="text-xs text-slate-400">
                                Distribución por canal
                            </p>
                        </div>

                        <div className="flex-1 min-h-0">
                            <GraficoMetodosPago metodos={datos.metodos_pago} />
                        </div>

                    </div>

                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col min-h-0">

                        <div className="flex items-center justify-between mb-2 shrink-0">
                            <div>
                                <h2 className="text-sm font-semibold text-slate-800">
                                    Ingresos por método
                                </h2>
                                <p className="text-xs text-slate-400">
                                    Monto acumulado · {meses[mes - 1]} {anio}
                                </p>
                            </div>
                            <span className="text-xs font-semibold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200">
                                S/. {datos.ingresos_totales}
                            </span>
                        </div>

                        <div className="flex-1 min-h-0">
                            <GraficoIngresosMetodo ingresos={datos.ingresos_metodo} />
                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

}