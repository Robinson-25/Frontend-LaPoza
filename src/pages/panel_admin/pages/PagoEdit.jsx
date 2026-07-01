import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";

export default function PagoEdit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [reservas, setReservas] = useState([]);

    const [reserva, setReserva] = useState("");
    const [monto, setMonto] = useState("");
    const [metodo_pago, setMetodoPago] = useState("");
    const [estado, setEstado] = useState("");
    const [codigo_operacion, setCodigoOperacion] = useState("");

    useEffect(() => {

        cargarReservas();

        cargarPago();

    }, []);

    async function cargarReservas() {

        const response = await apiFetch(

            "http://127.0.0.1:8000/api/reservas/"

        );

        const data = await response.json();

        setReservas(data);

    }

    async function cargarPago() {

        const response = await apiFetch(

            `http://127.0.0.1:8000/api/pagos/${id}/`

        );

        const data = await response.json();

        setReserva(data.reserva);

        setMonto(data.monto);

        setMetodoPago(data.metodo_pago);

        setEstado(data.estado);

        setCodigoOperacion(data.codigo_operacion || "");

    }

    async function actualizarPago(e) {

        e.preventDefault();

        const response = await apiFetch(

            `http://127.0.0.1:8000/api/pagos/${id}/`,

            {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    reserva,

                    monto,

                    metodo_pago,

                    estado,

                    codigo_operacion

                })

            }

        );

        if (response.ok) {

            Swal.fire({

                icon: "success",

                title: "Pago actualizado",

                text: "El pago fue actualizado correctamente",

                confirmButtonColor: "#2563eb"

            });

            navigate("/pagos");

        }

        else {

            Swal.fire({

                icon: "error",

                title: "Error",

                text: "Error al actualizar el pago",

                confirmButtonColor: "#dc2626"

            });

        }

    }

    return (

        <DashboardLayout>

            <div className="max-w-xl p-6">

                <h1 className="text-3xl font-bold mb-6">

                    Editar Pago

                </h1>

                <form
                    onSubmit={actualizarPago}
                    className="space-y-4"
                >

                    <select
                        className="border p-2 w-full"
                        value={reserva}
                        onChange={(e) =>
                            setReserva(e.target.value)
                        }
                    >

                        {

                            reservas.map(reserva => (

                                <option
                                    key={reserva.id}
                                    value={reserva.id}
                                >

                                    {reserva.codigo_reserva}
                                    {" - "}
                                    {reserva.tipo_reserva}
                                    {" - "}
                                    {reserva.fecha}

                                </option>

                            ))

                        }

                    </select>

                    <input
                        type="number"
                        step="0.01"
                        className="border p-2 w-full"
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

                        Guardar cambios

                    </button>

                </form>

            </div>

        </DashboardLayout>

    );

}