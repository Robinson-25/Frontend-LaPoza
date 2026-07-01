import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";


export default function PagoForm() {

    const navigate = useNavigate();

    const [reservas, setReservas] = useState([]);

    const [reserva, setReserva] = useState("");
    const [monto, setMonto] = useState("");
    const [metodo_pago, setMetodoPago] = useState("EFECTIVO");
    const [estado, setEstado] = useState("PENDIENTE");
    const [codigo_operacion, setCodigoOperacion] = useState("");

    useEffect(() => {

        cargarReservas();

    }, []);

    async function cargarReservas() {

        const response = await apiFetch(

            "http://127.0.0.1:8000/api/reservas/sin-pago/"

        );

        const data = await response.json();

        setReservas(data);

    }

    async function guardarPago(e) {

        e.preventDefault();

        console.log({
            reserva,
            monto,
            metodo_pago,
            estado,
            codigo_operacion
        });

        const response = await apiFetch(

            "http://127.0.0.1:8000/api/pagos/",

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    reserva,
                    monto,
                    metodo_pago,
                    estado,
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

                text: "El pago fue registrado correctamente",

                confirmButtonColor: "#2563eb"

            });

            navigate("/pagos");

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

            <div className="max-w-xl p-6">

                <h1 className="text-3xl font-bold mb-6">

                    Nuevo Pago

                </h1>

                <form
                    onSubmit={guardarPago}
                    className="space-y-4"
                >

                    <select
                        className="border p-2 w-full"
                        value={reserva}
                        onChange={(e) =>
                            setReserva(Number(e.target.value))
                        }
                    >

                        <option value="">
                            Seleccione reserva
                        </option>

                        {
                            reservas.map(reserva => (

                                <option
                                    key={reserva.id}
                                    value={reserva.id}
                                >
                                    Reserva #{reserva.id}
                                    {" - "}
                                    {reserva.usuario_nombre}
                                    {" - "}
                                    {reserva.fecha}
                                    {" "}
                                    {reserva.hora}
                                </option>

                            ))
                        }

                    </select>

                    <input
                        type="number"
                        step="0.01"
                        className="border p-2 w-full"
                        placeholder="Monto"
                        value={monto}
                        onChange={(e) =>
                            setMonto(e.target.value)
                        }
                    />

                    <select
                        className="border p-2 w-full"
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

                    {
                        metodo_pago === "TRANSFERENCIA" &&

                        <input
                            type="text"
                            className="border p-2 w-full"
                            placeholder="Código de operación"
                            value={codigo_operacion}
                            required
                            onChange={(e) =>
                                setCodigoOperacion(e.target.value)
                            }
                        />
                    }

                    <select
                        className="border p-2 w-full"
                        value={estado}
                        onChange={(e) =>
                            setEstado(e.target.value)
                        }
                    >

                        <option value="PENDIENTE">

                            Pendiente

                        </option>

                        <option value="PAGADO">

                            Pagado

                        </option>

                    </select>

                    <button
                        className="bg-blue-600 text-white px-4 py-2 rounded"
                    >

                        Guardar

                    </button>

                </form>

            </div>

        </DashboardLayout>

    );

}