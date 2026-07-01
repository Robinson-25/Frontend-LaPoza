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

export default function GraficoMetodosPago({ metodos = [] }) {

    const data = {
        labels: metodos.map(item => item.metodo_pago),
        datasets: [
            {
                label: "Cantidad",
                data: metodos.map(item => item.cantidad),
                backgroundColor: "#10b981",
                borderColor: "#059669",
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
                    label: (ctx) => ` ${ctx.raw} pagos`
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
                ticks: { color: "#94a3b8", font: { size: 11 }, stepSize: 1 },
                border: { display: false }
            }
        }
    };

    return (

        <div className="w-full h-full flex flex-col gap-2">

            <div className="flex gap-2 shrink-0">
                {metodos.map(item => (
                    <div
                        key={item.metodo_pago}
                        className="flex-1 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2"
                    >
                        <p className="text-xs text-slate-400">{item.metodo_pago}</p>
                        <p className="text-base font-bold text-slate-800">{item.cantidad}
                            <span className="text-xs font-normal text-slate-400 ml-1">pagos</span>
                        </p>
                    </div>
                ))}
            </div>

            <div className="flex-1 min-h-0">
                <Bar data={data} options={options} />
            </div>

        </div>

    );

}