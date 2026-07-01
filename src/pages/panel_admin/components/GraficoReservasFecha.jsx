import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale, LinearScale, PointElement,
    LineElement, Filler, Tooltip, Legend
);

function formatearFecha(fechaStr) {
    if (!fechaStr) return "";
    const fecha = new Date(fechaStr + "T00:00:00");
    return fecha.toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "short"
    });
}

export default function GraficoReservasFecha({ reservas = [] }) {

    const data = {
        labels: reservas.map(item => formatearFecha(item.fecha)),
        datasets: [
            {
                label: "Reservas",
                data: reservas.map(item => item.cantidad),
                borderColor: "#10b981",
                backgroundColor: (ctx) => {
                    const chart = ctx.chart;
                    const { ctx: c, chartArea } = chart;
                    if (!chartArea) return "transparent";
                    const gradient = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                    gradient.addColorStop(0, "rgba(16,185,129,0.15)");
                    gradient.addColorStop(1, "rgba(16,185,129,0)");
                    return gradient;
                },
                borderWidth: 2,
                pointBackgroundColor: "#10b981",
                pointBorderColor: "#fff",
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                tension: 0.4,
                fill: true
            }
        ]
    };

    const options = {
        responsive: true,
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
                    title: (items) => items[0].label,
                    label: (ctx) => ` ${ctx.raw} reservas`
                }
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: "#94a3b8", font: { size: 11 }, maxRotation: 0 },
                border: { display: false }
            },
            y: {
                grid: { color: "#f1f5f9" },
                ticks: { color: "#94a3b8", font: { size: 11 }, stepSize: 1 },
                border: { display: false }
            }
        }
    };

    return (
        <div className="w-full h-full">
            <Line data={data} options={options} />
        </div>
    );

}