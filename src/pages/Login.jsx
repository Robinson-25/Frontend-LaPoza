import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // Importamos SweetAlert2 para alertas pro
import canchaImg from '../assets/cancha.jpg'; 

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Validación básica en el cliente
    if (!form.email || !form.password) {
      setError('Por favor completa todos los campos.');
      return;
    }

    setError('');

    try {
      // 2. Petición al Backend (Spring Boot)
      const response = await fetch("http://localhost:8080/usuarios/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          correo: form.email,
          password: form.password
        })
      });

      const resultado = await response.json(); 

      // 3. Manejo de la respuesta
      // Verificamos si la respuesta es exitosa (ok) y si el objeto tiene datos (id)
      if (response.ok && (resultado.id || resultado.correo)) {
        
        // GUARDAMOS LA SESIÓN: Esto permite que el Navbar y Disponibilidad reconozcan al usuario
        localStorage.setItem('user', JSON.stringify(resultado));

        Swal.fire({
          icon: 'success',
          title: '¡Bienvenido a La Poza!',
          text: `Hola ${resultado.nombre || 'Robinson'}, vamos a reservar tu cancha.`,
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          // Redirigimos a disponibilidad
          navigate('/disponibilidad'); 
          
          // Opcional: Solo si el Navbar no se actualiza solo, forzamos un refresh suave
          // window.location.reload(); 
        });

      } else {
        // Mostramos el mensaje de error que viene del backend o uno por defecto
        setError(resultado.message || resultado.error || 'Credenciales incorrectas. Intenta de nuevo.');
      }

    } catch (err) {
      setError('Error al iniciar sesión. Verifica que el servidor esté encendido.');
      console.error("Error de conexión:", err);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* ── Panel IZQUIERDO – imagen + beneficios ── */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 relative p-10 text-white"
        style={{
          backgroundImage: `url(${canchaImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/65" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-12">
            <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center font-bold text-sm">LP</div>
            <span className="text-xl font-bold">La Poza</span>
          </div>

          <h1 className="text-4xl font-extrabold leading-tight mb-8">
            ¿Por qué reservar<br />en La Poza?
          </h1>

          <ul className="space-y-5 text-gray-200">
            {[
              { icon: '🏟️', text: 'Reserva tu cancha en segundos, 24/7' },
              { icon: '📅', text: 'Consulta disponibilidad en tiempo real' },
              { icon: '💳', text: 'Paga de forma segura y rápida' },
              { icon: '📲', text: 'Confirmación inmediata a tu celular' },
            ].map((b, i) => (
              <li key={i} className="flex items-center gap-3 text-lg">
                <span className="text-2xl">{b.icon}</span>
                <span>{b.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <p className="text-sm italic text-gray-200">
            "Reservar la cancha ahora es súper fácil, lo hago desde el celular en menos de 1 minuto."
          </p>
          <p className="text-xs text-green-400 mt-2 font-semibold">— Cliente frecuente, La Poza</p>
        </div>
      </div>

      {/* ── Panel DERECHO – formulario ── */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-md">

          <h2 className="text-3xl font-bold text-gray-900 mb-1">Iniciar Sesión</h2>
          <p className="text-gray-500 mb-8 text-sm">Ingresa tus credenciales para acceder a tu cuenta</p>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
              <input
                type="email"
                name="email"
                autoComplete="off"
                required
                placeholder="correo@ejemplo.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />
            </div>

            {/* Contraseña */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
              <input
                type="password"
                name="password"
                autoComplete="off"
                autoComplete="new-password"
                required
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 transition"
              />
            </div>

            <div className="text-right">
              <a href="#" className="text-green-600 hover:text-green-700 text-sm font-medium">
                ¿Olvidaste tu contraseña?
              </a>
            </div>

            <button
              type="submit"
              className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-all shadow-md hover:shadow-green-400/30 text-sm"
            >
              Iniciar sesión
            </button>

            {/* ── NUEVO: Divider + Botón Google ── */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-4 text-gray-500">O continúa con</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.location.href = "http://localhost:8080/oauth2/authorization/google"}
              className="w-full flex items-center justify-center gap-3 border border-gray-300 rounded-lg py-3 px-4 bg-white hover:bg-gray-50 transition shadow-sm"
            >
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-gray-700 font-medium text-sm">Continuar con Google</span>
            </button>
            {/* ── FIN: Botón Google ── */}

            <p className="text-center text-gray-500 text-sm">
              ¿No tienes una cuenta?{' '}
              <Link to="/registro" className="text-green-600 hover:underline font-semibold">
                Regístrate
              </Link>
            </p>

            <p className="text-center text-gray-500 text-sm mt-3">
              ¿Eres administrador?{" "}
              <Link
                to="/login-admin"
                className="text-blue-600 hover:underline font-semibold"
              >
                Ingresa aquí
            </Link>
            </p>

            <p className="text-center">
              <Link to="/" className="text-gray-400 hover:text-gray-600 text-sm">
                ← Volver al inicio
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}