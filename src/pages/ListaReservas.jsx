import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const ListaReservas = () => {
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mensaje, setMensaje] = useState(null);
  const [pestana, setPestana] = useState('activas'); // 'activas' o 'historial'

  const usuario = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    cargarReservas();
  }, []);

  const cargarReservas = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/reservas/mis-reservas?usuarioId=${usuario.id}`
      );
      const data = await response.json();
      if (Array.isArray(data)) {
        setReservas(data);
      } else {
        setReservas([]);
      }
    } catch (error) {
      console.error('Error al cargar reservas:', error);
      setReservas([]);
    } finally {
      setLoading(false);
    }
  };

  const cancelarReserva = async (id) => {
    const confirmar = window.confirm('¿Estás seguro de cancelar esta reserva?');
    if (!confirmar) return;

    try {
      await fetch(`http://localhost:8080/reservas/cancelar/${id}`, {
        method: 'PUT',
      });
      setMensaje('✅ Reserva cancelada correctamente');
      setTimeout(() => setMensaje(null), 3000);
      cargarReservas();
    } catch (error) {
      setMensaje('❌ Error al cancelar la reserva');
    }
  };

  const getEstadoHorario = (fecha, hora, estadoReserva) => {
    if (estadoReserva && estadoReserva.toUpperCase() === 'CANCELADA') {
      return { texto: 'Cancelada', color: 'text-red-500' };
    }
    const ahora = new Date();
    const fechaHora = new Date(`${fecha}T${hora || '00:00'}`);
    if (fechaHora < ahora) {
      return { texto: 'Hora pasada', color: 'text-gray-400' };
    }
    return { texto: 'Activa', color: 'text-green-500' };
  };

  const getTipoColor = (tipoReserva) => {
    if (tipoReserva === 'EVENTO' || tipoReserva === 'Evento / Campeonato')
      return 'bg-yellow-100 text-yellow-700';
    if (tipoReserva === 'ACADEMIA' || tipoReserva === 'Academia')
      return 'bg-blue-100 text-blue-700';
    return 'bg-green-100 text-green-700';
  };

  const getTipoLabel = (tipoReserva) => {
    if (tipoReserva === 'EVENTO' || tipoReserva === 'Evento / Campeonato')
      return '🏆 Evento / Campeonato';
    if (tipoReserva === 'ACADEMIA' || tipoReserva === 'Academia')
      return '🎓 Academia';
    return '⚽ Uso de cancha';
  };

  // Separar reservas activas e historial
  const reservasActivas = reservas.filter((r) => {
    if (r.estado && r.estado.toUpperCase() === 'CANCELADA') return false;
    const ahora = new Date();
    const fechaHora = new Date(`${r.fecha}T${r.hora || '00:00'}`);
    return fechaHora >= ahora;
  });

  const historial = reservas.filter((r) => {
    if (r.estado && r.estado.toUpperCase() === 'CANCELADA') return true;
    const ahora = new Date();
    const fechaHora = new Date(`${r.fecha}T${r.hora || '00:00'}`);
    return fechaHora < ahora;
  });

  const CardReserva = ({ reserva, mostrarCancelar }) => {
    const estado = getEstadoHorario(reserva.fecha, reserva.hora, reserva.estado);
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            {/* Tipo */}
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${getTipoColor(reserva.tipoReserva)}`}>
              {getTipoLabel(reserva.tipoReserva)}
            </span>

            {/* Fecha y hora */}
            <p className="mt-3 text-gray-800 font-semibold text-lg">
              📅 {reserva.fecha} &nbsp;|&nbsp; 🕐 {reserva.hora || '-'}
            </p>

            {/* Cancha */}
            <p className="text-gray-500 text-sm mt-1">
              🏟️ {reserva.tipo || '-'}
            </p>

            {/* Código */}
            <p className="text-gray-400 text-xs mt-1">
              🔖 {reserva.codigoReserva}
            </p>

            {/* Estado */}
            <p className={`text-sm mt-2 font-medium ${estado.color}`}>
              ● {estado.texto}
            </p>
          </div>

          {/* Botón cancelar */}
          {mostrarCancelar && (
            <button
              onClick={() => cancelarReserva(reserva.id)}
              className="ml-4 bg-red-50 text-red-500 border border-red-200 px-4 py-2 rounded-xl text-sm font-semibold hover:bg-red-100 transition"
            >
              Cancelar
            </button>
          )}
        </div>
      </div>
    );
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500 text-lg">Cargando reservas...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">

        <h1 className="text-3xl font-bold text-gray-800 mb-2">Mis Reservas</h1>
        <p className="text-gray-500 mb-6">Aquí puedes ver y gestionar todas tus reservas</p>

        {/* Mensaje */}
        {mensaje && (
          <div className="mb-4 p-3 rounded-lg bg-green-50 text-green-700 border border-green-200">
            {mensaje}
          </div>
        )}

        {/* Pestañas */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setPestana('activas')}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition ${
              pestana === 'activas'
                ? 'bg-green-600 text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            ⚽ Reservas Activas
            {reservasActivas.length > 0 && (
              <span className="ml-2 bg-white text-green-600 text-xs font-bold px-2 py-0.5 rounded-full">
                {reservasActivas.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setPestana('historial')}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition ${
              pestana === 'historial'
                ? 'bg-gray-700 text-white'
                : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
            }`}
          >
            🕐 Historial
            {historial.length > 0 && (
              <span className="ml-2 bg-white text-gray-600 text-xs font-bold px-2 py-0.5 rounded-full">
                {historial.length}
              </span>
            )}
          </button>
        </div>

        {/* Contenido pestaña Activas */}
        {pestana === 'activas' && (
          <div className="grid gap-4">
            {reservasActivas.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-xl">No tienes reservas activas</p>
                <p className="text-sm mt-2">¡Reserva tu primera cancha!</p>
              </div>
            ) : (
              reservasActivas.map((reserva) => (
                <CardReserva
                  key={reserva.id}
                  reserva={reserva}
                  mostrarCancelar={true}
                />
              ))
            )}
          </div>
        )}

        {/* Contenido pestaña Historial */}
        {pestana === 'historial' && (
          <div className="grid gap-4">
            {historial.length === 0 ? (
              <div className="text-center py-20 text-gray-400">
                <p className="text-xl">No tienes historial aún</p>
              </div>
            ) : (
              historial.map((reserva) => (
                <CardReserva
                  key={reserva.id}
                  reserva={reserva}
                  mostrarCancelar={false}
                />
              ))
            )}
          </div>
        )}

      </div>
    </div>
  );
};

export default ListaReservas;