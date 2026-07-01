import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import Swal from "sweetalert2";
import { apiFetch } from "../services/api";

export default function Perfil() {

    const [perfil, setPerfil] = useState({

        nombre: "",

        correo: "",

        telefono: "",

        rol: ""

    });

    const [passwordActual, setPasswordActual] = useState("");

    const [nuevaPassword, setNuevaPassword] = useState("");

    const [confirmarPassword, setConfirmarPassword] = useState("");

    useEffect(() => {

        cargarPerfil();

    }, []);

    async function cargarPerfil() {

        try {

            const response = await apiFetch(
                "http://127.0.0.1:8000/api/perfil/"
            );

            const data = await response.json();

            setPerfil(data);

        }

        catch (error) {

            console.log(error);

        }

    }

    async function actualizarPerfil() {

        try {

            const response = await apiFetch(

                "http://127.0.0.1:8000/api/perfil/",

                {

                    method: "PUT",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify({

                        nombre: perfil.nombre,

                        telefono: perfil.telefono

                    })

                }

            );

            const data = await response.json();

            if (response.ok) {

                Swal.fire({

                    icon: "success",

                    title: "Perfil actualizado",

                    text: "El perfil fue actualizado correctamente",

                    confirmButtonColor: "#2563eb"

                });

            }

            else {

                Swal.fire({

                    icon: "error",

                    title: "Error",

                    text: "Error al actualizar el perfil"

                });

            }

        }

        catch (error) {

            console.log(error);

        }

    }

    async function cambiarPassword() {

        try {

            const response = await apiFetch(

                "http://127.0.0.1:8000/api/perfil/cambiar-password/",

                {

                    method: "PUT",

                    headers: {

                        "Content-Type": "application/json"

                    },

                    body: JSON.stringify({

                        password_actual: passwordActual,

                        nueva_password: nuevaPassword,

                        confirmar_password: confirmarPassword

                    })

                }

            );

            const data = await response.json();

            if (data.mensaje) {

                Swal.fire({

                    icon: "success",

                    title: "Contraseña actualizada",

                    text: data.mensaje,

                    confirmButtonColor: "#2563eb"

                });

            }

            else {

                Swal.fire({

                    icon: "error",

                    title: "Error",

                    text: data.error || "Error al cambiar la contraseña"

                });

            }

        }

        catch (error) {

            console.log(error);

        }

    }

    const inputClass = "border border-slate-300 rounded-lg px-3 py-2.5 w-full text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition";

    const initials = perfil.nombre
        ? perfil.nombre.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase()
        : "?";

    return (

        <DashboardLayout>

            <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto">

                {/* Header */}
                <div className="flex items-center gap-4 mb-6">

                    <div>

                        <h1 className="text-2xl font-bold text-slate-800">

                            Mi Perfil

                        </h1>

                        <p className="text-sm text-slate-500 mt-0.5">

                            {perfil.rol === "SUPERADMIN" ? "Super Admin" : perfil.rol || "Cuenta"}

                        </p>

                    </div>

                </div>

                {/* Datos personales */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 mb-4">

                    <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide mb-4">

                        Datos personales

                    </h2>

                    <div className="space-y-4">

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-1.5">
                                Nombre
                            </label>

                            <input
                                className={inputClass}
                                value={perfil.nombre}
                                onChange={(e) =>
                                    setPerfil({
                                        ...perfil,
                                        nombre: e.target.value
                                    })
                                }
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-1.5">
                                Correo
                            </label>

                            <input
                                className={`${inputClass} bg-slate-50 text-slate-400 cursor-not-allowed`}
                                value={perfil.correo}
                                readOnly
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-1.5">
                                Teléfono
                            </label>

                            <input
                                className={inputClass}
                                value={perfil.telefono}
                                onChange={(e) =>
                                    setPerfil({
                                        ...perfil,
                                        telefono: e.target.value
                                    })
                                }
                            />

                        </div>

                        <div className="pt-1">

                            <button
                                onClick={actualizarPerfil}
                                className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                            >

                                Guardar cambios

                            </button>

                        </div>

                    </div>

                </div>

                {/* Cambiar contraseña */}
                <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6">

                    <h2 className="text-sm font-semibold text-slate-600 uppercase tracking-wide mb-1">

                        Cambiar contraseña

                    </h2>

                    <p className="text-sm text-slate-400 mb-4">

                        Usa una contraseña segura que no compartas con nadie más.

                    </p>

                    <div className="space-y-4">

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-1.5">
                                Contraseña actual
                            </label>

                            <input
                                type="password"
                                placeholder="Contraseña actual"
                                className={inputClass}
                                onChange={(e) =>
                                    setPasswordActual(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-1.5">
                                Nueva contraseña
                            </label>

                            <input
                                type="password"
                                placeholder="Nueva contraseña"
                                className={inputClass}
                                onChange={(e) =>
                                    setNuevaPassword(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <div>

                            <label className="block text-sm font-medium text-slate-600 mb-1.5">
                                Confirmar contraseña
                            </label>

                            <input
                                type="password"
                                placeholder="Confirmar contraseña"
                                className={inputClass}
                                onChange={(e) =>
                                    setConfirmarPassword(
                                        e.target.value
                                    )
                                }
                            />

                        </div>

                        <div className="pt-1">

                            <button
                                onClick={cambiarPassword}
                                className="bg-slate-800 hover:bg-slate-900 active:bg-black text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                            >

                                Actualizar contraseña

                            </button>

                        </div>

                    </div>

                </div>

            </div>

        </DashboardLayout>

    );

}