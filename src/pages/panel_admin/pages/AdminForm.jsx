import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";


export default function AdminForm() {

    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [password, setPassword] = useState("");

    async function guardarAdmin(e) {

        e.preventDefault();

        try {

            const response = await apiFetch(
                "http://127.0.0.1:8000/api/admins/",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        nombre,
                        correo,
                        telefono,
                        password
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                Swal.fire({
                    icon: "success",
                    title: "Recepcionista creado",
                    text: "El recepcionista fue creado correctamente",
                    confirmButtonColor: "#2563eb"
                });

                navigate("/superadmin/admins");

            }

            else {

                const mensaje =
                    data.nombre?.[0] ||
                    data.correo?.[0] ||
                    data.telefono?.[0] ||
                    data.password?.[0] ||
                    "No se pudo crear el recepcionista";

                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: mensaje,
                    confirmButtonColor: "#dc2626"
                });

            }

        }

        catch (error) {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Error del servidor"
            });

        }

    }

    return (

        <DashboardLayout>

            <div className="p-6 sm:p-8 max-w-xl mx-auto">

                <h1 className="text-2xl font-bold text-slate-800 mb-1">

                    Nuevo Recepcionista

                </h1>

                <p className="text-sm text-slate-500 mb-6">

                    Completa los datos para registrar un nuevo recepcionista.

                </p>

                <form
                    onSubmit={guardarAdmin}
                    className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-4"
                >

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Nombre
                        </label>

                        <input
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            placeholder="Nombre"
                            value={nombre}
                            onChange={(e) => {

                                const valor = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, "");

                                setNombre(valor);

                            }}
                            required
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Correo
                        </label>

                        <input
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            placeholder="Correo"
                            type="email"
                            value={correo}
                            onChange={(e) => setCorreo(e.target.value)}
                            required
                            maxLength={255}
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Teléfono
                        </label>

                        <input
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            placeholder="Teléfono"
                            type="tel"
                            value={telefono}
                            onChange={(e) => {

                                const valor = e.target.value.replace(/\D/g, "");

                                if (valor.length <= 9) {

                                    setTelefono(valor);

                                }

                            }}
                            required
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Contraseña
                        </label>

                        <input
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => {

                                if (e.target.value.length <= 50) {

                                    setPassword(e.target.value);

                                }

                            }}
                            required
                            minLength={8}
                        />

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