import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";

export default function ReservaPagar() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [monto, setMonto] = useState("");
    const [metodo_pago, setMetodoPago] = useState("EFECTIVO");
    const [codigo_operacion, setCodigoOperacion] = useState("");

    async function guardarPago(e) {

        e.preventDefault();

        const response = await apiFetch(

            "http://127.0.0.1:8000/api/pagos/",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    reserva: Number(id),

                    monto,

                    metodo_pago,

                    estado: "PAGADO",

                    codigo_operacion:

                        metodo_pago === "TRANSFERENCIA"

                            ? codigo_operacion

                            : null

                })

            }

        );

        const data = await response.json();

        if (response.ok) {

            Swal.fire({

                icon: "success",

                title: "Pago registrado",

                text: "La reserva fue pagada correctamente",

                confirmButtonColor: "#2563eb"

            });

            navigate("/reservas");

        }

        else {

            console.log(data);

            Swal.fire({

                icon: "error",

                title: "Error",

                text: JSON.stringify(data),

                confirmButtonColor: "#dc2626"

            });

        }

    }

    return (

        <DashboardLayout>

            <div className="p-6 sm:p-8 max-w-xl mx-auto">

                <h1 className="text-2xl font-bold text-slate-800 mb-1">
                    Registrar pago
                </h1>

                <p className="text-sm text-slate-500 mb-6">
                    Ingresa los datos del pago.
                </p>

                <form
                    onSubmit={guardarPago}
                    className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-4"
                >

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Monto
                        </label>

                        <input
                            type="number"
                            step="0.01"
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            placeholder="Monto"
                            value={monto}
                            onChange={(e) =>
                                setMonto(e.target.value)
                            }
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Método de pago
                        </label>

                        <select
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={metodo_pago}
                            onChange={(e) =>
                                setMetodoPago(e.target.value)
                            }
                        >

                            <option value="EFECTIVO">
                                Efectivo
                            </option>

                            <option value="TRANSFERENCIA">
                                Transferencia
                            </option>

                        </select>

                    </div>

                    {

                        metodo_pago === "TRANSFERENCIA" &&

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-1.5">
                                Código de operación
                            </label>

                            <input
                                type="text"
                                className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                                placeholder="Código de operación"
                                value={codigo_operacion}
                                onChange={(e) =>
                                    setCodigoOperacion(e.target.value)
                                }
                                required
                            />

                        </div>

                    }

                    <button
                        className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white w-full p-2.5 rounded-lg font-medium shadow-sm transition-colors mt-2"
                    >
                        Registrar pago
                    </button>

                </form>

            </div>

        </DashboardLayout>

    );

}