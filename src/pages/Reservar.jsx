import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Swal from 'sweetalert2';

const Reservar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const { fecha, horario, etiquetas, tipoSeleccionado, dias, horas, mes } = state;

  const [tipo] = useState(tipoSeleccionado || 'cancha');
  const esAcademia = tipo === 'Academia';
  const esEvento = tipo === 'evento';

  const [userId, setUserId] = useState(null);
  const [cargando, setCargando] = useState(false);

  const [form, setForm] = useState({
    nombres: '',
    apellidos: '',
    dni: '',
    telefono: '',
    correo: '',
    nombreEvento: '',
    descripcion: '',
  });
  const [implementos, setImplementos] = useState([]);

  useEffect(() => {
    const userLogged = localStorage.getItem('user');
    if (userLogged) {
      const user = JSON.parse(userLogged);
      setUserId(user.id);
      const nombreCompleto = user.nombre || '';
      const partes = nombreCompleto.trim().split(/\s+/);
      setForm(prev => ({
        ...prev,
        nombres: partes[0] || '',
        apellidos: partes.slice(1).join(' ') || '',
        correo: user.correo || '',
        telefono: user.telefono || '',
      }));
    }
  }, []);

  // Validación: solo bloquea si NO es academia y le faltan datos
  if (!esAcademia && (!fecha || !horario)) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-red-600 mb-4">⚠️ Datos incompletos</h1>
        <Link to="/disponibilidad" className="bg-green-700 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-800 transition">
          Volver
        </Link>
      </div>
    );
  }

  // --- FUNCIÓN PARA OBTENER FECHAS DEL MES ---
  const obtenerFechasDelMes = (diasSeleccionados) => {
    const fechas = [];
    const ahora = new Date();
    const anio = ahora.getFullYear();
    const mesActual = ahora.getMonth();
    const diasEnMes = new Date(anio, mesActual + 1, 0).getDate();
    for (let i = 1; i <= diasEnMes; i++) {
      const fechaTest = new Date(anio, mesActual, i);
      const nombreDia = fechaTest.toLocaleDateString('es-ES', { weekday: 'long' });
      if (diasSeleccionados.some(d => nombreDia.toLowerCase().includes(d.toLowerCase()))) {
        fechas.push(fechaTest.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }));
      }
    }
    return fechas;
  };

  const listaImplementos = [
    { id: 'balon',     icon: '⚽', nombre: 'Balón' },
    { id: 'arcos',     icon: '🥅', nombre: 'Arcos' },
    { id: 'guantes',   icon: '🧤', nombre: 'Guantes' },
    { id: 'camisetas', icon: '🎽', nombre: 'Camisetas' },
    { id: 'conos',     icon: '🚩', nombre: 'Conos' },
    { id: 'agua',      icon: '💧', nombre: 'Agua' },
  ];

  const toggleImplemento = (id) => {
    setImplementos(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const formatearHoraParaJava = (h) => {
    if (!h) return "00:00";
    let limpia = h.split(' - ')[0].trim();
    if (limpia.length === 4) limpia = `0${limpia}`;
    return limpia;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userId) {
      Swal.fire('Error', 'No se encontró el usuario. Por favor inicia sesión.', 'error');
      return;
    }

    setCargando(true);

    // --- LÓGICA EXCLUSIVA PARA ACADEMIA ---
    if (esAcademia) {
     const fechasAcademiaGeneradas = (() => {
     const fechas = [];
     const ahora = new Date();
     const anio = ahora.getFullYear();
     const mesActual = ahora.getMonth();
     const diasEnMes = new Date(anio, mesActual + 1, 0).getDate();
      for (let i = 1; i <= diasEnMes; i++) {
     const fechaTest = new Date(anio, mesActual, i);
     const nombreDia = fechaTest.toLocaleDateString('es-ES', { weekday: 'long' });
       if (dias && dias.some(d => nombreDia.toLowerCase().includes(d.toLowerCase()))) {
        fechas.push(fechaTest.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }));
      }
     }
       return fechas.join(', ');
      })();

      const payloadAcademia = {
        dias: dias,
        horas: horas,
        usuarioId: userId,
        tipo: "Academia",
        correo: form.correo,
        nombre: form.nombres + ' ' + form.apellidos,
        cancha: state.cancha || 'Cancha Grande',
        mes: new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(new Date()),
        fechasClases: fechasAcademiaGeneradas,
      };
      try {
        const response = await fetch('http://localhost:8080/reservas/academia', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payloadAcademia),
        });
        if (response.ok) {
          setCargando(false);
          Swal.fire('¡Éxito!', 'Mes bloqueado para la Academia correctamente', 'success')
            .then(() => navigate('/confirmacion', {
              state: {
                tipo: 'Academia',
                form,
                implementos,
                codigoReserva: `ACAD-${Math.floor(10000 + Math.random() * 90000)}`,
                dias: dias,
                mes: new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(new Date()),
                horario: state.etiquetas,
                cancha: state.cancha || 'Cancha Grande',
              }
            }));
        } else {
          throw new Error('Error en la respuesta del servidor');
        }
      } catch (error) {
        setCargando(false);
        Swal.fire('Error', 'No se pudo guardar la reserva de la academia', 'error');
      }
      return;
    }
    // --- FIN LÓGICA ACADEMIA ---

    const codigoGenerado = `LP-${Math.floor(10000 + Math.random() * 90000)}`;

    try {
      let response;

      if (tipo === 'cancha') {
        const hOriginal = Array.isArray(horario) ? horario[0] : horario;
        const reservaData = {
          fecha: fecha,
          hora: formatearHoraParaJava(hOriginal),
          cliente: { id: userId },
          codigoReserva: codigoGenerado,
          tipoReserva: 'Normal',
          implementos: implementos.join(', '),
          nombreEvento: 'Uso Normal',
          descripcionEvento: 'Sin descripción',
          estado: 'Pendiente',
          tipo: state.cancha || 'Cancha Grande',
        };
        response = await fetch('http://localhost:8080/reservas', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reservaData),
        });
      } else {
        const horasOriginales = Array.isArray(horario) ? horario : [horario];
        const reservas = horasOriginales.map((h) => ({
          fecha: fecha,
          hora: formatearHoraParaJava(h),
          cliente: { id: userId },
          codigoReserva: codigoGenerado,
          tipoReserva: 'Evento / Campeonato',
          implementos: implementos.join(', '),
          nombreEvento: form.nombreEvento || 'Evento sin nombre',
          descripcionEvento: form.descripcion || 'Sin descripción',
          estado: 'Pendiente',
          tipo: state.cancha || 'Cancha Grande',
        }));
        response = await fetch('http://localhost:8080/reservas/multiple', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(reservas),
        });
      }

      if (!response.ok) {
        throw new Error('Error al guardar la reserva');
      }

      setCargando(false);
      Swal.fire({
        title: '¡Reserva confirmada!',
        text: `Código: ${codigoGenerado}`,
        icon: 'success',
        confirmButtonColor: '#15803d',
      }).then(() => {
        navigate('/confirmacion', {
          state: {
            fecha,
            horario: etiquetas,
            tipo,
            form,
            implementos,
            codigoReserva: codigoGenerado,
            cancha: state.cancha,
          },
        });
      });

    } catch (error) {
      setCargando(false);
      console.error("Error en submit:", error);
      Swal.fire('Error', 'No se pudo guardar la reserva. Verifica que el backend esté activo.', 'error');
    }
  };

  const listaEtiquetas = Array.isArray(etiquetas) ? etiquetas : etiquetas ? [etiquetas] : [];
  const listaDias = Array.isArray(dias) ? dias : [];
  const listaHoras = Array.isArray(horas) ? horas : [];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <section className="bg-green-700 text-white py-14 px-4 text-center">
        <span className="bg-green-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
          {esEvento ? 'Evento / Campeonato' : esAcademia ? 'Academia' : 'Uso de Cancha'}
        </span>
        <h1 className="text-4xl font-bold mt-4">Formulario de Reserva</h1>
        <p className="text-green-200 mt-2">Completa los datos para confirmar tu reserva</p>
      </section>

      <div className="max-w-3xl mx-auto px-4 py-10">

        {/* Resumen de reserva */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6">
          <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">Resumen de tu reserva</p>
          <div className="flex flex-wrap gap-3">
            {esAcademia ? (
              <>
                {mes && (
                  <span className="bg-green-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    🗓️ {mes}
                  </span>
                )}
                {listaDias.map((dia, i) => (
                  <span key={i} className="bg-green-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    📅 {dia}
                  </span>
                ))}
                
                <span className="text-sm font-semibold px-4 py-1.5 rounded-full bg-purple-500 text-white">
                  🎓 Academia
                </span>
                {state.cancha && (
                  <span className="bg-gray-200 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded-full">
                    🏟️ {state.cancha}
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="bg-green-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                  📅 {fecha}
                </span>
                {listaEtiquetas.map((et, i) => (
                  <span key={i} className="bg-green-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    ⏰ {et}
                  </span>
                ))}
                <span className={`text-sm font-semibold px-4 py-1.5 rounded-full ${
                  esEvento ? 'bg-yellow-500 text-white' : 'bg-blue-100 text-blue-700'
                }`}>
                  {esEvento ? '🏆 Evento / Campeonato' : '⚽ Uso de cancha'}
                </span>
                {state.cancha && (
                  <span className="bg-gray-200 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded-full">
                    🏟️ {state.cancha}
                </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* CALENDARIO DE ENTRENAMIENTOS - Solo para Academia */}
        {esAcademia && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-6">
            <h3 className="text-blue-800 font-bold mb-3 uppercase text-xs">📅 Calendario de Entrenamientos:</h3>
            <div className="grid grid-cols-1 gap-4">
              <div>
                <p className="text-gray-600 text-sm mb-2 font-semibold">Tus clases serán los días:</p>
                <div className="flex flex-wrap gap-2">
                  {obtenerFechasDelMes(state?.dias || []).map((fechaStr, index) => (
                    <span key={index} className="bg-white border border-blue-300 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                      {fechaStr}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-blue-100 pt-3">
                <p className="text-gray-600 text-sm mb-2 font-semibold">En los horarios:</p>
                <div className="flex flex-wrap gap-2">
                  {state?.etiquetas?.map((hora, index) => (
                    <span key={index} className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                      ⏰ {hora}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-[10px] text-blue-500 italic">
              * Este horario se repetirá durante todo el mes de {new Date().toLocaleDateString('es-ES', { month: 'long' })}.
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Datos personales */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center text-sm">👤</span>
              Datos personales
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Nombres</label>
                <input
                  type="text"
                  value={form.nombres}
                  readOnly
                  className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm text-gray-600 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Apellidos</label>
                <input
                  type="text"
                  value={form.apellidos}
                  readOnly
                  className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm text-gray-600 outline-none"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">DNI</label>
                <input
                  type="text"
                  placeholder="Ingresa tu DNI"
                  value={form.dni}
                  onChange={e => setForm({ ...form, dni: e.target.value })}
                  className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                  maxLength={8}
                />
              </div>
              <div>
                <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Teléfono</label>
                <input
                  type="tel"
                  placeholder="Ingresa tu teléfono"
                  value={form.telefono}
                  onChange={e => setForm({ ...form, telefono: e.target.value })}
                  className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
            </div>
          </div>

          {/* Datos del evento */}
          {esEvento && (
            <div className="bg-white rounded-2xl shadow-sm border border-yellow-100 p-6">
              <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-yellow-100 rounded-lg flex items-center justify-center text-sm">🏆</span>
                Datos del evento
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Nombre del evento</label>
                  <input
                    type="text"
                    placeholder="Ej: Torneo relámpago inter-barrios"
                    value={form.nombreEvento}
                    onChange={e => setForm({ ...form, nombreEvento: e.target.value })}
                    className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                    required={esEvento}
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Descripción</label>
                  <textarea
                    placeholder="Describe brevemente el evento..."
                    value={form.descripcion}
                    onChange={e => setForm({ ...form, descripcion: e.target.value })}
                    rows={3}
                    className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
                  />
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-xs text-yellow-700 font-medium">
                  🏆 Tienes <strong>{listaEtiquetas.length} bloque(s)</strong> reservados para este evento.
                  Se guardarán como registros separados con el mismo código de reserva.
                </div>
              </div>
            </div>
          )}


          {/* Implementos deportivos */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-bold text-gray-800 mb-1 flex items-center gap-2">
              <span className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center text-sm">🎽</span>
              Implementos deportivos
            </h2>
            <p className="text-xs text-gray-400 mb-4">Opcional — selecciona lo que necesites</p>
            <div className="grid grid-cols-3 gap-3">
              {listaImplementos.map(imp => (
                <div
                  key={imp.id}
                  onClick={() => toggleImplemento(imp.id)}
                  className={`border-2 rounded-xl p-3 text-center cursor-pointer transition-all duration-200 
                    ${implementos.includes(imp.id)
                      ? 'border-green-600 bg-green-50 scale-105 shadow-sm'
                      : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                    }`}
                >
                  <div className="text-2xl mb-1">{imp.icon}</div>
                  <p className="text-xs font-semibold text-gray-700">{imp.nombre}</p>
                  {implementos.includes(imp.id) && (
                    <p className="text-xs text-green-600 font-bold mt-1">✓</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={cargando}
            className={`w-full font-bold py-4 rounded-xl transition text-lg shadow-md text-white
              ${cargando
                ? 'bg-gray-400 cursor-not-allowed'
                : esAcademia
                ? 'bg-purple-700 hover:bg-purple-800 active:scale-95'
                : 'bg-green-700 hover:bg-green-800 active:scale-95'
              }`}
          >
            {cargando
              ? '⏳ Guardando reserva...'
              : esAcademia
              ? '🎓 Confirmar reserva Academia →'
              : '✅ Confirmar reserva →'
            }
          </button>

        </form>
      </div>
    </div>
  );
};

export default Reservar;