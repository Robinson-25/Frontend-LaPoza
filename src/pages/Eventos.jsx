import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const tiposEvento = [
  {
    icon: "🏆",
    color: "green",
    tag: "Más popular",
    titulo: "Campeonatos y torneos",
    descripcion:
      "Organizamos tu torneo de principio a fin: fixture, árbitros, premiación y transmisión. Para equipos barriales o empresas.",
    meta: ["Desde 4 equipos", "Árbitro incluido"],
  },
  {
    icon: "🏢",
    color: "blue",
    tag: "Empresas",
    titulo: "Eventos corporativos",
    descripcion:
      "Integración de equipos de trabajo, olimpiadas corporativas o team building deportivo. Ideal para empresas de todos los tamaños.",
    meta: ["Hasta 80 personas", "Catering opcional"],
  },
  {
    icon: "🏫",
    color: "teal",
    tag: "Colegios",
    titulo: "Actividades escolares",
    descripcion:
      "Olimpiadas, días deportivos y actividades recreativas para colegios. Precios especiales para instituciones educativas.",
    meta: ["Precios especiales", "Monitor incluido"],
  },
  {
    icon: "🤝",
    color: "purple",
    tag: "Comunidad",
    titulo: "Eventos vecinales",
    descripcion:
      "Actividades para la comunidad del barrio. Campeonatos inter-cuadras, polladas deportivas y más. Uso gratuito para vecinos.",
    meta: ["Gratuito vecinos", "Apoyo logístico"],
  },
];

const pasos = [
  {
    num: "01",
    titulo: "Elige el tipo de evento",
    texto: "Cuéntanos qué necesitas: torneo, evento corporativo, cumpleaños o actividad escolar.",
    icon: "🎯",
  },
  {
    num: "02",
    titulo: "Consulta la fecha",
    texto: "Revisa la disponibilidad y reserva tu fecha con anticipación. Confirmamos por WhatsApp.",
    icon: "📅",
  },
  {
    num: "03",
    titulo: "Coordinamos juntos",
    texto: "Te ayudamos con árbitros, logística, equipos y todo lo que necesites para tu evento.",
    icon: "🤝",
  },
  {
    num: "04",
    titulo: "Disfruta el evento",
    texto: "El día del evento solo preocúpate de jugar. Nosotros nos encargamos del resto.",
    icon: "🏆",
  },
];

const colorMap = {
  green:  {
    gradient: "from-green-800 to-green-600",
    tag: "bg-green-100 text-green-800",
    dot: "bg-green-600",
    border: "border-green-200",
    iconBg: "bg-green-700",
    accent: "text-green-700",
  },
  blue:   {
    gradient: "from-blue-800 to-blue-600",
    tag: "bg-blue-100 text-blue-800",
    dot: "bg-blue-600",
    border: "border-blue-200",
    iconBg: "bg-blue-700",
    accent: "text-blue-700",
  },
  amber:  {
    gradient: "from-amber-800 to-amber-600",
    tag: "bg-amber-100 text-amber-800",
    dot: "bg-amber-500",
    border: "border-amber-200",
    iconBg: "bg-amber-700",
    accent: "text-amber-700",
  },
  teal:   {
    gradient: "from-teal-800 to-teal-600",
    tag: "bg-teal-100 text-teal-800",
    dot: "bg-teal-600",
    border: "border-teal-200",
    iconBg: "bg-teal-700",
    accent: "text-teal-700",
  },
  coral:  {
    gradient: "from-red-800 to-red-600",
    tag: "bg-red-100 text-red-800",
    dot: "bg-red-600",
    border: "border-red-200",
    iconBg: "bg-red-700",
    accent: "text-red-700",
  },
  purple: {
    gradient: "from-purple-800 to-purple-600",
    tag: "bg-purple-100 text-purple-800",
    dot: "bg-purple-600",
    border: "border-purple-200",
    iconBg: "bg-purple-700",
    accent: "text-purple-700",
  },
};

const Eventos = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-green-600 text-white py-16 text-center relative overflow-hidden">
        {/* Grid decorativo sutil */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 0,transparent 28px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 0,transparent 28px)",
          }}
        />
        {/* Glow suave superior */}
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(ellipse at 50% -10%, #86efac 0%, transparent 60%)" }}
        />

        <div className="relative z-10 max-w-2xl mx-auto px-4">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/90 text-xs font-semibold tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green-300 animate-pulse" />
            Eventos en La Poza
          </span>

          {/* Título — tamaño intermedio */}
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight mb-4">
            Tu evento,{" "}
            <span className="text-green-300">nuestra cancha</span>
          </h1>

          <p className="text-white/75 text-base max-w-md mx-auto leading-relaxed">
            Campeonatos, eventos corporativos y celebraciones deportivas.
            Adaptamos la cancha a lo que necesitas.
          </p>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-3xl mx-auto flex divide-x divide-gray-100">
          {[
            { num: "+50",  label: "Eventos realizados" },
            { num: "6",    label: "Tipos de evento"    },
            { num: "500+", label: "Asistentes al año"  },
            { num: "100%", label: "Satisfacción"       },
          ].map((s) => (
            <div key={s.label} className="flex-1 py-5 px-4 text-center">
              <div className="text-2xl font-black text-green-700 leading-none mb-1">
                {s.num}
              </div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider leading-tight">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-12">

        {/* ── TIPOS DE EVENTO ── */}
        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-2">Qué ofrecemos</p>
        <h2 className="text-3xl font-black text-gray-900 mb-1">Tipos de eventos</h2>
        <p className="text-sm text-gray-500 mb-10 leading-relaxed">
          Desde campeonatos barriales hasta eventos corporativos. Adaptamos la cancha a lo que necesitas.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 mb-20">
          {tiposEvento.map((ev) => {
            const c = colorMap[ev.color];
            return (
              <div
                key={ev.titulo}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm border ${c.border} hover:shadow-lg hover:-translate-y-1 transition-all duration-200 flex flex-col`}
              >
                <div className={`bg-gradient-to-br ${c.gradient} px-6 pt-6 pb-8 relative overflow-hidden`}>
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.4) 0%, transparent 60%)",
                    }}
                  />
                  <div className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
                  <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-white/10" />

                  <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 bg-white/20 text-white border border-white/30">
                    {ev.tag}
                  </span>
                  <div className="text-5xl relative z-10">{ev.icon}</div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 text-base mb-2 leading-snug">{ev.titulo}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-1">{ev.descripcion}</p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {ev.meta.map((m) => (
                      <span
                        key={m}
                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full ${c.tag}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${c.dot}`} />
                        {m}
                      </span>
                    ))}
                  </div>

                  {/* ── ÚNICO CAMBIO: se agrega state={{ fuente: "evento" }} ── */}
                  <Link
                    to="/disponibilidad"
                    state={{ fuente: "evento" }}
                    className={`block w-full text-center py-2.5 rounded-xl text-sm font-bold border-2 ${c.border} ${c.accent} hover:bg-gray-50 transition-colors`}
                  >
                    Reservar fecha →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── CÓMO FUNCIONA ── */}
        <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-2">Cómo funciona</p>
        <h2 className="text-3xl font-black text-gray-900 mb-1">Organiza tu evento en 4 pasos</h2>
        <p className="text-sm text-gray-500 mb-10">Proceso simple para tener tu evento listo.</p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {pasos.map((p, i) => (
            <div
              key={p.num}
              className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden"
            >
              <span
                className="absolute -top-3 -right-1 text-7xl font-black text-gray-100 select-none leading-none"
                aria-hidden="true"
              >
                {p.num}
              </span>

              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-300 rounded-t-2xl" />

              <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center text-xl mb-4 shadow-sm relative z-10">
                {p.icon}
              </div>

              <span className="text-xs font-black text-green-600 tracking-widest uppercase mb-1 block relative z-10">
                Paso {p.num}
              </span>

              <h3 className="font-bold text-gray-900 text-sm mb-2 leading-snug relative z-10">{p.titulo}</h3>
              <p className="text-xs text-gray-500 leading-relaxed relative z-10">{p.texto}</p>

              {i < pasos.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gray-200 z-20" />
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="bg-green-700 rounded-2xl p-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">¿Tienes un evento en mente?</h2>
            <p className="text-white/75 text-sm">Cuéntanos qué necesitas y lo organizamos juntos.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            {/* ── ÚNICO CAMBIO: se agrega state={{ fuente: "evento" }} ── */}
            <Link
              to="/disponibilidad"
              state={{ fuente: "evento" }}
              className="bg-white text-green-800 font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity text-sm"
            >
              📅 Ver disponibilidad
            </Link>
            <a
              href="https://wa.me/51999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/40 text-white font-semibold px-6 py-3 rounded-full hover:bg-white/10 transition-colors text-sm"
            >
              WhatsApp
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Eventos;