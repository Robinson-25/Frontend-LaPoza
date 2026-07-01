import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import CardDashboard from "../components/CardDashboard";
import { apiFetch } from "../services/api";

export default function DashboardAdmin() {

    const [datos, setDatos] = useState({
        total_usuarios: 0,
        total_reservas: 0,
        reservas_pendientes: 0,
        reservas_pagadas: 0,
        reservas_canceladas: 0,
        ingresos_totales: 0
    });

    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        cargarDashboard();
    }, []);

    async function cargarDashboard() {
        try {
            const response = await apiFetch("http://127.0.0.1:8000/api/dashboard/");
            const data = await response.json();
            setDatos(data);
        } catch (error) {
            console.log(error);
        } finally {
            setCargando(false);
        }
    }

    const cards = [
        {
            titulo: "Usuarios",
            valor: datos.total_usuarios,
            icono: "fi fi-sr-user",
            color: "slate",
            link: "/clientes"
        },
        {
            titulo: "Reservas",
            valor: datos.total_reservas,
            icono: "fi fi-br-calendar-pen",
            color: "emerald",
            link: "/reservas"
        },
        {
            titulo: "Pendientes",
            valor: datos.reservas_pendientes,
            icono: "fi fi-br-hourglass-end",
            color: "amber",
            link: "/reservas"
        },
        {
            titulo: "Pagadas",
            valor: datos.reservas_pagadas,
            icono: "fi fi-ss-wallet-arrow",
            color: "emerald",
            link: "/pagos"
        },
        {
            titulo: "Canceladas",
            valor: datos.reservas_canceladas,
            icono: "fi fi-sr-circle-xmark",
            color: "red",
            link: "/reservas"
        },
        {
            titulo: "Ingresos",
            valor: `S/. ${datos.ingresos_totales}`,
            icono: "fi fi-sr-money-bill-wave",
            color: "emerald",
            link: "/pagos"
        }
    ];

    return (
        <DashboardLayout>
            <div className="p-6 md:p-8">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">
                        Dashboard
                    </h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Resumen general de la cancha
                    </p>
                </div>

                {/* Cards con skeleton loader */}
                {cargando ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-slate-100 p-5 h-36 animate-pulse">
                                <div className="h-3 bg-slate-100 rounded w-1/3 mb-4" />
                                <div className="h-8 bg-slate-100 rounded w-1/2 mb-4" />
                                <div className="h-3 bg-slate-100 rounded w-1/4" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {cards.map((card, i) => (
                            <CardDashboard key={i} {...card} />
                        ))}
                    </div>
                )}

            </div>
        </DashboardLayout>
    );
}