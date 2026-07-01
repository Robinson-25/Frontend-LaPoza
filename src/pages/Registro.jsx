import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; 
import canchaImg from '../assets/cancha.jpg';

export default function Registro() {
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', password: '' });
  const [error, setError] = useState('');
  const [passError, setPassError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.nombre || !form.email || !form.password) {
      setError('Por favor completa todos los campos obligatorios.');
      return;
    }

    setError('');

    try {
      const response = await fetch("http://localhost:8080/usuarios/registrar", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nombre: form.nombre,
          correo: form.email, 
          telefono: form.telefono,
          password: form.password,
          tipoUsuario: 'usuario'
        })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('user', JSON.stringify(data));

        Swal.fire({
          icon: 'success',
          title: '¡Registro Exitoso!',
          text: `Bienvenido, ${form.nombre}. Tu cuenta ha sido creada y tu sesión iniciada correctamente.`,
          confirmButtonColor: '#22c55e', 
        }).then(() => {
          navigate('/'); 
        });
      } else {
        setError(data.message || data.error || 'Hubo un error al registrar el usuario.');
      }
    } catch (err) {
      setError('No se pudo conectar con el servidor. Verifica que el Backend esté corriendo.');
      console.error("Error:", err);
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
          <h1 className="text-4xl font-extrabold leading-tight mb-8">¿Por qué registrarte<br />en La Poza?</h1>
          <ul className="space-y-5 text-gray-200">
            {[
              { icon: '⚡', text: 'Reserva en segundos desde cualquier lugar' },
              { icon: '📋', text: 'Historial de tus reservas siempre disponible' },
              { icon: '🔔', text: 'Notificaciones y recordatorios automáticos' },
              { icon: '🎯', text: 'Acceso a ofertas y horarios exclusivos' },
            ].map((b, i) => (
              <li key={i} className="flex items-center gap-3 text-lg">
                <span className="text-2xl">{b.icon}</span>
                <span>{b.text}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
          <p className="text-sm italic text-gray-200">"Registrarme fue muy fácil. Ahora reservo la cancha desde casa sin llamar a nadie."</p>
          <p className="text-xs text-green-400 mt-2 font-semibold">— Jugador habitual, La Poza</p>
        </div>
      </div>

      {/* ── Panel DERECHO – formulario ── */}
      <div className="flex-1 flex items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-900 mb-1">Crear una cuenta</h2>
          <p className="text-gray-500 mb-6 text-sm">Ingresa tus datos para registrarte en La Poza</p>

          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre y Apellidos Completos
              </label>
              <input 
                type="text" 
                required
                placeholder="Tu nombre y Apellidos completo"
                value={form.nombre} 
                onChange={e => {
                  const soloLetras = e.target.value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ ]/g, '');
                  setForm({ ...form, nombre: soloLetras });
                }}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-green-500 outline-none transition" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico</label>
              <input 
                type="email" 
                required
                placeholder="correo@ejemplo.com" 
                value={form.email} 
                onChange={e => setForm({ ...form, email: e.target.value })} 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-green-500 outline-none transition" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono</label>
              <input 
                type="tel" 
                placeholder="Número de teléfono" 
                value={form.telefono} 
                onChange={(e) => {
                  const soloNumeros = e.target.value.replace(/\D/g, "");
                  setForm({ ...form, telefono: soloNumeros });
                }}
                maxLength={9}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-green-500 outline-none transition" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Contraseña</label>
              <input 
                type="password" 
                required
                placeholder="••••••••" 
                value={form.password} 
                onChange={(e) => {
                  const val = e.target.value;
                  setForm({ ...form, password: val });
                  if (val.length === 0) {
                    setPassError('');
                  } else if (val.length < 4) {
                    setPassError('Mínimo 4 caracteres');
                  } else if (!/[A-Z]/.test(val)) {
                    setPassError('Debe tener al menos una mayúscula');
                  } else if (!/[a-z]/.test(val)) {
                    setPassError('Debe tener al menos una minúscula');
                  } else if (!/[0-9]/.test(val)) {
                    setPassError('Debe tener al menos un número');
                  } else if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(val)) {
                    setPassError('Debe tener al menos un símbolo');
                  } else {
                    setPassError('');
                  }
                }}
                autoComplete="off"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:ring-2 focus:ring-green-500 outline-none transition" 
              />
              {passError && (
                <p className="text-red-500 text-xs mt-1">{passError}</p>
              )}
            </div>
            <button type="submit" className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-all shadow-md text-sm mt-2">
              Registrarse como Usuario
            </button>
          </form>

          <div className="mt-6 space-y-4 text-center">
            <p className="text-gray-500 text-sm">
              ¿Ya tienes una cuenta? <Link to="/login" className="text-green-600 hover:underline font-semibold">Iniciar sesión</Link>
            </p>
            <Link to="/" className="block text-gray-400 hover:text-gray-600 text-sm">← Volver al inicio</Link>
          </div>
        </div>
      </div>
    </div>
  );
}