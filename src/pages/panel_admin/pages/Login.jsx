import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { login, obtenerPerfil } from "../services/authService";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {

    const [correo, setCorreo] = useState("");
    const [password, setPassword] = useState("");

    const { loginUser } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await login(
                correo,
                password
            );

            const perfil = await obtenerPerfil(
                response.access
            );

            loginUser(
                response.access,
                response.refresh,
                perfil
            );

            if (perfil.rol === "SUPERADMIN") {

                navigate("/superadmin/dashboard");

            }

            else {

                navigate("/admin/dashboard");

            }

        }

        catch {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Correo o contraseña incorrectos",
                confirmButtonColor: "#2563eb"
            });

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden bg-[#f4f7f2]">

            {/* Glows decorativos */}
            <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-3xl pointer-events-none"
                 style={{ backgroundColor: "#51a31a10" }} />
            <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-3xl pointer-events-none"
                 style={{ backgroundColor: "#51a31a08" }} />

            <form
                onSubmit={handleSubmit}
                className="relative w-full max-w-sm rounded-2xl border p-8 sm:p-10 shadow-xl bg-white"
                style={{ borderColor: "#51a31a30" }}
            >

                {/* Título */}
                <div className="flex flex-col items-center text-center mb-8">

                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                        Iniciar Sesión
                    </h1>

                    <p className="text-sm mt-1" style={{ color: "#51a31a" }}>
                        Ingresa tus credenciales para continuar
                    </p>

                </div>

                {/* Campo correo */}
                <div className="mb-4">

                    <label className="block text-sm font-medium mb-1.5 text-slate-600">
                        Correo
                    </label>

                    <input
                        className="rounded-lg p-2.5 w-full text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none transition border"
                        style={{ borderColor: "#51a31a40" }}
                        type="email"
                        placeholder="correo@ejemplo.com"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        onFocus={e => e.target.style.borderColor = "#51a31a"}
                        onBlur={e => e.target.style.borderColor = "#51a31a40"}
                    />

                </div>

                {/* Campo contraseña */}
                <div className="mb-7">

                    <label className="block text-sm font-medium mb-1.5 text-slate-600">
                        Contraseña
                    </label>

                    <input
                        className="rounded-lg p-2.5 w-full text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none transition border"
                        style={{ borderColor: "#51a31a40" }}
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        onFocus={e => e.target.style.borderColor = "#51a31a"}
                        onBlur={e => e.target.style.borderColor = "#51a31a40"}
                    />

                </div>

                {/* Botón */}
                <button
                    className="w-full p-2.5 rounded-lg font-semibold text-white text-sm shadow-lg transition-all duration-200"
                    style={{ backgroundColor: "#51a31a" }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = "#3D6E1C"}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = "#51a31a"}
                >
                    Ingresar
                </button>

            </form>

        </div>

    );

}