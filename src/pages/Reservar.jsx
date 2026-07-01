import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { initMercadoPago, CardPayment } from '@mercadopago/sdk-react';
import Navbar from '../components/Navbar';
import Swal from 'sweetalert2';

initMercadoPago('APP_USR-5db5d508-a730-4143-a63c-d9fd3bb365dc', { locale: 'es-PE' });

const Reservar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state || {};
  const { fecha, horario, etiquetas, tipoSeleccionado, dias, horas, mes, horasPorDia } = state;

  const [tipo] = useState(tipoSeleccionado || 'cancha');
  const esAcademia = tipo === 'Academia';
  const esEvento = tipo === 'evento';

  const [userId, setUserId] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [paso, setPaso] = useState(1);

  const [metodoPago, setMetodoPago] = useState('tarjeta');

  const [yapePhone, setYapePhone] = useState('');
  const [yapeOtp, setYapeOtp] = useState('');
  const [yapeCargando, setYapeCargando] = useState(false);

  const [codigoGenerado] = useState(`LP-${Math.floor(10000 + Math.random() * 90000)}`);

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

  const calcularPrecio = () => {
    if (esEvento) return 0;
    if (esAcademia) return 2;
    const cancha = state.cancha || 'Cancha Grande';
    if (cancha === 'Cancha Mediana') return 2;
    return 2;
  };

  const precio = calcularPrecio();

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

  if (!esAcademia && (!fecha || !horario)) {
    return (
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Datos incompletos</h1>
        <Link to="/disponibilidad" className="bg-green-700 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-800 transition">
          Volver
        </Link>
      </div>
    );
  }

  const obtenerFechasDelDia = (nombreDia) => {
    const fechas = [];
    const ahora = new Date();
    const anio = ahora.getFullYear();
    const mesActual = ahora.getMonth();
    const diasEnMes = new Date(anio, mesActual + 1, 0).getDate();
    for (let i = 1; i <= diasEnMes; i++) {
      const fechaTest = new Date(anio, mesActual, i);
      const nombreDiaLocal = fechaTest.toLocaleDateString('es-ES', { weekday: 'long' });
      if (nombreDiaLocal.toLowerCase().includes(nombreDia.toLowerCase())) {
        fechas.push(fechaTest.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' }));
      }
    }
    return fechas;
  };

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
    { id: 'camisetas', icon: '🎽', nombre: 'Camisetas' },
    { id: 'conos',     icon: '🚩', nombre: 'Conos' },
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
    if (esEvento || esAcademia || metodoPago === 'pendiente') {
      await guardarReserva();
      return;
    }
    setPaso(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onPaymentError = (error) => {
    console.error('Error en pago:', error);
    Swal.fire('Error', 'Ocurrió un error al procesar el pago.', 'error');
  };

  const guardarReserva = async () => {

    setCargando(true);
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
        dias,
        horas,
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
                dias,
                horasPorDia,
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

    try {
      let response;
      if (tipo === 'cancha') {
        const hOriginal = Array.isArray(horario) ? horario[0] : horario;
        const reservaData = {
          fecha,
          hora: formatearHoraParaJava(hOriginal),
          usuario: { id: userId },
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
          fecha,
          hora: formatearHoraParaJava(h),
          usuario: { id: userId },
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

      if (!response.ok) throw new Error('Error al guardar la reserva');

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
      Swal.fire('Error', 'No se pudo guardar la reserva. Verifica que el backend esté activo.', 'error');
    }
  };

  const handlePagarYape = async () => {
    if (!yapePhone || yapePhone.length < 9) {
      Swal.fire('Error', 'Ingresa un número de celular Yape válido (9 dígitos).', 'error');
      return;
    }
    if (!yapeOtp || yapeOtp.length < 6) {
      Swal.fire('Error', 'Ingresa el código OTP de 6 dígitos que llegó a tu celular.', 'error');
      return;
    }

    setYapeCargando(true);
    try {
      const res = await fetch('http://localhost:8080/pagos/yape', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          monto: precio,
          otp: yapeOtp,
          phoneNumber: yapePhone,
          codigo_reserva: codigoGenerado,
          payer: {
            email: form.correo,
            identification: { type: 'DNI', number: form.dni },
          },
        }),
      });
      const data = await res.json();
      setYapeCargando(false);

      if (data.status === 'approved') {
        await guardarReserva();
      } else {
        Swal.fire('Pago rechazado', 'No se pudo completar el pago con Yape. Verifica el OTP y tu número.', 'warning');
      }
    } catch (e) {
      setYapeCargando(false);
      Swal.fire('Error', 'Ocurrió un error al procesar el pago con Yape.', 'error');
    }
  };

  const listaEtiquetas = Array.isArray(etiquetas) ? etiquetas : etiquetas ? [etiquetas] : [];
  const listaDias = Array.isArray(dias) ? dias : [];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <section className="bg-green-700 text-white py-14 px-4 text-center">
        <span className="bg-green-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
          {esEvento ? 'Evento / Campeonato' : esAcademia ? 'Academia' : 'Uso de Cancha'}
        </span>
        <h1 className="text-4xl font-bold mt-4">
          {paso === 2 ? 'Pago de Reserva' : 'Formulario de Reserva'}
        </h1>
        <p className="text-green-200 mt-2">
          {paso === 2 ? 'Completa tu pago para confirmar' : 'Completa los datos para confirmar tu reserva'}
        </p>

        {!esEvento && !esAcademia && (
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold ${paso === 1 ? 'bg-white text-green-700' : 'bg-green-600 text-white'}`}>
              {paso > 1 ? '✓' : '1'} Datos
            </div>
            <div className="h-px w-8 bg-green-500"></div>
            <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold ${paso === 2 ? 'bg-white text-green-700' : 'bg-green-600 text-white opacity-50'}`}>
              2 Pago
            </div>
            <div className="h-px w-8 bg-green-500"></div>
            <div className="flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-green-600 text-white opacity-50">
              3 Listo
            </div>
          </div>
        )}
      </section>

      <div className="max-w-3xl mx-auto px-4 py-10">

        {/* ========== PASO 1: FORMULARIO ========== */}
        {paso === 1 && (
          <>
            {/* RESUMEN CHIPS */}
            <div className="bg-green-50 border border-green-200 rounded-2xl p-5 mb-6">
              <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">Resumen de tu reserva</p>
              <div className="flex flex-wrap gap-3">
                {esAcademia ? (
                  <>
                    {mes && <span className="bg-green-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full">🗓️ {mes}</span>}
                    {listaDias.map((dia, i) => (
                      <span key={i} className="bg-green-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">📅 {dia}</span>
                    ))}
                    <span className="text-sm font-semibold px-4 py-1.5 rounded-full bg-purple-500 text-white">🎓 Academia</span>
                    {state.cancha && <span className="bg-gray-200 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded-full">🏟️ {state.cancha}</span>}
                  </>
                ) : (
                  <>
                    <span className="bg-green-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full">📅 {fecha}</span>
                    {listaEtiquetas.map((et, i) => (
                      <span key={i} className="bg-green-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">⏰ {et}</span>
                    ))}
                    <span className={`text-sm font-semibold px-4 py-1.5 rounded-full ${esEvento ? 'bg-yellow-500 text-white' : 'bg-blue-100 text-blue-700'}`}>
                      {esEvento ? '🏆 Evento / Campeonato' : '⚽ Uso de cancha'}
                    </span>
                    {state.cancha && <span className="bg-gray-200 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded-full">🏟️ {state.cancha}</span>}
                    {!esEvento && (
                      <span className="bg-green-800 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                        💰 S/ {precio.toFixed(2)}
                      </span>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* ── CALENDARIO ACADEMIA: CADA DIA CON SUS HORARIOS ── */}
            {esAcademia && (
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-6">

                {/* MENSAJE GRANDE */}
                <div className="bg-green-700 text-white rounded-2xl px-5 py-4 mb-5 text-center">
                  <p className="text-base font-black uppercase tracking-wide">
                    📅 Este horario se repetirá durante todo el mes
                  </p>
                  <p className="text-green-200 text-xs mt-1 font-semibold">
                    de {new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                  </p>
                </div>

                <h3 className="text-blue-800 font-bold mb-4 uppercase text-xs tracking-widest">
                  Calendario de Entrenamientos:
                </h3>

                {/* CADA DIA CON SUS HORARIOS Y FECHAS */}
                {horasPorDia && Object.entries(horasPorDia).map(([dia, horarios]) => {
                  const horariosArray = Array.isArray(horarios) ? horarios : [horarios];
                  const fechasDelDia = obtenerFechasDelDia(dia);
                  return (
                    <div key={dia} className="bg-white border border-blue-200 rounded-2xl p-4 mb-4 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-green-700 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
                          {dia}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {horariosArray.map((h, i) => (
                          <span key={i} className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                            ⏰ {h.label || h}
                          </span>
                        ))}
                      </div>
                      <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mb-2">
                        Fechas este mes:
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {fechasDelDia.map((f, i) => (
                          <span key={i} className="bg-white border border-blue-300 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}

                {/* Fallback si no hay horasPorDia */}
                {!horasPorDia && listaDias.length > 0 && (
                  <>
                    {listaDias.map(dia => {
                      const fechasDelDia = obtenerFechasDelDia(dia);
                      return (
                        <div key={dia} className="bg-white border border-blue-200 rounded-2xl p-4 mb-4 shadow-sm">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="bg-green-700 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
                              {dia}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {listaEtiquetas.map((h, i) => (
                              <span key={i} className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                                ⏰ {h}
                              </span>
                            ))}
                          </div>
                          <p className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mb-2">Fechas este mes:</p>
                          <div className="flex flex-wrap gap-1.5">
                            {fechasDelDia.map((f, i) => (
                              <span key={i} className="bg-white border border-blue-300 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm">
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}

              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center text-sm">👤</span>
                  Datos personales
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Nombres</label>
                    <input type="text" value={form.nombres} readOnly className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm text-gray-600 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Apellidos</label>
                    <input type="text" value={form.apellidos} readOnly className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm text-gray-600 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">DNI</label>
                    <input type="text" placeholder="Ingresa tu DNI" value={form.dni} onChange={e => setForm({ ...form, dni: e.target.value.replace(/\D/g, '').slice(0, 8) })} className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" required maxLength={8} />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Teléfono</label>
                    <input type="tel" placeholder="Ingresa tu teléfono" value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" required />
                  </div>
                </div>
              </div>

              {esEvento && (
                <div className="bg-white rounded-2xl shadow-sm border border-yellow-100 p-6">
                  <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 bg-yellow-100 rounded-lg flex items-center justify-center text-sm">🏆</span>
                    Datos del evento
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Nombre del evento</label>
                      <input type="text" placeholder="Ej: Torneo relámpago inter-barrios" value={form.nombreEvento} onChange={e => setForm({ ...form, nombreEvento: e.target.value })} className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-yellow-400" required={esEvento} />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Descripción</label>
                      <textarea placeholder="Describe brevemente el evento..." value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} rows={3} className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-yellow-400 resize-none" />
                    </div>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-xs text-yellow-700 font-medium">
                      🏆 Tienes <strong>{listaEtiquetas.length} bloque(s)</strong> reservados. Gratis.
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-base font-bold text-gray-800 mb-1 flex items-center gap-2">
                  <span className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center text-sm">🎽</span>
                  Implementos deportivos
                </h2>
                <p className="text-xs text-gray-400 mb-4">Opcional — selecciona lo que necesites</p>
                <div className="grid grid-cols-3 gap-3">
                  {listaImplementos.map(imp => (
                    <div key={imp.id} onClick={() => toggleImplemento(imp.id)}
                      className={`border-2 rounded-xl p-3 text-center cursor-pointer transition-all duration-200 ${implementos.includes(imp.id) ? 'border-green-600 bg-green-50 scale-105 shadow-sm' : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'}`}>
                      <div className="text-2xl mb-1">{imp.icon}</div>
                      <p className="text-xs font-semibold text-gray-700">{imp.nombre}</p>
                      {implementos.includes(imp.id) && <p className="text-xs text-green-600 font-bold mt-1">✓</p>}
                    </div>
                  ))}
                </div>
              </div>

              {/* ===== OPCIÓN PENDIENTE DE PAGO - solo cancha normal ===== */}
              {!esAcademia && !esEvento && (
                <div
                  onClick={() => setMetodoPago(metodoPago === 'pendiente' ? 'tarjeta' : 'pendiente')}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    metodoPago === 'pendiente'
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 bg-white hover:border-orange-300'
                  }`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                    metodoPago === 'pendiente' ? 'border-orange-500 bg-orange-500' : 'border-gray-300'
                  }`}>
                    {metodoPago === 'pendiente' && <div className="w-2 h-2 rounded-full bg-white"></div>}
                  </div>
                  <div>
                    <p className={`font-bold text-sm ${metodoPago === 'pendiente' ? 'text-orange-700' : 'text-gray-700'}`}>
                      ⏳ Reservar con pago pendiente
                    </p>
                    <p className="text-xs text-gray-400">Paga en el local antes de usar la cancha</p>
                  </div>
                </div>
              )}

              <button type="submit" disabled={cargando}
                className={`w-full font-bold py-4 rounded-xl transition text-lg shadow-md text-white ${
                  cargando ? 'bg-gray-400 cursor-not-allowed'
                  : esAcademia ? 'bg-purple-700 hover:bg-purple-800 active:scale-95'
                  : esEvento ? 'bg-yellow-600 hover:bg-yellow-700 active:scale-95'
                  : metodoPago === 'pendiente' ? 'bg-orange-500 hover:bg-orange-600 active:scale-95'
                  : 'bg-green-700 hover:bg-green-800 active:scale-95'
                }`}>
                {cargando ? '⏳ Procesando...'
                  : esAcademia ? '🎓 Confirmar reserva Academia →'
                  : esEvento ? '🏆 Confirmar evento gratis →'
                  : metodoPago === 'pendiente' ? '✅ Confirmar reserva (pago en local) →'
                  : `💳 Continuar al pago · S/ ${precio.toFixed(2)} →`}
              </button>
            </form>
          </>
        )}

        {/* ========== PASO 2: PAGO ========== */}
        {paso === 2 && (
          <div className="space-y-6">

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5">
              <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mb-3">Resumen del pago</p>
              <div className="flex flex-wrap gap-3">
                <span className="bg-blue-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full">📅 {fecha}</span>
                {listaEtiquetas.map((et, i) => (
                  <span key={i} className="bg-blue-600 text-white text-sm font-semibold px-4 py-1.5 rounded-full">⏰ {et}</span>
                ))}
                {state.cancha && <span className="bg-gray-200 text-gray-700 text-sm font-semibold px-4 py-1.5 rounded-full">🏟️ {state.cancha}</span>}
                <span className="bg-green-700 text-white text-sm font-semibold px-4 py-1.5 rounded-full">💰 S/ {precio.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-7 h-7 bg-green-100 rounded-lg flex items-center justify-center text-sm">👤</span>
                <h2 className="text-base font-bold text-gray-800">Datos del titular</h2>
                <span className="ml-auto text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">🔒 No editable</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Nombre</label>
                  <input type="text" value={`${form.nombres} ${form.apellidos}`} readOnly className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-xl text-sm text-gray-600 outline-none cursor-not-allowed" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">DNI</label>
                  <input type="text" value={form.dni} readOnly className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-xl text-sm text-gray-600 outline-none cursor-not-allowed" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Correo</label>
                  <input type="text" value={form.correo} readOnly className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-xl text-sm text-gray-600 outline-none cursor-not-allowed" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 bg-blue-100 rounded-lg flex items-center justify-center text-sm">💳</span>
                Elige tu método de pago
              </h2>

              <div className="flex gap-3 mb-6">
                <button onClick={() => setMetodoPago('tarjeta')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-semibold text-sm transition-all ${metodoPago === 'tarjeta' ? 'border-green-600 bg-green-50 text-green-700' : 'border-gray-200 text-gray-500 hover:border-gray-300 bg-white'}`}>
                  💳 Tarjeta
                </button>
                <button onClick={() => setMetodoPago('yape')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-semibold text-sm transition-all ${metodoPago === 'yape' ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-500 hover:border-gray-300 bg-white'}`}>
                  📱 Yape
                </button>
              </div>

              {metodoPago === 'tarjeta' && (
                <CardPayment
                  initialization={{
                    amount: precio,
                    payer: {
                      email: form.correo,
                      identification: { type: 'DNI', number: form.dni },
                    },
                  }}
                  onSubmit={async (cardFormData) => {
                    try {
                      const res = await fetch('http://localhost:8080/pagos/procesar', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                          token: cardFormData.token,
                          installments: cardFormData.installments,
                          monto: precio,
                          payment_method_id: cardFormData.payment_method_id,
                          codigo_reserva: codigoGenerado, 
                          payer: {
                            email: form.correo,
                            identification: { type: 'DNI', number: form.dni },
                          },
                        }),
                      });
                      const data = await res.json();
                      if (data.status === 'approved') {
                        await guardarReserva();
                      } else {
                        Swal.fire('Pago rechazado', 'Intenta con otra tarjeta.', 'warning');
                      }
                    } catch (e) {
                      onPaymentError(e);
                    }
                  }}
                  onError={onPaymentError}
                  customization={{
                    paymentMethods: { maxInstallments: 1 },
                    visual: {
                      hideFormTitle: true,
                      style: {
                        theme: 'default',
                        customVariables: {
                          baseColor: '#15803d',
                          borderRadiusFull: '12px',
                        },
                      },
                    },
                  }}
                />
              )}

              {metodoPago === 'yape' && (
                <div className="space-y-4">
                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 text-sm text-purple-800">
                    <p className="font-bold mb-2">📱 Cómo pagar con Yape:</p>
                    <ol className="list-decimal list-inside space-y-1 text-purple-700 text-xs">
                      <li>Abre tu app Yape en tu celular</li>
                      <li>Ingresa tu número vinculado a Yape abajo</li>
                      <li>Recibirás un código OTP en tu app Yape</li>
                      <li>Ingresa ese código y haz clic en Pagar</li>
                    </ol>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                    <p className="text-xs text-green-600 font-semibold uppercase tracking-widest mb-1">Total a pagar</p>
                    <p className="text-3xl font-bold text-green-700">S/ {precio.toFixed(2)}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Número de celular vinculado a Yape</label>
                    <input type="tel" placeholder="9XX XXX XXX" maxLength={9} value={yapePhone} onChange={e => setYapePhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-1 block">Código OTP (llega a tu app Yape)</label>
                    <input type="tel" placeholder="000000" maxLength={6} value={yapeOtp} onChange={e => setYapeOtp(e.target.value.replace(/\D/g, ''))}
                      className="w-full border border-gray-200 p-3 rounded-xl text-sm outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent tracking-widest text-center text-lg font-bold" />
                  </div>
                  <button onClick={handlePagarYape} disabled={yapeCargando}
                    className={`w-full font-bold py-4 rounded-xl transition text-lg shadow-md text-white ${yapeCargando ? 'bg-gray-400 cursor-not-allowed' : 'bg-purple-700 hover:bg-purple-800 active:scale-95'}`}>
                    {yapeCargando ? '⏳ Procesando Yape...' : `📱 Pagar S/ ${precio.toFixed(2)} con Yape`}
                  </button>
                  <p className="text-xs text-gray-400 text-center">🔒 Tu número no se almacena en nuestros servidores</p>
                </div>
              )}
            </div>

            <button onClick={() => setPaso(1)} className="w-full bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition">
              ← Volver a los datos
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Reservar;