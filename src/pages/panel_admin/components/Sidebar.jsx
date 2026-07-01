import {
    FaHome,
    FaUsers,
    FaUserTie,
    FaCalendarAlt,
    FaMoneyBillWave,
    FaChartBar,
    FaUserCircle,
    FaSignOutAlt
} from "react-icons/fa";

import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import icon from "../assets/icon.png";

export default function Sidebar() {

    const { user, logoutUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();

    function cerrarSesion() {
        logoutUser();
        navigate("/");
    }

    const isActive = (path) => location.pathname === path;

    const linkClass = (path) =>
        `group relative flex items-center gap-3 pl-4 pr-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
            isActive(path)
                ? "bg-[#51a31a]/25 text-[#89d44a]"
                : "text-[#a8cc88] hover:bg-[#51a31a]/15 hover:text-white"
        }`;

    const iconClass = (path) =>
        `text-[15px] transition-colors ${
            isActive(path) ? "text-[#89d44a]" : "text-[#5f9e35] group-hover:text-[#a8cc88]"
        }`;

    const dashboardPath = user?.rol === "SUPERADMIN" ? "/superadmin/dashboard" : "/admin/dashboard";

    return (
        <div className="w-64 min-h-screen text-white flex flex-col relative overflow-hidden"
             style={{ background: "linear-gradient(160deg, #1e3d09 0%, #122404 50%, #0b1a03 100%)" }}>

            {/* Glows */}
            <div className="absolute -top-20 -left-16 w-56 h-56 rounded-full blur-3xl pointer-events-none"
                 style={{ backgroundColor: "#51a31a20" }} />
            <div className="absolute bottom-10 -right-10 w-48 h-48 rounded-full blur-3xl pointer-events-none"
                 style={{ backgroundColor: "#51a31a12" }} />

            {/* Borde derecho decorativo */}
            <div className="absolute right-0 top-0 bottom-0 w-px"
                 style={{ background: "linear-gradient(to bottom, transparent, #51a31a55, transparent)" }} />

            {/* Logo */}
            <div className="relative px-4 pt-6 pb-4 flex flex-col items-center text-center gap-2">
                <img
                    src={icon}
                    alt="Logo La Poza"
                    className="w-full max-w-[175px] object-contain drop-shadow-lg"
                />
                <div>
                    <h1 className="text-[15px] font-bold leading-tight tracking-tight text-white">
                        Panel Admin
                    </h1>
                    <p className="text-[11px] leading-tight mt-0.5" style={{ color: "#79cc3a" }}>
                        Gestión de canchas
                    </p>
                </div>
            </div>

            {/* Divider */}
            <div className="mx-4 h-px mb-4" style={{ backgroundColor: "#51a31a35" }} />

            {/* Tarjeta usuario */}
            <div className="mx-4 mb-5 px-4 py-3 rounded-xl border"
                 style={{ backgroundColor: "#51a31a15", borderColor: "#51a31a40" }}>
                <p className="text-sm font-semibold text-white truncate leading-tight">
                    {user?.nombre || "Usuario"}
                </p>
                <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: "#89d44a" }} />
                    <p className="text-[11px] font-medium truncate" style={{ color: "#89d44a" }}>
                        {user?.rol === "SUPERADMIN" ? "Super Admin" : "Recepcionista"}
                    </p>
                </div>
            </div>

            {/* Navegación */}
            <div className="flex-1 px-4 space-y-0.5 overflow-y-auto">

                <p className="px-3 text-[10px] font-semibold tracking-widest uppercase mb-2"
                   style={{ color: "#51a31a80" }}>
                    General
                </p>

                <Link to={dashboardPath} className={linkClass(dashboardPath)}>
                    <FaHome className={iconClass(dashboardPath)} />
                    Dashboard
                    {isActive(dashboardPath) && (
                        <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: "#89d44a" }} />
                    )}
                </Link>

                {user?.rol === "SUPERADMIN" && (
                    <Link to="/superadmin/admins" className={linkClass("/superadmin/admins")}>
                        <FaUserTie className={iconClass("/superadmin/admins")} />
                        Recepcionistas
                        {isActive("/superadmin/admins") && (
                            <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: "#89d44a" }} />
                        )}
                    </Link>
                )}

                <p className="px-3 text-[10px] font-semibold tracking-widest uppercase mb-2 mt-5"
                   style={{ color: "#51a31a80" }}>
                    Operación
                </p>

                <Link to="/clientes" className={linkClass("/clientes")}>
                    <FaUsers className={iconClass("/clientes")} />
                    Clientes
                    {isActive("/clientes") && (
                        <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: "#89d44a" }} />
                    )}
                </Link>

                <Link to="/reservas" className={linkClass("/reservas")}>
                    <FaCalendarAlt className={iconClass("/reservas")} />
                    Reservas
                    {isActive("/reservas") && (
                        <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: "#89d44a" }} />
                    )}
                </Link>

                <Link to="/pagos" className={linkClass("/pagos")}>
                    <FaMoneyBillWave className={iconClass("/pagos")} />
                    Pagos
                    {isActive("/pagos") && (
                        <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: "#89d44a" }} />
                    )}
                </Link>

                {user?.rol === "SUPERADMIN" && (
                    <Link to="/reportes" className={linkClass("/reportes")}>
                        <FaChartBar className={iconClass("/reportes")} />
                        Reportes
                        {isActive("/reportes") && (
                            <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: "#89d44a" }} />
                        )}
                    </Link>
                )}

                <p className="px-3 text-[10px] font-semibold tracking-widest uppercase mb-2 mt-5"
                   style={{ color: "#51a31a80" }}>
                    Cuenta
                </p>

                <Link to="/perfil" className={linkClass("/perfil")}>
                    <FaUserCircle className={iconClass("/perfil")} />
                    Mi Perfil
                    {isActive("/perfil") && (
                        <span className="ml-auto w-1 h-4 rounded-full" style={{ backgroundColor: "#89d44a" }} />
                    )}
                </Link>

            </div>

            {/* Divider inferior */}
            <div className="mx-4 h-px mt-4" style={{ backgroundColor: "#51a31a35" }} />

            {/* Cerrar sesión */}
            <div className="p-4">
                <button
                    onClick={cerrarSesion}
                    className="w-full flex items-center justify-center gap-2.5 p-2.5 rounded-xl text-sm font-medium transition-all duration-200 border border-transparent"
                    style={{ color: "#7aaa55" }}
                    onMouseEnter={e => {
                        e.currentTarget.style.color = "#ff6b6b";
                        e.currentTarget.style.backgroundColor = "#ff000015";
                        e.currentTarget.style.borderColor = "#ff000025";
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.color = "#7aaa55";
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.borderColor = "transparent";
                    }}
                >
                    <FaSignOutAlt className="text-[13px]" />
                    Cerrar sesión
                </button>
            </div>

        </div>
    );
}