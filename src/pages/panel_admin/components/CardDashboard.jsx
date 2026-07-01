import { Link } from "react-router-dom";

export default function CardDashboard({
    titulo,
    valor,
    link = "#",
    icono = "fi fi-sr-user",
    color = "slate"
}) {

    const colores = {
        emerald: {
            bg:    "bg-emerald-50",
            text:  "text-emerald-600",
            icon:  "text-emerald-500"
        },
        amber: {
            bg:    "bg-amber-50",
            text:  "text-amber-600",
            icon:  "text-amber-500"
        },
        red: {
            bg:    "bg-red-50",
            text:  "text-red-500",
            icon:  "text-red-400"
        },
        slate: {
            bg:    "bg-slate-50",
            text:  "text-slate-500",
            icon:  "text-slate-400"
        }
    };

    const c = colores[color] || colores.slate;

    return (

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 flex flex-col gap-4 hover:shadow-md transition-shadow">

            <div className="flex items-center justify-between">

                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    {titulo}
                </p>

                <div className={`w-9 h-9 rounded-xl ${c.bg} flex items-center justify-center`}>
                    <i className={`${icono} ${c.icon} text-base`} />
                </div>

            </div>

            <p className="text-3xl font-bold text-slate-800 tracking-tight">
                {valor}
            </p>

            <Link
                to={link}
                className={`text-xs font-medium ${c.text} flex items-center gap-1 hover:gap-2 transition-all w-fit`}
            >
                Ver detalle
                <span>→</span>
            </Link>

        </div>

    );

}