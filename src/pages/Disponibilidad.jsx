import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Swal from 'sweetalert2';

const diasSemana = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

const diasMap = {
  'Lunes': 1, 'Martes': 2, 'Miércoles': 3,
  'Jueves': 4, 'Viernes': 5, 'Sábado': 6, 'Domingo': 0
};

const obtenerFechaDelDia = (nombreDia) => {
  const diaNum = diasMap[nombreDia];
  const hoyDate = new Date();
  const diff = (diaNum - hoyDate.getDay() + 7) % 7;
  const fechaDia = new Date(hoyDate);
  fechaDia.setDate(hoyDate.getDate() + diff);
  return fechaDia.toLocaleDateString('en-CA');
};

const Disponibilidad = () => {
  const navigate = useNavigate();
  const [fecha, setFecha] = useState(new Date().toLocaleDateString('en-CA'));
  const [seleccionados, setSeleccionados] = useState([]);
  const [horasOcupadas, setHorasOcupadas] = useState([]);
  const [esEventoMasivo, setEsEventoMasivo] = useState(false);
  const [cargando, setCargando] = useState(false);

  const location = useLocation();

  const vieneDeEventos = location.state?.fuente === "evento";
  const infoAcademia   = location.state;
  const esAcademia = infoAcademia && typeof infoAcademia.tipo === "string" && infoAcademia.tipo.startsWith("Academia");

  const [tipoReserva, setTipoReserva] = useState(vieneDeEventos ? 'evento' : 'cancha');

  // ── ESTADO MODO ACADEMIA ──
  const [diaActivo, setDiaActivo] = useState(null);
  const [ocupadosPorDia, setOcupadosPorDia] = useState({});
  // horasPorDia: { 'Lunes': [{ id, hora, label, turno }, ...], ... }  <- ahora es array
  const [horasPorDia, setHorasPorDia] = useState({});

  const horariosBase = [
    { id: 1,  hora: '06:00', label: '06:00 - 07:30', turno: '🌅 Mañana' },
    { id: 2,  hora: '07:30', label: '07:30 - 09:00', turno: '🌅 Mañana' },
    { id: 3,  hora: '09:00', label: '09:00 - 10:30', turno: '🌅 Mañana' },
    { id: 4,  hora: '10:30', label: '10:30 - 12:00', turno: '🌅 Mañana' },
    { id: 5,  hora: '12:00', label: '12:00 - 13:30', turno: '☀️ Tarde'  },
    { id: 6,  hora: '13:30', label: '13:30 - 15:00', turno: '☀️ Tarde'  },
    { id: 7,  hora: '15:00', label: '15:00 - 16:30', turno: '☀️ Tarde'  },
    { id: 8,  hora: '16:30', label: '16:30 - 18:00', turno: '☀️ Tarde'  },
    { id: 9,  hora: '18:00', label: '18:00 - 19:30', turno: '🌙 Noche'  },
    { id: 10, hora: '19:30', label: '19:30 - 21:00', turno: '🌙 Noche'  },
    { id: 11, hora: '21:00', label: '21:00 - 22:30', turno: '🌙 Noche'  },
    { id: 12, hora: '22:30', label: '22:30 - 00:00', turno: '🌙 Noche'  },
  ];

  const hoy = new Date().toLocaleDateString('en-CA');

  const esHoraPasada = (horaTurno) => {
    if (esAcademia) return false;
    if (fecha !== hoy) return false;
    const ahora = new Date();
    const [horas, minutos] = horaTurno.split(':').map(Number);
    const horaActual = ahora.getHours();
    const minutosActuales = ahora.getMinutes();
    if (horaActual > horas) return true;
    if (horaActual === horas && minutosActuales >= minutos) return true;
    return false;
  };

  // ── CARGAR OCUPADOS POR DIA ACTIVO (ACADEMIA) ──
  useEffect(() => {
    if (!esAcademia || !diaActivo) return;
    if (ocupadosPorDia[diaActivo] !== undefined) return;

    setCargando(true);
    const fechaDia = obtenerFechaDelDia(diaActivo);
    fetch(`http://localhost:8080/reservas/fecha/${fechaDia}`)
      .then(res => res.ok ? res.json() : [])
      .catch(() => [])
      .then(data => {
        const horas = data.map(r => r.hora);
        setOcupadosPorDia(prev => ({ ...prev, [diaActivo]: horas }));
        setCargando(false);
      });
  }, [diaActivo, esAcademia]);

  // ── MODO NORMAL: cargar por fecha ──
  useEffect(() => {
    if (esAcademia) return;
    if (fecha) {
      setCargando(true);
      setHorasOcupadas([]);
      setEsEventoMasivo(false);
      setSeleccionados([]);

      fetch(`http://localhost:8080/reservas/fecha/${fecha}`)
        .then(res => {
          if (!res.ok) throw new Error('Error al consultar');
          return res.json();
        })
        .then(data => {
          const ocupadas = data.map(r => r.hora);
          setHorasOcupadas(ocupadas);
          setEsEventoMasivo(false);
          setCargando(false);
        })
        .catch((err) => {
          console.error("Error conectando al backend:", err);
          setHorasOcupadas([]);
          setCargando(false);
        });
    }
  }, [fecha]);

  // ── ACADEMIA: toggle horario (hasta 4 por dia) ──
  const toggleHoraAcademia = (horario) => {
    if (!diaActivo) return;
    const horasDelDia = horasPorDia[diaActivo] || [];
    const yaEsta = horasDelDia.find(h => h.id === horario.id);

    if (yaEsta) {
      const nuevas = horasDelDia.filter(h => h.id !== horario.id);
      if (nuevas.length === 0) {
        const copy = { ...horasPorDia };
        delete copy[diaActivo];
        setHorasPorDia(copy);
      } else {
        setHorasPorDia(prev => ({ ...prev, [diaActivo]: nuevas }));
      }
    } else {
      if (horasDelDia.length >= 4) {
        Swal.fire('Limite', 'Maximo 4 horarios por dia.', 'info');
        return;
      }
      setHorasPorDia(prev => ({
        ...prev,
        [diaActivo]: [...horasDelDia, horario]
      }));
    }
  };

  // ── ACADEMIA: borrar dia completo con X ──
  const borrarDia = (dia, e) => {
    e.stopPropagation();
    const copy = { ...horasPorDia };
    delete copy[dia];
    setHorasPorDia(copy);
    if (diaActivo === dia) setDiaActivo(null);
  };

  const manejarSeleccion = (horario) => {
    if (tipoReserva === 'cancha') {
      setSeleccionados([horario]);
      return;
    }
    if (seleccionados.find(s => s.id === horario.id)) {
      setSeleccionados(seleccionados.filter(s => s.id !== horario.id));
    } else {
      if (seleccionados.length < 6) {
        setSeleccionados([...seleccionados, horario]);
      } else {
        Swal.fire('Limite excedido', 'Para eventos puedes reservar maximo 6 bloques.', 'info');
      }
    }
  };

  const handleReservar = async () => {
    if (esAcademia) {
      const diasElegidos = Object.keys(horasPorDia);
      if (diasElegidos.length === 0) {
        return Swal.fire('Atencion', 'Selecciona al menos un dia y su horario.', 'warning');
      }
      navigate('/reservar', {
        state: {
          tipoSeleccionado: "Academia",
          dias: diasElegidos,
          horasPorDia,
          horas: diasElegidos.flatMap(d => horasPorDia[d].map(h => h.hora)),
          etiquetas: diasElegidos.flatMap(d => horasPorDia[d].map(h => h.label)),
          mes: new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(new Date()),
          esBloqueoMensual: true,
          cancha: 'Cancha Grande'
        }
      });
      return;
    }

    if (!fecha) {
      return Swal.fire('Atencion', 'Por favor selecciona una fecha.', 'warning');
    }
    if (seleccionados.length === 0) {
      return Swal.fire('Atencion', 'Por favor selecciona al menos un horario.', 'warning');
    }

    const usuarioLogueado = localStorage.getItem('user');
    if (!usuarioLogueado) {
      Swal.fire({
        title: '<strong>Inicia Sesion!</strong>',
        icon: 'info',
        html: 'Para poder realizar una reserva en <b>La Poza</b>, primero necesitas acceder a tu cuenta.',
        showCancelButton: true,
        confirmButtonText: 'Iniciar Sesion',
        confirmButtonColor: '#15803d',
        cancelButtonText: 'Cancelar',
      }).then((result) => {
        if (result.isConfirmed) navigate('/login');
      });
      return;
    }

    navigate('/reservar', {
      state: {
        fecha,
        horario: seleccionados.map(s => s.hora),
        etiquetas: seleccionados.map(s => s.label),
        tipoSeleccionado: tipoReserva,
        cancha: 'Cancha Grande'
      }
    });
  };

  const ocupadosCount = horariosBase.filter(h =>
    horasOcupadas.includes(h.hora) || esHoraPasada(h.hora)
  ).length;
  const disponiblesCount = horariosBase.length - ocupadosCount;

  const ocupadosDelDiaActivo = diaActivo ? (ocupadosPorDia[diaActivo] || []) : [];
  const diasConHora = Object.keys(horasPorDia).length;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* HEADER */}
      <section className="bg-green-700 text-white py-16 px-4 text-center">
        <span className="bg-green-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
          Disponibilidad
        </span>
        <h1 className="text-4xl font-bold mt-4">Consulta los horarios</h1>
        <p className="text-green-200 mt-2">Selecciona una fecha y elige tu horario disponible</p>

        {fecha && !cargando && !esAcademia && (
          <div className="flex justify-center gap-6 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
              <p className="text-2xl font-bold">{disponiblesCount}</p>
              <p className="text-green-200 text-xs mt-1">Disponibles</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-6 py-3 border border-white/20">
              <p className="text-2xl font-bold">{ocupadosCount}</p>
              <p className="text-green-200 text-xs mt-1">Ocupados</p>
            </div>
          </div>
        )}

        {esEventoMasivo && (
          <div className="mt-4 bg-yellow-500 text-white font-bold py-2 px-6 rounded-full inline-block animate-pulse shadow-lg border-2 border-yellow-300">
            Cancha ocupada por Evento / Campeonato
          </div>
        )}
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10">

        {esAcademia ? (
          <>
            {/* PASO 1: DIAS DE LA SEMANA ARRIBA */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-black text-green-900">ELIGE TU DIA</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Haz clic en un dia para ver y elegir su horario</p>
                </div>
                {diasConHora > 0 && (
                  <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full font-bold text-sm">
                    {diasConHora} {diasConHora !== 1 ? 'dias' : 'dia'} con horario
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                {diasSemana.map(dia => {
                  const esActivo = diaActivo === dia;
                  const tieneHora = !!(horasPorDia[dia] && horasPorDia[dia].length > 0);
                  return (
                    <button
                      key={dia}
                      onClick={() => setDiaActivo(dia)}
                      className={`relative px-5 py-3 rounded-xl font-bold border-2 transition-all
                        ${esActivo
                          ? 'bg-green-700 text-white border-green-700 scale-105 shadow-md'
                          : tieneHora
                          ? 'bg-green-100 text-green-800 border-green-400'
                          : 'bg-gray-100 text-gray-600 border-gray-200 hover:border-green-300'
                        }`}
                    >
                      {dia}
                      {tieneHora && (
                        <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-[9px] font-black">&#10003;</span>
                      )}
                      {tieneHora && (
                        <span
                          onClick={(e) => borrarDia(dia, e)}
                          className="absolute -top-1.5 -left-1.5 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-white text-[9px] font-black cursor-pointer hover:bg-red-700 transition-colors"
                        >&#10005;</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* PASO 2: HORARIOS DEL DIA ACTIVO ABAJO */}
            {diaActivo && (
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-lg font-black text-green-900">
                      HORARIO PARA <span className="text-green-600">{diaActivo.toUpperCase()}</span>
                    </h2>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Puedes elegir hasta 4 horarios para este dia
                    </p>
                  </div>
                  {horasPorDia[diaActivo]?.length > 0 && (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                      {horasPorDia[diaActivo].length} / 4 elegidos
                    </span>
                  )}
                </div>

                {cargando ? (
                  <div className="text-center py-8 text-gray-400 font-bold">Cargando horarios...</div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {horariosBase.map(h => {
                      const ocupado = ocupadosDelDiaActivo.includes(h.hora);
                      const seleccionado = (horasPorDia[diaActivo] || []).some(s => s.id === h.id);
                      return (
                        <div
                          key={h.id}
                          onClick={() => !ocupado && toggleHoraAcademia(h)}
                          className={`rounded-xl p-4 text-center border-2 transition-all duration-200
                            ${ocupado
                              ? 'bg-red-50 border-red-100 cursor-not-allowed opacity-60'
                              : seleccionado
                              ? 'bg-green-700 border-green-600 scale-105 shadow-lg cursor-pointer'
                              : 'bg-white border-gray-200 hover:border-green-400 hover:shadow-md cursor-pointer'
                            }`}
                        >
                          <p className={`text-xs mb-1 font-semibold ${seleccionado ? 'text-green-200' : 'text-gray-400'}`}>
                            {h.turno}
                          </p>
                          <p className={`text-sm font-bold ${seleccionado ? 'text-white' : 'text-gray-800'}`}>
                            {h.label}
                          </p>
                          <p className={`mt-2 text-[10px] font-bold ${
                            ocupado ? 'text-red-400' : seleccionado ? 'text-green-200' : 'text-green-600'
                          }`}>
                            {ocupado ? 'Ocupado' : seleccionado ? 'Seleccionado' : 'Disponible'}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* RESUMEN Y BOTON RESERVAR (ACADEMIA) */}
            {diasConHora > 0 && (
              <div className="bg-green-700 text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-green-200 text-xs font-bold uppercase tracking-widest mb-2">
                    Resumen - {diasConHora} {diasConHora !== 1 ? 'dias' : 'dia'} con horario elegido
                  </p>
                  <div className="flex flex-wrap gap-2 text-sm">
                    {Object.entries(horasPorDia).map(([dia, horarios]) => (
                      horarios.map((horario, i) => (
                        <span key={`${dia}-${i}`} className="bg-green-500 px-3 py-1 rounded-full font-semibold text-xs">
                          {dia} · {horario.label}
                        </span>
                      ))
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleReservar}
                  className="bg-white text-green-700 font-bold px-6 py-2 rounded-xl hover:bg-green-50 transition text-sm shadow"
                >
                  Reservar ahora
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            {/* SELECTOR DE FECHA Y TIPO */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-8">
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-lg">&#128197;</div>
                  <div>
                    <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">
                      Fecha de reserva
                    </p>
                    <input
                      type="date"
                      min={hoy}
                      value={fecha}
                      onChange={e => setFecha(e.target.value)}
                      className="text-sm font-semibold text-gray-800 focus:outline-none bg-transparent mt-0.5"
                    />
                  </div>
                </div>

                <div className="h-10 w-px bg-gray-200 hidden sm:block"></div>

                <div className="flex items-center gap-2">
                  <button
                    disabled={vieneDeEventos}
                    onClick={() => { setTipoReserva('cancha'); setSeleccionados([]); }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      tipoReserva === 'cancha'
                        ? 'bg-green-700 text-white shadow-md'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    } ${vieneDeEventos ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    Uso de cancha
                  </button>
                  <button
                    onClick={() => { setTipoReserva('evento'); setSeleccionados([]); }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      tipoReserva === 'evento'
                        ? 'bg-green-700 text-white shadow-md'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    Evento / Campeonato
                  </button>
                </div>
              </div>
            </div>

            {/* GRID DE HORARIOS */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              {horariosBase.map((h) => {
                const yaPaso = esHoraPasada(h.hora);
                const estaOcupadoReal = horasOcupadas.includes(h.hora);
                const isSelected = seleccionados.some(s => s.id === h.id);
                const bloqueado = estaOcupadoReal || yaPaso || (esEventoMasivo && tipoReserva === 'cancha');
                const inactivo = !fecha || cargando;

                return (
                  <div
                    key={h.id}
                    onClick={() => !bloqueado && !inactivo && manejarSeleccion(h)}
                    className={`relative rounded-2xl p-5 text-center transition-all duration-300 border-2
                      ${
                        inactivo
                          ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-50'
                          : estaOcupadoReal
                          ? 'bg-red-50 border-red-100 cursor-not-allowed'
                          : yaPaso
                          ? 'bg-gray-100 border-gray-200 cursor-not-allowed opacity-60'
                          : isSelected
                          ? 'bg-green-700 border-green-600 cursor-pointer scale-105 shadow-xl'
                          : 'bg-white border-gray-200 hover:border-green-400 hover:shadow-md cursor-pointer'
                      }`}
                  >
                    <p className={`text-xs mb-2 font-semibold ${isSelected ? 'text-green-200' : 'text-gray-400'}`}>
                      {h.turno}
                    </p>
                    <p className={`text-base font-bold ${isSelected ? 'text-white' : 'text-gray-800'}`}>
                      {h.label}
                    </p>
                    <p className={`mt-3 text-[10px] font-bold ${
                      estaOcupadoReal
                        ? 'text-red-500'
                        : yaPaso
                        ? 'text-gray-400'
                        : isSelected
                        ? 'text-white'
                        : 'text-green-600'
                    }`}>
                      {inactivo
                        ? 'Elige fecha'
                        : cargando
                        ? '...'
                        : yaPaso
                        ? 'Hora pasada'
                        : estaOcupadoReal
                        ? 'Ocupado'
                        : isSelected
                        ? 'Seleccionado'
                        : 'Disponible'}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* RESUMEN Y BOTON RESERVAR */}
            {seleccionados.length > 0 && (
              <div className="bg-green-700 text-white rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-green-200 text-xs font-bold uppercase tracking-widest mb-2">
                    Resumen de seleccion
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm font-semibold">
                    <span className="bg-green-600 px-3 py-1 rounded-full">{fecha}</span>
                    {seleccionados.map((s, i) => (
                      <span key={i} className="bg-green-600 px-3 py-1 rounded-full">
                        {s.label}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={handleReservar}
                  className="bg-white text-green-700 font-bold px-6 py-2 rounded-xl hover:bg-green-50 transition text-sm shadow"
                >
                  Reservar ahora
                </button>
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default Disponibilidad;