import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";

export default function ReservaForm() {
    
    const navigate = useNavigate();

    const [usuarios, setUsuarios] = useState([]);

    const [usuario, setUsuario] = useState("");

    const [fecha, setFecha] = useState("");

    const [hora, setHora] = useState("");

    const [horasOcupadas, setHorasOcupadas] = useState([]);

    const [tipo_reserva, setTipoReserva] = useState("");

    const [implementos, setImplementos] = useState("");

    const [tipo, setTipo] = useState("");

    const [nombre_evento, setNombreEvento] = useState("");

    const [descripcion_evento, setDescripcionEvento] = useState("");

    const [implementosSeleccionados, setImplementosSeleccionados] = useState([]);

    const [editando, setEditando] = useState(false);   

    const [busquedaCliente, setBusquedaCliente] = useState("");

    useEffect(() => {

        if (fecha) {

            cargarHorasOcupadas();

        }

    }, [fecha]);

    const horarios = [

        "18:00",
        "19:00",
        "20:00",
        "21:00",
        "22:00"

    ];

    async function guardarReserva(e) {

        e.preventDefault();

        const response = await apiFetch(

        "http://127.0.0.1:8000/api/reservas/",

        {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                usuario,

                fecha,

                hora,

                tipo_reserva: "Normal",

                implementos: implementosSeleccionados.join(", "),

                estado: "Pendiente",

                tipo,

                nombre_evento,

                descripcion_evento

            })

        }

    );

        const data = await response.json();

        if (response.ok) {

            Swal.fire({

                icon: "success",

                title: "Reserva registrada",

                text: "La reserva fue registrada correctamente",

                confirmButtonColor: "#2563eb"

            });

            navigate("/reservas");

        }

        else {

            let mensaje = "No se pudo registrar la reserva.";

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

                confirmButtonColor: "#2563eb"

            });

        }

    }

    function manejarImplementos(e) {

        const valor = e.target.value;

        if (e.target.checked) {

            setImplementosSeleccionados([
                ...implementosSeleccionados,
                valor
            ]);

        } else {

            setImplementosSeleccionados(
                implementosSeleccionados.filter(
                    item => item !== valor
                )
            );

        }

    }

    async function cargarHorasOcupadas() {

        try {

            const response = await apiFetch(
                `http://127.0.0.1:8000/api/reservas/?fecha=${fecha}`
            );

            const data = await response.json();

            const ocupadas = data.map(
                reserva => reserva.hora
            );

            setHorasOcupadas(ocupadas);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function buscarClientes(texto) {

        setBusquedaCliente(texto);

        try {

            const response = await apiFetch(
                `http://127.0.0.1:8000/api/clientes/?busqueda=${texto}`
            );

            const data = await response.json();

            setUsuarios(data);

        }

        catch (error) {

            console.log(error);

        }

    }

    return (

        <DashboardLayout>

            <div className="p-6 sm:p-8 max-w-xl mx-auto">

                <h1 className="text-2xl font-bold text-slate-800 mb-1">
                    Nueva reserva
                </h1>

                <p className="text-sm text-slate-500 mb-6">
                    Completa los datos para registrar una nueva reserva.
                </p>

                <form
                    onSubmit={guardarReserva}
                    className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-4"
                >

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Cliente
                        </label>

                        <input
                            type="text"
                            placeholder="Buscar cliente..."
                            className="border border-slate-300 rounded-lg p-2.5 w-full"
                            value={busquedaCliente}
                            onChange={(e) => buscarClientes(e.target.value)}
                        />

                        {usuarios.length > 0 && (
                            <div className="border border-slate-300 rounded-lg mt-2 max-h-48 overflow-y-auto bg-white">
                                {usuarios.map((cliente) => (
                                    <div
                                        key={cliente.id}
                                        className="p-2 cursor-pointer hover:bg-slate-100"
                                        onClick={() => {
                                            setUsuario(cliente.id);
                                            setBusquedaCliente(cliente.nombre);
                                            setUsuarios([]);
                                        }}
                                    >
                                        <strong>{cliente.nombre}</strong>
                                        <br />
                                        <small>{cliente.correo}</small>
                                    </div>
                                ))}
                            </div>
                        )}

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Fecha
                        </label>

                        <input
                            type="date"
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={fecha}
                            onChange={(e) =>
                                setFecha(e.target.value)
                            }
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Hora
                        </label>

                        <div className="grid grid-cols-2 gap-3">

                            {
                                horarios.map(h => {

                                    const ocupada = horasOcupadas.includes(h);

                                    return (

                                        <button
                                            key={h}
                                            type="button"
                                            disabled={ocupada}
                                            onClick={() => setHora(h)}
                                            className={
                                                ocupada
                                                    ? "bg-red-100 text-red-500 p-3 rounded-lg font-medium cursor-not-allowed opacity-70"
                                                    : hora === h
                                                    ? "bg-emerald-600 text-white p-3 rounded-lg font-medium transition-colors"
                                                    : "bg-slate-100 hover:bg-slate-200 text-slate-700 p-3 rounded-lg font-medium transition-colors"
                                            }
                                        >

                                            {h}

                                            {ocupada && " (Ocupada)"}

                                        </button>

                                    );

                                })
                            }

                        </div>

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Cancha
                        </label>

                        <select
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={tipo}
                            onChange={(e) => setTipo(e.target.value)}
                        >

                            <option value="">
                                Seleccione cancha
                            </option>

                            <option value="Cancha Grande">
                                Cancha Grande
                            </option>

                            <option value="Cancha mediana">
                                Cancha mediana
                            </option>

                        </select>

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Implementos
                        </label>

                        <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">

                            <label className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-slate-50 transition">
                                <input
                                    type="checkbox"
                                    value="balón"
                                    onChange={manejarImplementos}
                                    className="accent-emerald-600"
                                />
                                <span className="text-sm text-slate-700">Balón</span>
                            </label>

                            <label className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-slate-50 transition">
                                <input
                                    type="checkbox"
                                    value="camisetas"
                                    onChange={manejarImplementos}
                                    className="accent-emerald-600"
                                />
                                <span className="text-sm text-slate-700">Camisetas</span>
                            </label>

                            <label className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-slate-50 transition">
                                <input
                                    type="checkbox"
                                    value="conos"
                                    onChange={manejarImplementos}
                                    className="accent-emerald-600"
                                />
                                <span className="text-sm text-slate-700">Conos</span>
                            </label>

                        </div>

                    </div>

                    <button
                        className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white w-full p-2.5 rounded-lg font-medium shadow-sm transition-colors mt-2"
                    >
                        Guardar
                    </button>

                </form>

            </div>

        </DashboardLayout>

    );

}