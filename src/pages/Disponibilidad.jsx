import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Swal from 'sweetalert2';

const Disponibilidad = () => {
  const navigate = useNavigate();
  const [fecha, setFecha] = useState('');
  const [seleccionados, setSeleccionados] = useState([]);
  const [horasOcupadas, setHorasOcupadas] = useState([]);
  const [esEventoMasivo, setEsEventoMasivo] = useState(false);
  const [cargando, setCargando] = useState(false);

  const location = useLocation();

  // ── Detección de flujo ──────────────────────────────────────────────
  const vieneDeEventos = location.state?.fuente === "evento";
  const infoAcademia   = location.state;

  // CORRECCIÓN: tipo viene como "Academia / Niños", "Academia / Jóvenes", etc.
  const esAcademia = infoAcademia && typeof infoAcademia.tipo === "string" && infoAcademia.tipo.startsWith("Academia");

  const [tipoReserva, setTipoReserva] = useState(vieneDeEventos ? 'evento' : 'cancha');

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
    const ahora = new Date();
    if (fecha === hoy) {
      const [horas, minutos] = horaTurno.split(':').map(Number);
      const horaActual = ahora.getHours();
      const minutosActuales = ahora.getMinutes();
      if (horaActual > horas) return true;
      if (horaActual === horas && minutosActuales >= minutos) return true;
    }
    return false;
  };

  // ── useEffect NORMAL: consulta por fecha seleccionada (cancha / evento) ──
  useEffect(() => {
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

  // ── useEffect ACADEMIA: consulta horas ocupadas para los días seleccionados ──
  // Cuando viene de Academia no hay fecha, así que buscamos por el próximo
  // día de semana correspondiente (ej: "Domingo" → próximo domingo del mes)
  useEffect(() => {
    if (!esAcademia || !infoAcademia?.dias?.length) return;

    const diasMap = {
      'Lunes': 1, 'Martes': 2, 'Miércoles': 3,
      'Jueves': 4, 'Viernes': 5, 'Sábado': 6, 'Domingo': 0
    };

    // Convierte nombre de día a su próxima fecha real (yyyy-MM-dd)
    const obtenerFechaDelDia = (nombreDia) => {
      const diaNum = diasMap[nombreDia];
      const hoyDate = new Date();
      const diff = (diaNum - hoyDate.getDay() + 7) % 7;
      const fechaDia = new Date(hoyDate);
      fechaDia.setDate(hoyDate.getDate() + diff);
      return fechaDia.toLocaleDateString('en-CA');
    };

    setCargando(true);
    setHorasOcupadas([]);

    // Consulta al backend por cada día seleccionado
    const promesas = infoAcademia.dias.map(dia => {
      const fechaDia = obtenerFechaDelDia(dia);
      return fetch(`http://localhost:8080/reservas/fecha/${fechaDia}`)
        .then(res => res.ok ? res.json() : [])
        .catch(() => []);
    });

    Promise.all(promesas).then(resultados => {
      // Une las horas de todos los días y elimina duplicados
      const todasLasHoras = resultados.flat().map(r => r.hora);
      const horasUnicas = [...new Set(todasLasHoras)];
      setHorasOcupadas(horasUnicas);
      setCargando(false);
    });

  }, [esAcademia]); // solo corre una vez al entrar en modo Academia

  const manejarSeleccion = (horario) => {
    // FLUJO ACADEMIA: máximo 4 bloques
    if (esAcademia) {
      const estaSeleccionado = seleccionados.find(s => s.id === horario.id);
      if (estaSeleccionado) {
        setSeleccionados(seleccionados.filter(s => s.id !== horario.id));
      } else if (seleccionados.length < 4) {
        setSeleccionados([...seleccionados, horario]);
      } else {
        Swal.fire('Atención', 'En modo Academia solo puedes seleccionar máximo 4 bloques.', 'info');
      }
      return;
    }

    // FLUJO CANCHA: solo 1 bloque
    if (tipoReserva === 'cancha') {
      setSeleccionados([horario]);
      return;
    }

    // FLUJO EVENTO: máximo 6 bloques
    if (seleccionados.find(s => s.id === horario.id)) {
      setSeleccionados(seleccionados.filter(s => s.id !== horario.id));
    } else {
      if (seleccionados.length < 6) {
        setSeleccionados([...seleccionados, horario]);
      } else {
        Swal.fire('Límite excedido', 'Para eventos puedes reservar máximo 6 bloques.', 'info');
      }
    }
  };

  const handleReservar = async () => {

    // --- FLUJO 1: ACADEMIA ---
    if (esAcademia) {
      if (seleccionados.length === 0) {
        return Swal.fire('Atención', 'Selecciona al menos un horario.', 'warning');
      }

      navigate('/reservar', {
        state: {
          tipoSeleccionado: "Academia",
          dias: infoAcademia.dias,
          horas: seleccionados.map(s => s.hora),
          etiquetas: seleccionados.map(s => s.label),
          mes: new Intl.DateTimeFormat('es-ES', { month: 'long', year: 'numeric' }).format(new Date()),
          esBloqueoMensual: true,
          cancha: 'Cancha Grande'
        }
      });
      return;
    }

    // --- VALIDACIONES PARA CANCHA Y EVENTO ---
    if (!fecha) {
      return Swal.fire('Atención', 'Por favor selecciona una fecha.', 'warning');
    }
    if (seleccionados.length === 0) {
      return Swal.fire('Atención', 'Por favor selecciona al menos un horario.', 'warning');
    }

    // Verificar sesión
    const usuarioLogueado = localStorage.getItem('user');
    if (!usuarioLogueado) {
      Swal.fire({
        title: '<strong>¡Inicia Sesión!</strong>',
        icon: 'info',
        html: 'Para poder realizar una reserva en <b>La Poza</b>, primero necesitas acceder a tu cuenta.',
        showCancelButton: true,
        confirmButtonText: '🔑 Iniciar Sesión',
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

  const ocupadosCount = horasOcupadas.length;
  const disponiblesCount = horariosBase.length - ocupadosCount;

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

        {fecha && !cargando && (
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
            🏆 Cancha ocupada por Evento / Campeonato
          </div>
        )}
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10">

        {/* SELECTOR DE FECHA Y TIPO */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-8">
          <div className="flex flex-wrap items-center gap-6">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-lg">📅</div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">
                  {esAcademia ? "Modo Academia Activo" : "Fecha de reserva"}
                </p>
                <input
                  type="date"
                  min={hoy}
                  value={esAcademia ? "" : fecha}
                  onChange={e => setFecha(e.target.value)}
                  disabled={esAcademia}
                  className={`text-sm font-semibold text-gray-800 focus:outline-none bg-transparent mt-0.5 ${
                    esAcademia ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                />
                {esAcademia && (
                  <p className="text-[10px] text-green-600 font-bold italic">
                    * Selecciona solo la hora para el bloqueo mensual
                  </p>
                )}
              </div>
            </div>

            <div className="h-10 w-px bg-gray-200 hidden sm:block"></div>

            <div className="flex items-center gap-2">
              <button
                disabled={vieneDeEventos || esAcademia}
                onClick={() => { setTipoReserva('cancha'); setSeleccionados([]); }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  tipoReserva === 'cancha'
                    ? 'bg-green-700 text-white shadow-md'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                } ${(vieneDeEventos || esAcademia) ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                ⚽ Uso de cancha
              </button>
              <button
                disabled={esAcademia}
                onClick={() => { setTipoReserva('evento'); setSeleccionados([]); }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  tipoReserva === 'evento'
                    ? 'bg-green-700 text-white shadow-md'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                } ${esAcademia ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                🏆 Evento / Campeonato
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

            // En modo Academia los horarios siempre están activos (no necesita fecha)
            const inactivo = (!fecha && !esAcademia) || cargando;

            return (
              <div
                key={h.id}
                onClick={() => !bloqueado && !inactivo && manejarSeleccion(h)}
                className={`relative rounded-2xl p-5 text-center transition-all duration-300 border-2
                  ${
                    inactivo
                      ? 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-50'
                      : bloqueado
                      ? 'bg-red-50 border-red-100 cursor-not-allowed'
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
                  bloqueado ? 'text-red-500' : isSelected ? 'text-white' : 'text-green-600'
                }`}>
                  {inactivo
                    ? 'Elige fecha'
                    : cargando
                    ? '...'
                    : bloqueado
                    ? 'Ocupado'
                    : isSelected
                    ? 'Seleccionado ✓'
                    : 'Disponible'}
                </p>
              </div>
            );
          })}
        </div>

        {/* RESUMEN Y BOTÓN RESERVAR */}
        {seleccionados.length > 0 && (
          <div className="bg-green-700 text-white rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-green-200 text-xs font-bold uppercase tracking-widest mb-2">
                Resumen de selección
              </p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                {!esAcademia && (
                  <span className="bg-green-600 px-3 py-1 rounded-full">📅 {fecha}</span>
                )}
                {esAcademia && infoAcademia.dias && (
                  <span className="bg-green-600 px-3 py-1 rounded-full">
                    📆 {infoAcademia.dias.join(', ')}
                  </span>
                )}
                {seleccionados.map((s, i) => (
                  <span key={i} className="bg-green-600 px-3 py-1 rounded-full">
                    ⏰ {s.label}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={handleReservar}
              className="bg-white text-green-700 font-bold px-6 py-2 rounded-xl hover:bg-green-50 transition text-sm shadow"
            >
              Reservar ahora →
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default Disponibilidad;