import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";


export default function AdminEdit() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [nombre, setNombre] = useState("");
    const [correo, setCorreo] = useState("");
    const [telefono, setTelefono] = useState("");
    const [activo, setActivo] = useState(true);

    useEffect(() => {

        cargarAdmin();

    }, []);

    async function cargarAdmin() {

        const response = await apiFetch(

            `http://127.0.0.1:8000/api/admins/${id}/`

        );

        const data = await response.json();

        setNombre(data.nombre);
        setCorreo(data.correo);
        setTelefono(data.telefono);
        setActivo(data.activo);

    }

    async function actualizarAdmin(e) {

        e.preventDefault();

        const response = await apiFetch(

            `http://127.0.0.1:8000/api/admins/${id}/`,

            {
                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    nombre,

                    correo,

                    telefono,

                    activo

                })

            }

        );

        const data = await response.json();

        if (response.ok) {

            Swal.fire({

                icon: "success",

                title: "Recepcionista actualizado",

                text: "Los cambios fueron guardados correctamente",

                confirmButtonColor: "#2563eb"

            });

            navigate("/superadmin/admins");

        }

        else {

            Swal.fire({

                icon: "error",

                title: "Error",

                text: data.error || "No se pudo actualizar el recepcionista",

                confirmButtonColor: "#dc2626"

            });

        }

    }

    return (

        <DashboardLayout>
            
            <div className="p-6 sm:p-8 max-w-xl mx-auto">

                <h1 className="text-2xl font-bold text-slate-800 mb-1">

                    Editar Recepcionista

                </h1>

                <p className="text-sm text-slate-500 mb-6">

                    Actualiza los datos del recepcionista.

                </p>

                <form
                    onSubmit={actualizarAdmin}
                    className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-4"
                >

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Nombre
                        </label>

                        <input
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={nombre}
                            onChange={(e) =>
                                setNombre(e.target.value)
                            }
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Correo
                        </label>

                        <input
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={correo}
                            onChange={(e) =>
                                setCorreo(e.target.value)
                            }
                        />

                    </div>

                    <div>

                        <label className="block text-sm font-medium text-slate-600 mb-1.5">
                            Teléfono
                        </label>

                        <input
                            className="border border-slate-300 rounded-lg p-2.5 w-full text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                            value={telefono}
                            onChange={(e) =>
                                setTelefono(e.target.value)
                            }
                        />

                    </div>

                    <label className="flex items-center gap-2.5 pt-1 cursor-pointer select-none">

                        <input
                            type="checkbox"
                            checked={activo}
                            onChange={(e) =>
                                setActivo(
                                    e.target.checked
                                )
                            }
                            className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                        />

                        <span className="text-sm font-medium text-slate-600">
                            Activo
                        </span>

                    </label>

                    <button
                        className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white w-full p-2.5 rounded-lg font-medium shadow-sm transition-colors mt-2"
                    >

                        Guardar cambios

                    </button>

                </form>

            </div>
        
        </DashboardLayout>

    );

}