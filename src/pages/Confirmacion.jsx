import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Confirmacion = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { fecha, horario, tipo, form, implementos, codigoReserva, dias, mes, horasPorDia } = state;

  const esAcademia = tipo === 'Academia';
  const esEvento = tipo === 'evento';
  const esCancha = tipo === 'cancha';
  const cancha = state.cancha;

  const listaHorarios = Array.isArray(horario) ? horario : horario ? [horario] : [];
  const listaDias = Array.isArray(dias) ? dias : [];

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
          .dia-bloque { border: 1px solid #bbf7d0; border-radius: 10px; padding: 12px; margin-bottom: 10px; }
          .dia-titulo { font-size: 13px; font-weight: 800; color: #15803d; margin-bottom: 6px; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <div class="badge">La Poza</div>
            <h1>Reserva Confirmada!</h1>
            <p>Gracias por reservar en La Poza. Tu horario esta asegurado.</p>
          </div>
          <div class="codigo-box">
            <div class="label">Codigo de reserva</div>
            <div class="codigo">${codigoReserva || 'LP-XXXXX'}</div>
          </div>
          <div class="seccion">
            <div class="seccion-titulo">Tipo de reserva</div>
            <div class="chips">
              ${esAcademia ? '<span class="chip chip-purple">Academia</span>' : ''}
              ${esEvento ? '<span class="chip chip-yellow">Evento / Campeonato</span>' : ''}
              ${esCancha ? '<span class="chip chip-blue">Uso de cancha</span>' : ''}
              ${cancha ? `<span class="chip">${cancha}</span>` : ''}
            </div>
          </div>
          ${esAcademia && horasPorDia ? `
          <div class="seccion">
            <div class="seccion-titulo">Calendario de entrenamientos</div>
            ${mes ? `<div class="fila"><span class="key">Mes</span><span class="val">${mes}</span></div>` : ''}
            ${Object.entries(horasPorDia).map(([dia, horarios]) => {
              const fechas = obtenerFechasDelDia(dia);
              return `
                <div class="dia-bloque">
                  <div class="dia-titulo">${dia}</div>
                  <div class="chips">
                    ${Array.isArray(horarios) ? horarios.map(h => `<span class="chip">${h.label || h}</span>`).join('') : `<span class="chip">${horarios.label || horarios}</span>`}
                  </div>
                  <div class="chips" style="margin-top:6px">
                    ${fechas.map(f => `<span class="chip-fecha">${f}</span>`).join('')}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          ` : ''}
          <div class="seccion">
            <div class="seccion-titulo">Datos del responsable</div>
            <div class="fila"><span class="key">Nombre</span><span class="val">${form.nombres} ${form.apellidos}</span></div>
            <div class="fila"><span class="key">DNI</span><span class="val">${form.dni}</span></div>
            <div class="fila"><span class="key">Telefono</span><span class="val">${form.telefono}</span></div>
            ${form.correo ? `<div class="fila"><span class="key">Correo</span><span class="val">${form.correo}</span></div>` : ''}
          </div>
          ${implementos && implementos.length > 0 ? `
          <div class="seccion">
            <div class="seccion-titulo">Implementos solicitados</div>
            <div class="chips">
              ${implementos.map(i => `<span class="chip">${i}</span>`).join('')}
            </div>
          </div>
          ` : ''}
          <div class="footer">
            <p>Generado por <strong>La Poza</strong></p>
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
    setTimeout(() => { ventana.print(); ventana.close(); }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 py-14">

        {/* HEADER EXITO */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 shadow-inner">
            <span className="text-5xl">✅</span>
          </div>
          <h1 className="text-3xl font-black text-gray-900">¡Reserva Confirmada!</h1>
          <p className="text-gray-500 mt-2 text-sm">
            Tu horario ha sido bloqueado exitosamente en <strong>La Poza</strong>.
          </p>
        </div>

        {/* CODIGO */}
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

          {/* ACADEMIA: cada dia con sus horarios y fechas del mes */}
          {esAcademia ? (
            <div className="mb-5 pb-4 border-b border-gray-100">
              <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-1">Datos de academia</p>
              {mes && (
                <p className="text-sm text-gray-500 mb-4">🗓️ {mes}</p>
              )}

              {/* MENSAJE GRANDE */}
              <div className="bg-green-700 text-white rounded-2xl px-5 py-4 mb-5 text-center">
                <p className="text-base font-black uppercase tracking-wide">
                  📅 Este horario se repetirá durante todo el mes
                </p>
                <p className="text-green-200 text-xs mt-1 font-semibold">
                  de {new Date().toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })}
                </p>
              </div>

              {/* CADA DIA CON SUS HORARIOS Y FECHAS */}
              {horasPorDia && Object.entries(horasPorDia).map(([dia, horarios]) => {
                const horariosArray = Array.isArray(horarios) ? horarios : [horarios];
                const fechasDelDia = obtenerFechasDelDia(dia);
                return (
                  <div key={dia} className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4">
                    {/* Nombre del dia */}
                    <div className="flex items-center gap-2 mb-3">
                      <span className="bg-green-700 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
                        {dia}
                      </span>
                    </div>

                    {/* Horarios del dia */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      {horariosArray.map((h, i) => (
                        <span key={i} className="bg-white border-2 border-green-400 text-green-700 text-sm font-bold px-4 py-1.5 rounded-xl shadow-sm">
                          ⏰ {h.label || h}
                        </span>
                      ))}
                    </div>

                    {/* Fechas del mes para ese dia */}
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

              {/* Fallback si no hay horasPorDia pero si hay dias y horarios */}
              {!horasPorDia && listaDias.length > 0 && (
                <>
                  {listaDias.map(dia => {
                    const fechasDelDia = obtenerFechasDelDia(dia);
                    return (
                      <div key={dia} className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="bg-green-700 text-white text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-wider">
                            {dia}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {listaHorarios.map((h, i) => (
                            <span key={i} className="bg-white border-2 border-green-400 text-green-700 text-sm font-bold px-4 py-1.5 rounded-xl shadow-sm">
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
          ) : (
            /* MODO NORMAL: fecha y horario */
            <div className="mb-5 pb-4 border-b border-gray-100">
              <p className="text-xs text-green-600 font-bold uppercase tracking-widest mb-3">Fecha y horario</p>
              <div className="space-y-2 text-sm">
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
              </div>
            </div>
          )}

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
            Descargar PDF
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