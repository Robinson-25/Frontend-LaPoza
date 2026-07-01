import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { apiFetch } from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import logoImg from "../assets/icon.png"; 

export default function ReportePagos() {

    const [pagos, setPagos] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [fechaFiltro, setFechaFiltro] = useState("");
    const [metodoFiltro, setMetodoFiltro] = useState("");
    const [resumenData, setResumenData] = useState({});

    const totalFiltrado = resumenData.total_monto || 0;
    const totalRegistros = resumenData.total_registros || 0;
    const totalPagados = resumenData.pagados || 0;
    const totalReembolsados = resumenData.reembolsados || 0;

    useEffect(() => {

        cargarPagos();

    }, [busqueda, metodoFiltro, fechaFiltro]);

    async function cargarPagos() {

            try {

            const params = new URLSearchParams();

            if (busqueda)
                params.append("busqueda", busqueda);

            if (metodoFiltro)
                params.append("metodo", metodoFiltro);

            if (fechaFiltro)
                params.append("fecha", fechaFiltro);

            const response = await apiFetch(
                `http://127.0.0.1:8000/api/reportes/pagos/?${params.toString()}`
            );

            const data = await response.json();

            setPagos(data.pagos);
            setResumenData(data.resumen);

        } catch (error) {

            console.log(error);

        }

    }

    function descargarPDF() {

        const doc = new jsPDF({ orientation: "landscape" });

        const verde    = [16, 185, 129];
        const verdeOsc = [4, 120, 87];
        const slate800 = [30, 41, 59];
        const slate600 = [71, 85, 105];
        const slate100 = [241, 245, 249];
        const blanco   = [255, 255, 255];

        const pageW = doc.internal.pageSize.getWidth();
        const pageH = doc.internal.pageSize.getHeight();

        doc.setFillColor(...verde);
        doc.rect(0, 0, pageW, 28, "F");

        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...blanco);
        doc.text("La Poza · Reporte de Pagos", 32, 12);

        doc.setFontSize(9);
        doc.setFont("helvetica", "normal");
        doc.text(
            `Generado el ${new Date().toLocaleString("es-PE", { day: "2-digit", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}`,
            32, 20
        );

        const filtrosTexto = [
            metodoFiltro ? `Método: ${metodoFiltro}` : null,
            fechaFiltro  ? `Fecha: ${fechaFiltro}`   : null,
            busqueda     ? `Búsqueda: "${busqueda}"`  : null,
        ].filter(Boolean).join("   ·   ");

        if (filtrosTexto) {
            doc.setFontSize(8);
            doc.setTextColor(...blanco);
            doc.text(`Filtros: ${filtrosTexto}`, pageW - 10, 20, { align: "right" });
        }

        const cards = [
            { label: "Total registros", valor: `${totalRegistros}` },
            { label: "Monto total", valor: `S/. ${Number(totalFiltrado).toFixed(2)}` },
            { label: "Pagados", valor: `${totalPagados}` },
            { label: "Reembolsados", valor: `${totalReembolsados}` },
        ];

        const cardW = (pageW - 20) / cards.length;
        const cardY = 34;

        cards.forEach((card, i) => {

            const x = 10 + i * cardW;

            doc.setFillColor(...slate100);
            doc.roundedRect(x, cardY, cardW - 4, 18, 2, 2, "F");

            doc.setFontSize(7);
            doc.setFont("helvetica", "normal");
            doc.setTextColor(...slate600);
            doc.text(String(card.label), x + (cardW - 4) / 2, cardY + 6, { align: "center" });

            doc.setFontSize(12);
            doc.setFont("helvetica", "bold");
            doc.setTextColor(...verdeOsc);
            doc.text(String(card.valor), x + (cardW - 4) / 2, cardY + 14, { align: "center" });

        });

        autoTable(doc, {

            startY: 58,

            head: [["Cliente", "Reserva", "Monto (S/.)", "Método", "Estado", "Fecha de Pago"]],

            body: pagos.map(pago => [
                pago.cliente_nombre || "—",
                pago.codigo_reserva || "—",
                Number(pago.monto || 0).toFixed(2),
                pago.metodo_pago   || "—",
                pago.estado        || "—",
                formatearFecha(pago.fecha_pago)
            ]),

            foot: [[
                { content: `Total (${resumenData.total_registros} registros)`, colSpan: 2 },
                { content: `S/. ${totalFiltrado.toFixed(2)}` },
                { content: "", colSpan: 3 }
            ]],

            headStyles: {
                fillColor: slate800,
                textColor: blanco,
                fontStyle: "bold",
                fontSize: 9,
                cellPadding: 5
            },

            bodyStyles: {
                fontSize: 8.5,
                textColor: slate800,
                cellPadding: 4
            },

            alternateRowStyles: {
                fillColor: [248, 250, 252]
            },

            footStyles: { fontSize: 9 },

            columnStyles: {
                2: { halign: "right", fontStyle: "bold" },
                4: { halign: "center" },
            },

            didParseCell(data) {

                if (data.section === "body" && data.column.index === 4) {

                    const estado = data.cell.raw;

                    if (estado === "PAGADO") {
                        data.cell.styles.textColor = [4, 120, 87];
                        data.cell.styles.fontStyle  = "bold";
                    }

                    else if (estado === "REEMBOLSADO") {
                        data.cell.styles.textColor = [185, 28, 28];
                        data.cell.styles.fontStyle  = "bold";
                    }

                    else if (estado === "PENDIENTE") {
                        data.cell.styles.textColor = [180, 83, 9];
                        data.cell.styles.fontStyle  = "bold";
                    }

                }

                if (data.section === "body" && data.column.index === 2) {
                    data.cell.styles.textColor = [4, 120, 87];
                }

            },

            margin: { left: 10, right: 10 }

        });

        const totalPages = doc.internal.getNumberOfPages();

        for (let i = 1; i <= totalPages; i++) {

            doc.setPage(i);

            doc.setFillColor(...slate100);
            doc.rect(0, pageH - 10, pageW, 10, "F");

            doc.setFontSize(7);
            doc.setTextColor(...slate600);
            doc.text("La Poza Cancha Sintética · Panel Admin", 10, pageH - 3.5);
            doc.text(`Página ${i} de ${totalPages}`, pageW - 10, pageH - 3.5, { align: "right" });

        }

        doc.save("reporte_pagos_lapoza.pdf");

    }

    function descargarExcel() {

        const fechaGenerado = new Date().toLocaleString("es-PE");

        const filas = pagos.map(pago => ({
            "Cliente":       pago.cliente_nombre  || "—",
            "Cód. Reserva":  pago.codigo_reserva  || "—",
            "Monto (S/.)":   Number(pago.monto    || 0).toFixed(2),
            "Método":        pago.metodo_pago      || "—",
            "Estado":        pago.estado           || "—",
            "Fecha de Pago": formatearFecha(pago.fecha_pago)
        }));

        filas.push({
            "Cliente": `TOTAL (${totalRegistros} registros)`,
            "Cód. Reserva": "",
            "Monto (S/.)": Number(totalFiltrado).toFixed(2),
            "Método":        "",
            "Estado":        "",
            "Fecha de Pago": ""
        });

        const ws = XLSX.utils.json_to_sheet([]);

        XLSX.utils.sheet_add_aoa(ws, [
            ["LA POZA CANCHA SINTÉTICA — Reporte de Pagos"],
            [`Generado: ${fechaGenerado}`],
            metodoFiltro ? [`Filtro método: ${metodoFiltro}`] : [],
            fechaFiltro  ? [`Filtro fecha: ${fechaFiltro}`]   : [],
            busqueda     ? [`Búsqueda: ${busqueda}`]           : [],
            [],
        ], { origin: "A1" });

        XLSX.utils.sheet_add_json(ws, filas, { origin: "A7" });

        ws["!cols"] = [
            { wch: 28 },
            { wch: 18 },
            { wch: 14 },
            { wch: 16 },
            { wch: 12 },
            { wch: 22 },
        ];

        const resumenHoja = [
            ["La Poza Cancha Sintética — Resumen del reporte"],
            [],
            ["Total registros",  totalRegistros],
            ["Monto total",      `S/. ${Number(totalFiltrado).toFixed(2)}`],
            ["Pagados",          totalPagados],
            ["Reembolsados",     totalReembolsados],
            [],
            ["Generado el", fechaGenerado],
        ];

        const wsResumen = XLSX.utils.aoa_to_sheet(resumenHoja);
        wsResumen["!cols"] = [{ wch: 20 }, { wch: 20 }];

        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Pagos");
        XLSX.utils.book_append_sheet(wb, wsResumen, "Resumen");

        XLSX.writeFile(wb, "reporte_pagos_lapoza.xlsx");

    }

    const estadoBadge = (estado) => {

        const estilos = {
            PAGADO:      "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
            REEMBOLSADO: "bg-red-50 text-red-600 ring-red-500/20",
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

    const hayFiltros = busqueda || metodoFiltro || fechaFiltro;

    function limpiarFiltros() {
        setBusqueda("");
        setMetodoFiltro("");
        setFechaFiltro("");
    }

    function formatearFecha(fecha) {

        if (!fecha) return "—";

        return new Date(fecha).toLocaleString("es-PE", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        });

    }

    return (

        <DashboardLayout>

            <div className="p-4 sm:p-6 lg:p-8">

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">

                    <div>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Reporte de Pagos
                        </h1>

                        <p className="text-sm text-slate-500 mt-0.5">
                            {resumenData.total_registros} {resumenData.total_registros === 1 ? "resultado" : "resultados"}
                            {" · "}
                            <span className="font-medium text-emerald-600">
                                S/. {Number(resumenData.total_monto || 0).toFixed(2)} total
                            </span>
                        </p>

                    </div>

                    <div className="flex items-center gap-2 self-start sm:self-auto">

                        <button
                            onClick={descargarPDF}
                            className="inline-flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors border border-red-200"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM8 17v-1h8v1H8zm0-3v-1h8v1H8zm0-3V10h4v1H8z"/>
                            </svg>
                            Exportar PDF
                        </button>

                        <button
                            onClick={descargarExcel}
                            className="inline-flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors border border-emerald-200"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM7 15l2-3-2-3h1.5l1.25 2 1.25-2H12.5l-2 3 2 3H11l-1.25-2L8.5 15H7z"/>
                            </svg>
                            Exportar Excel
                        </button>

                    </div>

                </div>

                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-4 mb-5 flex flex-col sm:flex-row gap-3 items-start sm:items-center">

                    <div className="relative flex-1 w-full">

                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                        </svg>

                        <input
                            type="text"
                            placeholder="Buscar por cliente, reserva, método, estado..."
                            className="border border-slate-300 rounded-lg pl-9 pr-4 py-2.5 w-full text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />

                    </div>

                    <select
                        className="border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition w-full sm:w-auto"
                        value={metodoFiltro}
                        onChange={(e) => setMetodoFiltro(e.target.value)}
                    >
                        <option value="">Todos los métodos</option>
                        <option value="EFECTIVO">EFECTIVO</option>
                        <option value="TRANSFERENCIA">TRANSFERENCIA</option>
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

                <div className="hidden md:block bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full text-sm">

                            <thead className="bg-slate-50 border-b border-slate-200">
                                <tr>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Cliente</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Reserva</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Monto</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Método</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Estado</th>
                                    <th className="text-left font-semibold text-slate-600 p-3.5">Fecha de Pago</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">

                                {pagos.map(pago => (

                                    <tr key={pago.id} className="hover:bg-slate-50/80 transition-colors">

                                        <td className="p-3.5 font-medium text-slate-700">{pago.cliente_nombre}</td>

                                        <td className="p-3.5 text-slate-600 font-mono text-xs">{pago.codigo_reserva}</td>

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

                                        <td className="p-3.5 text-slate-600">
                                            {formatearFecha(pago.fecha_pago)}
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                            {resumenData.total_registros > 0 && (
                                <tfoot className="bg-slate-50 border-t border-slate-200">
                                    <tr>
                                        <td colSpan={2} className="p-3.5 text-sm font-semibold text-slate-600">
                                            Total ({resumenData.total_registros} registros)
                                        </td>
                                        <td className="p-3.5 font-bold text-emerald-700">
                                            S/. {Number(resumenData.total_monto || 0).toFixed(2)}
                                        </td>
                                        <td colSpan={3} />
                                    </tr>
                                </tfoot>
                            )}

                        </table>

                    </div>

                    {resumenData.total_registros === 0 && (
                        <div className="text-center py-12 text-slate-400 text-sm">
                            {hayFiltros ? "Sin resultados para los filtros aplicados." : "Aún no hay pagos registrados."}
                        </div>
                    )}

                </div>

                <div className="md:hidden space-y-3">

                    {resumenData.total_registros === 0 && (
                        <div className="text-center py-12 text-slate-400 text-sm bg-white rounded-xl border border-slate-200">
                            {hayFiltros ? "Sin resultados para los filtros aplicados." : "Aún no hay pagos registrados."}
                        </div>
                    )}

                    {pagos.map(pago => (

                        <div key={pago.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">

                            <div className="flex items-start justify-between gap-2">
                                <div>
                                    <p className="font-semibold text-slate-800 text-sm">{pago.cliente_nombre}</p>
                                    <p className="text-xs font-mono text-slate-400 mt-0.5">{pago.codigo_reserva}</p>
                                </div>
                                <span className="text-base font-bold text-emerald-700 shrink-0">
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

                            <p className="text-xs text-slate-500">
                                <span className="text-slate-400">Fecha: </span>
                                {formatearFecha(pago.fecha_pago)}
                            </p>

                        </div>

                    ))}

                    {resumenData.total_registros > 0 && (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
                            <p className="text-sm font-semibold text-slate-700">Total ({resumenData.total_registros} registros)</p>
                            <p className="text-base font-bold text-emerald-700">S/. {Number(resumenData.total_monto || 0).toFixed(2)}</p>
                        </div>
                    )}

                </div>

            </div>

        </DashboardLayout>

    );

}