import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Swal from 'sweetalert2';

const DisponibilidadMediana = () => {
  const navigate = useNavigate();
  const [fecha, setFecha] = useState(new Date().toLocaleDateString('en-CA'));
  const [seleccionado, setSeleccionado] = useState(null);
  const [horasOcupadas, setHorasOcupadas] = useState([]);
  const [cargando, setCargando] = useState(false);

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
      if (ahora.getHours() > horas) return true;
      if (ahora.getHours() === horas && ahora.getMinutes() >= minutos) return true;
    }
    return false;
  };

  useEffect(() => {
    if (fecha) {
      setCargando(true);
      setHorasOcupadas([]);
      setSeleccionado(null);

      // ✅ CORREGIDO - ahora filtra solo las reservas de Cancha Mediana
      fetch(`http://localhost:8080/reservas/fecha/${fecha}?tipo=Cancha Mediana`)
        .then(res => res.ok ? res.json() : [])
        .then(data => {
          setHorasOcupadas(data.map(r => r.hora));
          setCargando(false);
        })
        .catch(() => {
          setHorasOcupadas([]);
          setCargando(false);
        });
    }
  }, [fecha]);

  const handleReservar = () => {
    if (!fecha) return Swal.fire('Atención', 'Por favor selecciona una fecha.', 'warning');
    if (!seleccionado) return Swal.fire('Atención', 'Por favor selecciona un horario.', 'warning');

    const usuarioLogueado = localStorage.getItem('user');
    if (!usuarioLogueado) {
      Swal.fire({
        title: '<strong>¡Inicia Sesión!</strong>',
        icon: 'info',
        html: 'Para reservar en <b>La Poza</b> necesitas acceder a tu cuenta.',
        showCancelButton: true,
        confirmButtonText: '🔑 Iniciar Sesión',
        confirmButtonColor: '#15803d',
        cancelButtonText: 'Cancelar',
      }).then(r => { if (r.isConfirmed) navigate('/login'); });
      return;
    }

    navigate('/reservar', {
      state: {
        fecha,
        horario: [seleccionado.hora],
        etiquetas: [seleccionado.label],
        tipoSeleccionado: 'cancha',
        cancha: 'Cancha Mediana',
      }
    });
  };

  const disponiblesCount = horariosBase.length - horasOcupadas.length;
  const ocupadosCount = horasOcupadas.length;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <section className="bg-green-700 text-white py-16 px-4 text-center">
        <span className="bg-green-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
          Disponibilidad
        </span>
        <h1 className="text-4xl font-bold mt-4">Cancha Mediana</h1>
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
      </section>

      <div className="max-w-4xl mx-auto px-4 py-10">

        {/* SELECTOR DE FECHA */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-lg">📅</div>
            <div>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">Fecha de reserva</p>
              <input
                type="date"
                min={hoy}
                value={fecha}
                onChange={e => setFecha(e.target.value)}
                className="text-sm font-semibold text-gray-800 focus:outline-none bg-transparent mt-0.5"
              />
            </div>
          </div>
        </div>

        {/* GRID DE HORARIOS */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {horariosBase.map((h) => {
            const yaPaso = esHoraPasada(h.hora);
            const ocupado = horasOcupadas.includes(h.hora);
            const isSelected = seleccionado?.id === h.id;
            const bloqueado = ocupado || yaPaso;
            const inactivo = !fecha || cargando;

            return (
              <div
                key={h.id}
                onClick={() => !bloqueado && !inactivo && setSeleccionado(h)}
                className={`relative rounded-2xl p-5 text-center transition-all duration-300 border-2
                  ${inactivo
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
                  {inactivo ? 'Elige fecha' : cargando ? '...' : bloqueado ? 'Ocupado' : isSelected ? 'Seleccionado ✓' : 'Disponible'}
                </p>
              </div>
            );
          })}
        </div>

        {/* RESUMEN Y BOTÓN */}
        {seleccionado && (
          <div className="bg-green-700 text-white rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <p className="text-green-200 text-xs font-bold uppercase tracking-widest mb-2">Resumen de selección</p>
              <div className="flex flex-wrap gap-3 text-sm font-semibold">
                <span className="bg-green-600 px-3 py-1 rounded-full">📅 {fecha}</span>
                <span className="bg-green-600 px-3 py-1 rounded-full">⏰ {seleccionado.label}</span>
                <span className="bg-green-600 px-3 py-1 rounded-full">🏟️ Cancha Mediana</span>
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

export default DisponibilidadMediana;