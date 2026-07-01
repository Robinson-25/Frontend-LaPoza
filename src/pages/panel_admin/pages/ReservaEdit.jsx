import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";

export default function ReservaEdit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [fecha, setFecha] = useState("");
    const [hora, setHora] = useState("");
    const [codigo_reserva, setCodigoReserva] = useState("");
    const [tipo_reserva, setTipoReserva] = useState("");
    const [estado, setEstado] = useState("");
    const [tipo, setTipo] = useState("");
    const [nombre_evento, setNombreEvento] = useState("");
    const [descripcion_evento, setDescripcionEvento] = useState("");
    const [usuario, setUsuario] = useState("");
    const [implementosSeleccionados, setImplementosSeleccionados] = useState([]);
    const [editando, setEditando] = useState(false);

    useEffect(() => {

     cargarReserva();

    }, []);

    async function cargarReserva() {
        

        const response = await apiFetch(

        `http://127.0.0.1:8000/api/reservas/${id}/`

    );

        const data = await response.json();

        setFecha(data.fecha || "");

        setHora(data.hora || "");

        setCodigoReserva(data.codigo_reserva || "");

        setTipoReserva(data.tipo_reserva || "");


        if (data.implementos) {
            setImplementosSeleccionados(
                data.implementos.split(", ")
            );
        }

        setEstado(data.estado || "");

        setTipo(data.tipo || "");

        setNombreEvento(data.nombre_evento || "");

        setDescripcionEvento(data.descripcion_evento || "");

        setUsuario(data.usuario || "");

    }

    async function actualizarReserva(e) {

        e.preventDefault();

        const implementosTexto = implementosSeleccionados.join(", ");

        const response = await apiFetch(

            `http://127.0.0.1:8000/api/reservas/${id}/`,

            {
                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({
                    fecha,
                    hora,
                    codigo_reserva,
                    tipo_reserva,
                    implementos: implementosTexto,
                    estado,
                    tipo,
                    nombre_evento,
                    descripcion_evento,
                    usuario
                })

            }

        );

        const data = await response.json();

        console.log(data);

        if (response.ok) {

            Swal.fire({
                icon: "success",
                title: "Reserva actualizada",
                text: "La reserva fue actualizada correctamente",
                confirmButtonColor: "#2563eb"
            });

            navigate("/reservas");

        }

        else {

            let mensaje = "No se pudo actualizar la reserva.";

            if (data.usuario) {
                mensaje = data.usuario[0];
            }
            else if (data.fecha) {
                mensaje = data.fecha[0];
            }
            else if (data.hora) {
                mensaje = data.hora[0];
            }
            else if (data.tipo) {
                mensaje = data.tipo[0];
            }
            else if (data.implementos) {
                mensaje = data.implementos[0];
            }
            else if (data.non_field_errors) {
                mensaje = data.non_field_errors[0];
            }

            Swal.fire({
                icon: "error",
                title: "Error",
                text: mensaje,
                confirmButtonColor: "#dc2626"
            });

        }

    }

    function manejarImplementos(e) {

        const valor = e.target.value;

        if (e.target.checked) {

            setImplementosSeleccionados(prev =>
                [...new Set([...prev, valor])]
            );

        } else {

            setImplementosSeleccionados(prev =>
                prev.filter(item => item !== valor)
            );

        }

    }

    return (

        <DashboardLayout>

            <div className="max-w-xl mx-auto p-6 sm:p-8">

                <h1 className="text-2xl font-bold text-slate-800 mb-1">

                    Editar Reserva

                </h1>

                <p className="text-sm text-slate-500 mb-6">

                    Código: <span className="font-medium text-slate-600">{codigo_reserva || "—"}</span>

                </p>

                <div className="mb-4">
                    <button
                        type="button"
                        onClick={() => setEditando(!editando)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
                    >
                        {editando ? "Cancelar" : "Editar"}
                    </button>
                </div>

                <form
                    onSubmit={actualizarReserva}
                    className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-4"
                >
                    <input
                        type="date"
                        disabled={!editando}
                        value={fecha}
                        onChange={(e) => setFecha(e.target.value)}
                        className="border border-slate-300 rounded-lg p-2.5 w-full"
                    />

                    <input
                        type="text"
                        disabled={!editando}
                        value={hora}
                        onChange={(e) => setHora(e.target.value)}
                        className="border border-slate-300 rounded-lg p-2.5 w-full"
                    />

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Tipo de reserva
                        </label>

                        <input
                            type="text"
                            className="border border-slate-300 rounded-lg p-2.5 w-full bg-gray-100"
                            value="Normal"
                            readOnly
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Implementos
                        </label>

                        <div className="border border-slate-300 rounded-lg p-3">

                            <p className="font-medium mb-2">
                                Implementos
                            </p>

                            <label className="flex items-center gap-2 mb-2">

                                <input
                                    type="checkbox"
                                    value="balón"
                                    checked={implementosSeleccionados.includes("balón")}
                                    onChange={manejarImplementos}
                                    disabled={!editando}

                                />

                                Balón

                            </label>

                            <label className="flex items-center gap-2 mb-2">

                                <input
                                    type="checkbox"
                                    value="camisetas"
                                    checked={implementosSeleccionados.includes("camisetas")}
                                    onChange={manejarImplementos}
                                    disabled={!editando}

                                />

                                Camisetas

                            </label>

                            <label className="flex items-center gap-2">

                                <input
                                    type="checkbox"
                                    value="conos"
                                    checked={implementosSeleccionados.includes("conos")}
                                    onChange={manejarImplementos}
                                    disabled={!editando}

                                />

                                Conos

                            </label>

                        </div>

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Tipo
                        </label>

                        <select
                            className="border border-slate-300 rounded-lg p-2.5 w-full"
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                            disabled={!editando}

                        >

                            <option value="">
                                Seleccione cancha
                            </option>

                            <option value="Cancha Grande">
                                Cancha Grande
                            </option>

                            <option value="Cancha Pequeña">
                                Cancha Pequeña
                            </option>

                        </select>
                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Nombre del evento
                        </label>

                        <input
                            disabled={!editando}
                            type="text"
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            placeholder="Nombre del evento"
                            value={nombre_evento}
                            onChange={(e) => setNombreEvento(e.target.value)}
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Descripción del evento
                        </label>

                        <textarea
                            disabled={!editando}
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition resize-none"
                            rows="4"
                            placeholder="Descripción del evento"
                            value={descripcion_evento}
                            onChange={(e) => setDescripcionEvento(e.target.value)}
                        ></textarea>

                    </div>


                    {editando && (
                        <button
                            className="bg-emerald-600 hover:bg-emerald-700 text-white w-full p-2.5 rounded-lg"
                        >
                            Guardar cambios
                        </button>
                    )}

                </form>

            </div>

        </DashboardLayout>

    );

}