import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function GraficoPagos({ pagosPendientes, pagosCompletados }) {

    const total = pagosPendientes + pagosCompletados || 1;
    const pctPagados = Math.round((pagosCompletados / total) * 100);

    const data = {
        labels: ["Pendientes", "Pagados"],
        datasets: [
            {
                data: [pagosPendientes, pagosCompletados],
                backgroundColor: ["#fef3c7", "#10b981"],
                borderColor: ["#fde68a", "#059669"],
                borderWidth: 1.5,
                hoverOffset: 4
            }
        ]
    };

    const options = {
        cutout: "75%",
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: "#1e293b",
                titleColor: "#94a3b8",
                bodyColor: "#fff",
                padding: 10,
                cornerRadius: 8,
                callbacks: {
                    label: (ctx) => ` ${ctx.label}: ${ctx.raw}`
                }
            }
        }
    };

    return (

        <div className="relative w-full h-full flex items-center justify-center">

            <Doughnut data={data} options={options} />

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-2xl font-bold text-slate-800">{pctPagados}%</span>
                <span className="text-xs text-slate-400 mt-0.5">pagados</span>
            </div>

        </div>

    );

}