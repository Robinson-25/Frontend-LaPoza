import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Confirmacion = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { fecha, horario, tipo, form, implementos, codigoReserva, dias, mes } = state;

  const esAcademia = tipo === 'Academia';
  const esEvento = tipo === 'evento';
  const esCancha = tipo === 'cancha';
  const cancha = state.cancha;

  const listaHorarios = Array.isArray(horario) ? horario : horario ? [horario] : [];
  const listaDias = Array.isArray(dias) ? dias : [];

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

  if (!form) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-20 text-center px-4">
          <div className="text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No hay reserva activa</h2>
          <p className="text-gray-500 mb-6">Por favor inicia el proceso desde disponibilidad.</p>
          <Link to="/disponibilidad" className="bg-green-700 text-white font-bold px-6 py-3 rounded-lg hover:bg-green-800 transition">
            Ver disponibilidad
          </Link>
        </div>
      </div>
    );
  }

  const fechasAcademia = esAcademia && listaDias.length > 0 ? obtenerFechasDelMes(listaDias) : [];

  const handleDescargarPDF = () => {
    const contenido = `
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8"/>
        <title>Reserva ${codigoReserva}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body { font-family: 'Segoe UI', sans-serif; background: #f0fdf4; padding: 40px; color: #1a1a1a; }
          .card { background: white; border-radius: 20px; padding: 40px; max-width: 600px; margin: 0 auto; box-shadow: 0 8px 30px rgba(0,0,0,0.12); }
          .header { background: linear-gradient(135deg, #15803d, #22c55e); border-radius: 14px; padding: 28px; text-align: center; color: white; margin-bottom: 28px; }
          .header h1 { font-size: 28px; font-weight: 900; letter-spacing: -0.5px; }
          .header p { font-size: 13px; opacity: 0.85; margin-top: 6px; }
          .badge { display: inline-block; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.4); border-radius: 20px; padding: 4px 14px; font-size: 11px; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; margin-bottom: 10px; }
          .codigo-box { background: #f0fdf4; border: 2px dashed #22c55e; border-radius: 12px; padding: 16px; text-align: center; margin-bottom: 24px; }
          .codigo-box .label { font-size: 11px; color: #16a34a; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; }
          .codigo-box .codigo { font-size: 28px; font-weight: 900; color: #15803d; letter-spacing: 4px; margin-top: 4px; }
          .seccion { margin-bottom: 22px; }
          .seccion-titulo { font-size: 11px; font-weight: 800; color: #16a34a; text-transform: uppercase; letter-spacing: 1.5px; margin-bottom: 10px; padding-bottom: 6px; border-bottom: 2px solid #dcfce7; }
          .fila { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #f3f4f6; }
          .fila:last-child { border-bottom: none; }
          .fila .key { font-size: 13px; color: #6b7280; }
          .fila .val { font-size: 13px; font-weight: 700; color: #111827; text-align: right; max-width: 60%; }
          .chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
          .chip { background: #dcfce7; color: #15803d; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 20px; }
          .chip-purple { background: #ede9fe; color: #7c3aed; }
          .chip-yellow { background: #fef9c3; color: #854d0e; }
          .chip-blue { background: #dbeafe; color: #1d4ed8; }
          .chip-fecha { background: #fff; border: 1px solid #93c5fd; color: #1d4ed8; font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: 8px; }
          .footer { text-align: center; margin-top: 28px; font-size: 11px; color: #9ca3af; }
          .footer strong { color: #15803d; }
          .subtitulo { font-size: 11px; color: #6b7280; font-weight: 600; margin: 10px 0 6px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <div class="badge">⚽ La Poza</div>
            <h1>¡Reserva Confirmada!</h1>
            <p>Gracias por reservar en La Poza. Tu horario está asegurado.</p>
          </div>

          <div class="codigo-box">
            <div class="label">Código de reserva</div>
            <div class="codigo">${codigoReserva || 'LP-XXXXX'}</div>
          </div>

          <div class="seccion">
            <div class="seccion-titulo">📋 Tipo de reserva</div>
            <div class="chips">
              ${esAcademia ? '<span class="chip chip-purple">🎓 Academia</span>' : ''}
              ${esEvento ? '<span class="chip chip-yellow">🏆 Evento / Campeonato</span>' : ''}
              ${esCancha ? '<span class="chip chip-blue">⚽ Uso de cancha</span>' : ''}
              ${cancha ? `<span class="chip">🏟️ ${cancha}</span>` : ''}
            </div>
          </div>

          ${esAcademia ? `
          <div class="seccion">
            <div class="seccion-titulo">📅 Datos de Academia</div>
            ${mes ? `<div class="fila"><span class="key">Mes</span><span class="val">🗓️ ${mes}</span></div>` : ''}
            ${listaDias.length ? `<div class="fila"><span class="key">Días</span><span class="val">${listaDias.join(', ')}</span></div>` : ''}
            ${listaHorarios.map(h => `<div class="fila"><span class="key">Horario</span><span class="val">⏰ ${h}</span></div>`).join('')}
            ${fechasAcademia.length ? `
              <p class="subtitulo">📅 Tus clases serán los días:</p>
              <div class="chips">
                ${fechasAcademia.map(f => `<span class="chip-fecha">${f}</span>`).join('')}
              </div>
            ` : ''}
          </div>
          ` : `
          <div class="seccion">
            <div class="seccion-titulo">📅 Fecha y Horario</div>
            <div class="fila"><span class="key">Fecha</span><span class="val">📅 ${fecha}</span></div>
            ${listaHorarios.map(h => `<div class="fila"><span class="key">Horario</span><span class="val">⏰ ${h}</span></div>`).join('')}
          </div>
          `}

          <div class="seccion">
            <div class="seccion-titulo">👤 Datos del responsable</div>
            <div class="fila"><span class="key">Nombre</span><span class="val">${form.nombres} ${form.apellidos}</span></div>
            <div class="fila"><span class="key">DNI</span><span class="val">${form.dni}</span></div>
            <div class="fila"><span class="key">Teléfono</span><span class="val">${form.telefono}</span></div>
            ${form.correo ? `<div class="fila"><span class="key">Correo</span><span class="val">${form.correo}</span></div>` : ''}
          </div>

          ${esEvento && form.nombreEvento ? `
          <div class="seccion">
            <div class="seccion-titulo">🏆 Datos del evento</div>
            <div class="fila"><span class="key">Nombre</span><span class="val">${form.nombreEvento}</span></div>
            ${form.descripcion ? `<div class="fila"><span class="key">Descripción</span><span class="val">${form.descripcion}</span></div>` : ''}
          </div>
          ` : ''}

          ${implementos && implementos.length > 0 ? `
          <div class="seccion">
            <div class="seccion-titulo">🎽 Implementos solicitados</div>
            <div class="chips">
              ${implementos.map(i => `<span class="chip">${i}</span>`).join('')}
            </div>
          </div>
          ` : ''}

          <div class="footer">
            <p>Generado por <strong>La Poza</strong> · ${new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
            <p style="margin-top:4px">Presenta este documento al ingreso de la cancha</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const ventana = window.open('', '_blank');
    ventana.document.write(contenido);
    ventana.document.close();
    ventana.focus();
    setTimeout(() => {
      ventana.print();
      ventana.close();
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-14">

        {/* HEADER ÉXITO */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
            <span className="text-5xl">✅</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900">¡Reserva Confirmada!</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Tu horario ha sido bloqueado exitosamente en <strong>La Poza</strong>.
          </p>
        </div>

        {/* CÓDIGO */}
        <div className="bg-green-700 text-white rounded-2xl p-6 text-center mb-6 shadow-lg">
          <p className="text-green-200 text-xs font-bold uppercase tracking-widest mb-1">Código de reserva</p>
          <p className="text-4xl font-black tracking-widest">{codigoReserva}</p>
          <p className="text-green-200 text-xs mt-2">Presenta este código al ingresar a la cancha</p>
        </div>

        {/* TARJETA PRINCIPAL */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">

          {/* Tipo de reserva */}
          <div className="mb-5 pb-4 border-b border-gray-100">
            <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">Tipo de reserva</p>
            <div className="flex flex-wrap gap-2">
              {esAcademia && <span className="bg-purple-100 text-purple-700 text-sm font-bold px-4 py-1.5 rounded-full">🎓 Academia</span>}
              {esEvento && <span className="bg-yellow-100 text-yellow-700 text-sm font-bold px-4 py-1.5 rounded-full">🏆 Evento / Campeonato</span>}
              {esCancha && <span className="bg-blue-100 text-blue-700 text-sm font-bold px-4 py-1.5 rounded-full">⚽ Uso de cancha</span>}
              {cancha && <span className="bg-gray-100 text-gray-700 text-sm font-bold px-4 py-1.5 rounded-full">🏟️ {cancha}</span>}
            </div>
          </div>

          {/* Fecha y horario / Academia */}
          <div className="mb-5 pb-4 border-b border-gray-100">
            <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">
              {esAcademia ? 'Datos de academia' : 'Fecha y horario'}
            </p>
            <div className="space-y-2 text-sm">
              {esAcademia ? (
                <>
                  {mes && (
                    <div className="flex justify-between py-1">
                      <span className="text-gray-500">Mes</span>
                      <span className="font-bold text-gray-800">🗓️ {mes}</span>
                    </div>
                  )}
                  {listaDias.length > 0 && (
                    <div className="flex justify-between py-1">
                      <span className="text-gray-500">Días</span>
                      <span className="font-bold text-gray-800">{listaDias.join(', ')}</span>
                    </div>
                  )}
                  {listaHorarios.map((h, i) => (
                    <div key={i} className="flex justify-between py-1">
                      <span className="text-gray-500">Horario</span>
                      <span className="font-bold text-gray-800">⏰ {h}</span>
                    </div>
                  ))}

                  {/* CALENDARIO DE ENTRENAMIENTOS */}
                  {fechasAcademia.length > 0 && (
                    <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mb-3">
                        📅 Tus clases serán los días:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {fechasAcademia.map((f, i) => (
                          <span key={i} className="bg-white border border-blue-300 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                            {f}
                          </span>
                        ))}
                      </div>
                      <p className="text-[10px] text-blue-400 italic mt-3">
                        * Este horario se repetirá durante todo el mes de {new Date().toLocaleDateString('es-ES', { month: 'long' })}.
                      </p>
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="flex justify-between py-1">
                    <span className="text-gray-500">Fecha</span>
                    <span className="font-bold text-gray-800">📅 {fecha}</span>
                  </div>
                  {listaHorarios.map((h, i) => (
                    <div key={i} className="flex justify-between py-1">
                      <span className="text-gray-500">Horario {listaHorarios.length > 1 ? i + 1 : ''}</span>
                      <span className="font-bold text-gray-800">⏰ {h}</span>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Datos del responsable */}
          <div className="mb-5 pb-4 border-b border-gray-100">
            <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">Datos del responsable</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Nombre</span>
                <span className="font-bold text-gray-800">{form.nombres} {form.apellidos}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">DNI</span>
                <span className="font-bold text-gray-800">{form.dni}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-500">Teléfono</span>
                <span className="font-bold text-gray-800">{form.telefono}</span>
              </div>
              {form.correo && (
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">Correo</span>
                  <span className="font-bold text-gray-800">{form.correo}</span>
                </div>
              )}
            </div>
          </div>

          {/* Datos del evento */}
          {esEvento && form.nombreEvento && (
            <div className="mb-5 pb-4 border-b border-gray-100">
              <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">Datos del evento</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">Nombre</span>
                  <span className="font-bold text-gray-800">{form.nombreEvento}</span>
                </div>
                {form.descripcion && (
                  <div className="flex justify-between py-1">
                    <span className="text-gray-500">Descripción</span>
                    <span className="font-bold text-gray-800">{form.descripcion}</span>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-gray-500">Bloques reservados</span>
                  <span className="font-bold text-gray-800">{listaHorarios.length} bloque(s)</span>
                </div>
              </div>
            </div>
          )}

          {/* Implementos */}
          {implementos && implementos.length > 0 && (
            <div>
              <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">Implementos solicitados</p>
              <div className="flex flex-wrap gap-2">
                {implementos.map((imp, i) => (
                  <span key={i} className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1.5 rounded-full">
                    {imp}
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* BOTONES */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('/disponibilidad')}
            className="flex-1 border-2 border-green-700 text-green-700 font-bold py-3 rounded-xl hover:bg-green-50 transition text-center text-sm"
          >
            Nueva reserva
          </button>
          <button
            onClick={handleDescargarPDF}
            className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition text-center text-sm shadow"
          >
            📄 Descargar PDF
          </button>
          <Link
            to="/"
            className="flex-1 bg-green-700 text-white font-bold py-3 rounded-xl hover:bg-green-800 transition text-center text-sm shadow"
          >
            Volver al inicio
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Confirmacion;