import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const Contacto = () => {
  const [form, setForm] = useState({ 
    nombres: '', 
    correo: '', 
    telefono: '', 
    mensaje: '' 
  });

  const [estado, setEstado] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loggedUser = localStorage.getItem('user');
    if (loggedUser) {
      const user = JSON.parse(loggedUser);
      setForm(prev => ({
        ...prev,
        nombres: user.nombre || user.nombres || '',
        correo: user.correo || user.email || '',
      }));
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setEstado(null);

    try {
      const response = await fetch('http://localhost:8080/mensajes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setEstado('success');
        setForm({ nombres: '', correo: '', telefono: '', mensaje: '' });
      } else {
        setEstado('error');
      }
    } catch (error) {
      console.error('Error:', error);
      setEstado('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* Header */}
      <section className="bg-green-700 text-white py-16 px-4 text-center">
        <span className="bg-green-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
          Contacto
        </span>
        <h1 className="text-4xl font-bold mt-4">¿Tienes alguna consulta?</h1>
        <p className="text-green-200 mt-2 text-lg">
          Estamos aquí para ayudarte. Escríbenos y te responderemos pronto.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Panel izquierdo - Info */}
          <div className="space-y-4">

            {[
              { icon: "📍", title: "Dirección", text: "La Libertad, Perú", color: "bg-blue-50 border-blue-100", iconBg: "bg-blue-100" },
              { icon: "📞", title: "Teléfono", text: "+51 999 999 999", color: "bg-green-50 border-green-100", iconBg: "bg-green-100" },
              { icon: "✉️", title: "Correo electrónico", text: "lapoza@gmail.com", color: "bg-purple-50 border-purple-100", iconBg: "bg-purple-100" },
              { icon: "🕐", title: "Horario de atención", text: "Lunes a Domingo · 6:00 am - 10:30 pm", color: "bg-orange-50 border-orange-100", iconBg: "bg-orange-100" },
            ].map((item, i) => (
              <div key={i} className={`flex items-center gap-4 p-5 rounded-2xl border-2 ${item.color} hover:shadow-md transition-all duration-300 hover:-translate-y-0.5`}>
                <div className={`w-12 h-12 ${item.iconBg} rounded-xl flex items-center justify-center text-2xl flex-shrink-0`}>
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{item.title}</p>
                  <p className="text-gray-800 font-semibold mt-0.5">{item.text}</p>
                </div>
              </div>
            ))}

            {/* Redes sociales */}
            <div className="bg-white rounded-2xl border-2 border-gray-100 p-5">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-4">Síguenos en redes</p>
              <div className="flex gap-3">
                <a href="#" className="w-11 h-11 bg-blue-600 hover:bg-blue-500 rounded-xl flex items-center justify-center transition-transform hover:scale-110 shadow-sm">
                  <span className="text-white font-bold">f</span>
                </a>
                <a href="#" className="w-11 h-11 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-xl flex items-center justify-center transition-transform hover:scale-110 shadow-sm">
                  <span className="text-white font-bold text-xs">in</span>
                </a>
                <a href="#" className="w-11 h-11 bg-black rounded-xl flex items-center justify-center transition-transform hover:scale-110 shadow-sm">
                  <span className="text-white font-bold text-xs">tt</span>
                </a>
                <a href="#" className="w-11 h-11 bg-red-600 hover:bg-red-500 rounded-xl flex items-center justify-center transition-transform hover:scale-110 shadow-sm">
                  <span className="text-white font-bold">▶</span>
                </a>
                <a href="#" className="w-11 h-11 bg-green-500 hover:bg-green-600 rounded-xl flex items-center justify-center transition-transform hover:scale-110 shadow-sm">
                  <span className="text-white font-bold text-xs">ws</span>
                </a>
              </div>
            </div>

          </div>

          {/* Panel derecho - Formulario */}
          <div className="bg-white rounded-2xl shadow-sm border-2 border-gray-100 p-8">

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Envíanos un mensaje</h2>
              <p className="text-gray-400 text-sm mt-1">Te responderemos en menos de 24 horas</p>
            </div>

            {estado === 'success' && (
              <div className="mb-6 bg-green-50 border-2 border-green-200 rounded-xl px-4 py-4 flex items-start gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-green-600 font-bold">✓</span>
                </div>
                <div>
                  <p className="text-green-700 font-bold text-sm">¡Mensaje enviado!</p>
                  <p className="text-green-600 text-xs mt-0.5">Te responderemos pronto a tu correo.</p>
                </div>
              </div>
            )}

            {estado === 'error' && (
              <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-xl px-4 py-4 flex items-start gap-3">
                <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-600 font-bold">✕</span>
                </div>
                <div>
                  <p className="text-red-700 font-bold text-sm">Error al enviar</p>
                  <p className="text-red-600 text-xs mt-0.5">Hubo un problema. Inténtalo de nuevo.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Nombre completo <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Juan García"
                  value={form.nombres}
                  onChange={e => setForm({ ...form, nombres: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Correo electrónico <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={form.correo}
                  onChange={e => setForm({ ...form, correo: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Teléfono
                </label>
                <input
                  type="tel"
                  placeholder="+51 999 999 999"
                  value={form.telefono}
                  onChange={e => setForm({ ...form, telefono: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">
                  Mensaje <span className="text-red-400">*</span>
                </label>
                <textarea
                  rows="4"
                  placeholder="Escribe tu consulta aquí..."
                  value={form.mensaje}
                  onChange={e => setForm({ ...form, mensaje: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-4 focus:ring-green-50 transition resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full font-bold py-4 rounded-xl transition-all text-sm shadow-md ${
                  loading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-700 hover:bg-green-800 text-white hover:shadow-lg'
                }`}
              >
                {loading ? "⏳ Enviando mensaje..." : "✉️ Enviar mensaje"}
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contacto;