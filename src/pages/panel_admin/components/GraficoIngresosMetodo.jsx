import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function GraficoIngresosMetodo({ ingresos = [] }) {

    const total = ingresos.reduce((acc, i) => acc + Number(i.total), 0);

    const data = {
        labels: ingresos.map(item => item.metodo_pago),
        datasets: [
            {
                label: "Ingresos (S/.)",
                data: ingresos.map(item => item.total),
                backgroundColor: ["#10b981", "#34d399"],
                borderWidth: 0,
                borderRadius: 10,
                borderSkipped: false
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
                    label: (ctx) => ` S/. ${Number(ctx.raw).toFixed(2)}`
                }
            }
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: "#94a3b8", font: { size: 11 } },
                border: { display: false }
            },
            y: {
                grid: { color: "#f8fafc" },
                ticks: {
                    color: "#94a3b8",
                    font: { size: 11 },
                    callback: (val) => `S/. ${val}`
                },
                border: { display: false }
            }
        }
    };

    return (

        <div className="w-full h-full flex flex-col gap-2">

            <div className="flex gap-2 shrink-0">

                <div className="rounded-lg bg-slate-50 border border-slate-100 px-3 py-2">
                    <p className="text-xs text-slate-400">Total período</p>
                    <p className="text-base font-bold text-slate-800">S/. {Number(total).toFixed(2)}</p>
                </div>

                {ingresos.map(item => (
                    <div
                        key={item.metodo_pago}
                        className="flex-1 rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-2"
                    >
                        <p className="text-xs text-slate-400">{item.metodo_pago}</p>
                        <p className="text-base font-bold text-emerald-700">S/. {Number(item.total).toFixed(2)}</p>
                    </div>
                ))}

            </div>

            <div className="flex-1 min-h-0">
                <Bar data={data} options={options} />
            </div>

        </div>

    );

}