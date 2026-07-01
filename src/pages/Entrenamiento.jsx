import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Swal from "sweetalert2";

const diasSemana = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];


const modalidades = [
  {
    icon: "🏃",
    titulo: "Academia / Niños",
    subtitulo: "Formación inicial y recreación",
    descripcion:
      "Clases enfocadas en el aprendizaje básico y diversión para los más pequeños.",
    features: [
      "Horario semanal fijo",
      "Descuento por volumen",
      "Hasta 25 personas",
      "Vestuarios disponibles",
    ],
    precio: "S/. 1",
    precioPer: "Por mes (3 días/sem)",
  },
  {
    icon: "🎓",
    titulo: "Academia / Jóvenes",
    subtitulo: "Entrenamiento competitivo",
    descripcion:
      "Desarrollo de habilidades técnicas y tácticas para adolescentes y pre-juveniles.",
    features: [
      "Horario semanal fijo",
      "Descuento por volumen",
      "Hasta 25 personas",
      "Pizarra táctica disponible",
    ],
    precio: "S/. 1",
    precioPer: "Por mes (3 días/sem)",
  },
  {
    icon: "🎓",
    titulo: "Academia / Adultos",
    subtitulo: "Técnica y acondicionamiento",
    descripcion:
      "Entrenamientos dirigidos a adultos que buscan mejorar su nivel o mantenerse en forma.",
    features: [
      "Horario semanal fijo",
      "Descuento por volumen",
      "Hasta 25 personas",
      "Vestuarios disponibles",
    ],
    precio: "S/. 1",
    precioPer: "Por mes (3 días/sem)",
  },
];

const tips = [
  { icon: "⏰", titulo: "Llega 10 min antes", texto: "El tiempo empieza desde el horario reservado. Aprovecha al máximo tu hora." },
  { icon: "👟", titulo: "Trae tacos de goma", texto: "El césped sintético requiere tacos de goma. No se permite calzado con clavos." },
  { icon: "💧", titulo: "Hidratación", texto: "Contamos con punto de agua cerca de vestuarios. Recomendamos traer tu botella." },
  { icon: "📱", titulo: "Confirmación por WhatsApp", texto: "Recibirás confirmación de tu reserva. Guarda el comprobante para el ingreso." },
];

const Entrenamiento = () => {
  const navigate = useNavigate();

  const [mostrarDias, setMostrarDias] = useState(false);
  const [diasSeleccionados, setDiasSeleccionados] = useState([]);

  const handleReservar = (m) => {
    const user = localStorage.getItem('user');
    if (!user) {
      Swal.fire({
        icon: 'warning',
        title: '🔐 Inicia Sesión',
        html: 'Para reservar necesitas una cuenta activa.<br/><b>¡Es rápido y gratuito!</b>',
        showCancelButton: true,
        confirmButtonText: 'Iniciar Sesión',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#16a34a',
        cancelButtonColor: '#6b7280',
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });
      return;
    }
    navigate('/disponibilidad', {
      state: { tipo: m.titulo, esAcademia: true }
    });
  };

  const toggleDia = (dia) => {
    if (diasSeleccionados.includes(dia)) {
      setDiasSeleccionados(diasSeleccionados.filter(d => d !== dia));
      } else {
        if (diasSeleccionados.length < 4) {
          setDiasSeleccionados([...diasSeleccionados, dia]);
        }
      }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* HERO */}
      <section className="bg-gradient-to-br from-green-900 via-green-700 to-green-500 text-white py-20 text-center relative overflow-hidden">
        <span className="inline-block bg-white/20 border border-white/30 text-white text-xs font-bold tracking-widest uppercase px-5 py-2 rounded-full mb-5">
          ⚽ Modalidades de Entrenamiento
        </span>
        <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none mb-5">
          RESERVA TU<br />ENTRENAMIENTO
        </h1>
        <p className="text-white/85 text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          Alquila la Cancha Sintética La Poza para tu equipo, academia o práctica
          individual. Horarios flexibles, sin burocracia.
        </p>
      </section>

      {/* STATS */}
      <div className="bg-white border-b border-green-100 flex flex-wrap justify-center">
        {[
          { num: "100%", label: "Césped Sintético" },
          { num: "6AM", label: "Apertura" },
          { num: "10PM", label: "Cierre" },
          { num: "3", label: "Modalidades" },
        ].map((s) => (
          <div key={s.label} className="flex-1 min-w-[140px] max-w-[220px] p-6 text-center border-r border-gray-100 last:border-r-0">
            <div className="text-4xl font-black text-green-600">{s.num}</div>
            <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-4 py-14">

        {/* MODALIDADES */}
        <h2 className="text-4xl font-black text-green-900 tracking-tight mb-1">MODALIDADES DE ALQUILER</h2>
        <p className="text-gray-400 text-sm mb-10">Elige la modalidad que mejor se adapte a tu grupo</p>
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {modalidades.map((m) => (
            <div key={m.titulo} className="bg-white rounded-2xl overflow-hidden shadow-md hover:-translate-y-1 hover:shadow-xl transition-all">
              <div className="bg-gradient-to-br from-green-900 to-green-500 p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">{m.icon}</div>
                <div>
                  <div className="text-white font-black text-xl leading-tight">{m.titulo}</div>
                  <div className="text-white/70 text-xs uppercase tracking-widest font-bold">{m.subtitulo}</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-4 leading-relaxed">{m.descripcion}</p>
                <ul className="mb-5 space-y-2">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700 font-semibold border-b border-gray-100 pb-2">
                      <span className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-black">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between bg-green-50 rounded-xl px-4 py-3 mb-4">
                  <span className="text-xs text-gray-500 font-bold">{m.precioPer}</span>
                  <span className="text-green-900 font-black text-xl">{m.precio}</span>
                </div>
                {/* ── BOTÓN DIRECTO A DISPONIBILIDAD, SIN MODAL ── */}
                <button
                  onClick={() => handleReservar(m)}
                  className="block w-full text-center bg-green-500 hover:bg-green-700 text-white font-extrabold py-3 rounded-xl transition-colors"
                >
                  📅 Reservar cancha →
                </button>
              </div>
            </div>
          ))}
        </div>

        {mostrarDias && (
          <div className="bg-white rounded-2xl p-6 shadow-md mb-10">

            <div className="flex justify-between mb-4">
              <h2 className="text-2xl font-black text-green-900">
                ELIGE TUS DÍAS
              </h2>

              <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full font-bold">
                {diasSeleccionados.length} / 4
              </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {diasSemana.map((dia) => {
                  const activo = diasSeleccionados.includes(dia);
                  return (
                    <button
                        key={dia}
                        onClick={() => toggleDia(dia)}
                        className={`px-5 py-3 rounded-xl font-bold border
                          ${activo ? "bg-green-500 text-white" : "bg-gray-100"}
                          `}
                          >
                      {dia}
                    </button>
                  );
                })}
              </div>


              {/* 🔽 BOTÓN CONTINUAR */}
              <div className="flex justify-center mt-6">
                {diasSeleccionados.length > 0 ? (
                  <Link
                    to="/disponibilidad"
                    state={{
                       tipo: "Academia",
                       dias: diasSeleccionados
                    }}
                    className="bg-green-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-green-700 transition shadow-lg"
                  >
                    ➡️ Continuar a elegir horario
                  </Link>
                ) : (
                 <p className="text-red-500 font-bold text-sm">⚠️ Selecciona al menos un día para continuar</p>
                )}
              </div>

          </div>
        )}
      


        {/* TIPS */}
        <h2 className="text-3xl font-black text-green-900 mb-1">TIPS PARA TU ENTRENAMIENTO</h2>
        <p className="text-gray-400 text-sm mb-6">Aprovecha al máximo tu tiempo en la cancha</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {tips.map((t) => (
            <div key={t.titulo} className="bg-white rounded-2xl p-5 shadow-sm border-l-4 border-green-500 flex gap-4">
              <div className="text-3xl">{t.icon}</div>
              <div>
                <div className="font-extrabold text-green-900 text-sm mb-1">{t.titulo}</div>
                <div className="text-gray-500 text-xs leading-relaxed">{t.texto}</div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA BANNER */}
        <div className="bg-gradient-to-r from-green-900 to-green-500 rounded-2xl p-10 flex flex-wrap items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-4xl font-black text-white">¿LISTO PARA ENTRENAR?</h2>
            <p className="text-white/75 mt-1">Reserva ahora y asegura tu horario favorito.</p>
          </div>
        
        </div>

      </div>

    </div>
  );
};

export default Entrenamiento;