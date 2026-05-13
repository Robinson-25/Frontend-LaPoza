import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

/* ─────────────────── DATOS ─────────────────── */

const timeline = [
  { icon: "🌱", year: "2019", title: "Nace La Poza", desc: "Vecinos transformaron un terreno abandonado en un espacio deportivo accesible para toda la comunidad." },
  { icon: "🏗️", year: "2021", title: "Gras sintético", desc: "Instalación del primer campo de gras sintético con iluminación LED para partidos nocturnos." },
  { icon: "📱", year: "2023", title: "Reservas digitales", desc: "Lanzamos la plataforma web para que los vecinos aparten su horario desde cualquier dispositivo." },
  { icon: "🏆", year: "2024", title: "Referente del distrito", desc: "Más de 500 reservas mensuales. Reconocida por el municipio como infraestructura modelo." },
];

const valores = [
  { icon: "🤝", title: "Comunidad", desc: "Existimos para el barrio. Cada decisión parte de sus vecinos." },
  { icon: "⚽", title: "Pasión", desc: "El deporte es nuestro lenguaje, lo vivimos con entusiasmo genuino." },
  { icon: "🛡️", title: "Seguridad", desc: "Instalaciones mantenidas y espacios seguros para todas las edades." },
  { icon: "🌱", title: "Inclusión", desc: "Sin importar edad o habilidad, la cancha es de todos." },
  { icon: "✨", title: "Excelencia", desc: "Mejoramos continuamente nuestra cancha, servicios y experiencia." },
  { icon: "🚀", title: "Innovación", desc: "Tecnología para hacer más simple y justa la experiencia deportiva." },
];

const team = [
  { initials: "JR", name: "Jorge Ríos",    role: "Director General",    area: "Dirección" },
  { initials: "LM", name: "Lucía Mamani",  role: "Coordinadora General", area: "Dirección" },
  { initials: "CP", name: "Carlos Paredes",role: "Jefe de Mantenimiento", area: "Operaciones" },
  { initials: "AN", name: "Ana Núñez",     role: "Atención al Vecino",   area: "Atención" },
  { initials: "KT", name: "Karen Torres",  role: "Desarrolladora Web",   area: "Tecnología" },
  { initials: "PL", name: "Pablo Luna",    role: "Soporte Técnico",      area: "Tecnología" },
];

const stats = [
  { num: "5+",   label: "Años de historia" },
  { num: "3K+",  label: "Vecinos atendidos" },
  { num: "500+", label: "Reservas al mes" },
  { num: "100%", label: "Acceso gratuito" },
];

/* ─────────────────── COMPONENTE ─────────────────── */

const Nosotros = () => {
  const [activeSection, setActiveSection] = useState("mision");

  const sections = [
    { key: "mision",  label: "Misión & Visión" },
    { key: "historia", label: "Historia" },
    { key: "valores", label: "Valores" },
    { key: "equipo",  label: "Equipo" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative bg-gradient-to-br from-green-950 via-green-800 to-green-600 py-20 px-4 text-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 60px,white 60px,white 61px),repeating-linear-gradient(90deg,transparent,transparent 60px,white 60px,white 61px)",
          }}
        />
        <span className="inline-block bg-amber-400 text-amber-900 text-xs font-bold tracking-widest uppercase px-4 py-1 rounded-full mb-5">
          ⚽ Conócenos
        </span>
        <h1
          className="text-6xl md:text-8xl font-black text-white leading-none tracking-wider mb-4"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          Nosotros
        </h1>
        <p className="max-w-xl mx-auto text-white/80 text-lg leading-relaxed">
          Somos más que una cancha. Somos una comunidad que vive y respira el deporte cada día.
        </p>

        {/* stats row */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-white/10 border border-white/20 rounded-2xl px-6 py-4 min-w-[100px] backdrop-blur-sm">
              <div className="text-3xl font-black text-green-300 leading-none" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                {s.num}
              </div>
              <div className="text-white/60 text-xs mt-1 uppercase tracking-wide">{s.label}</div>
            </div>
          ))}
        </div>

        {/* wave */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="block h-14 w-full">
            <path d="M0,60 C360,0 1080,0 1440,60 L1440,60 L0,60 Z" fill="#f9fafb" />
          </svg>
        </div>
      </section>

      {/* ── NAV TABS ── */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40 flex justify-center flex-wrap gap-1 px-4 py-3 shadow-sm">
        {sections.map((s) => (
          <button
            key={s.key}
            onClick={() => {
              setActiveSection(s.key);
              document.getElementById(s.key)?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className={`px-5 py-2 rounded-full border-2 text-sm font-semibold transition-all duration-200 ${
              activeSection === s.key
                ? "bg-green-600 text-white border-green-600"
                : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-600"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-20">

        {/* ══ MISIÓN & VISIÓN ══ */}
        <section id="mision">
          <SectionTitle label="Nuestro propósito" title="Misión & Visión" />

          <div className="grid md:grid-cols-2 gap-5 mt-8">
            {/* Misión */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="p-7 text-center">
                <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">🎯</div>
                <p className="text-xs font-bold text-green-700 uppercase tracking-widest mb-1">Misión</p>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Lo que hacemos hoy</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Brindar a cada vecino un espacio deportivo seguro, moderno y de acceso libre —
                  donde el fútbol, la comunidad y la salud se encuentran sin barreras económicas ni sociales.
                </p>
              </div>
              <div className="border-t border-gray-100 px-7 py-3 flex flex-wrap gap-2">
                {["Acceso libre", "Comunidad", "Deporte para todos"].map((p) => (
                  <span key={p} className="text-xs font-semibold bg-green-100 text-green-800 px-3 py-1 rounded-full">{p}</span>
                ))}
              </div>
            </div>

            {/* Visión */}
            <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
              <div className="p-7 text-center">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl">👁️</div>
                <p className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-1">Visión</p>
                <h3 className="text-lg font-bold text-gray-900 mb-3">Hacia dónde vamos</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  Ser referente deportivo del distrito: una cancha reconocida por su excelencia,
                  sus torneos, su tecnología y por ser el punto de encuentro de generaciones.
                </p>
              </div>
              <div className="border-t border-gray-100 px-7 py-3 flex flex-wrap gap-2">
                {["Referente regional", "Innovación", "Legado"].map((p) => (
                  <span key={p} className="text-xs font-semibold bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ══ HISTORIA ══ */}
        <section id="historia">
          <SectionTitle label="Desde 2019 · Lima, Perú" title="Nuestra Historia" />

          <div className="mt-8 relative">
            {/* línea vertical */}
            <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-green-500 to-green-100" />

            {timeline.map((item, i) => (
              <div key={i} className="flex gap-5 mb-6">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white border-[3px] border-green-500 flex items-center justify-center text-base z-10 shadow-md">
                  {item.icon}
                </div>
                <div className="flex-1 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
                  <div className="text-green-600 text-xs font-bold tracking-widest uppercase mb-1">{item.year}</div>
                  <h3 className="font-bold text-gray-800 text-base mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══ VALORES ══ */}
        <section id="valores">
          <SectionTitle label="Lo que nos define" title="Nuestros Valores" />

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {valores.map((v) => (
              <div
                key={v.title}
                className="bg-white border border-gray-100 rounded-2xl p-5 border-t-4 border-t-green-600 shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200"
              >
                <div className="text-2xl mb-3">{v.icon}</div>
                <div className="font-bold text-gray-900 text-sm mb-2">{v.title}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ══ EQUIPO ══ */}
        <section id="equipo">
          <SectionTitle label="Las personas detrás" title="Nuestro Equipo" />

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {team.map((t, i) => (
              <div
                key={t.name}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-200 text-center"
              >
                <div
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-green-600 to-green-950 flex items-center justify-center mx-auto mb-3 text-white text-xl font-black border-4 border-white shadow-md"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {t.initials}
                </div>
                <p className="font-bold text-gray-800 text-sm">{t.name}</p>
                <p className="text-green-600 text-xs font-semibold mt-0.5">{t.role}</p>
                <span className="mt-2 inline-block bg-green-50 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full">
                  {t.area}
                </span>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* ── CTA FINAL ── */}
      <section className="bg-gradient-to-br from-green-950 to-green-700 py-16 px-4 text-center">
        <h2
          className="text-4xl font-black text-white mb-3"
          style={{ fontFamily: "'Bebas Neue', sans-serif" }}
        >
          ¿Listo para jugar?
        </h2>
        <p className="text-white/70 text-base mb-8 max-w-md mx-auto">
          Reserva tu horario en minutos y disfruta la cancha con tus amigos.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/servicios/cancha"
            className="inline-block bg-white text-green-800 font-semibold px-8 py-3 rounded-xl shadow-lg hover:-translate-y-1 transition-all duration-200 text-sm"
          >
            📅 Ver disponibilidad
          </Link>
          <Link
            to="/contacto"
            className="inline-block border-2 border-white/40 text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 hover:-translate-y-1 transition-all duration-200 text-sm"
          >
            ✉️ Contáctanos
          </Link>
        </div>
      </section>
    </div>
  );
};

/* ── Título de sección reutilizable ── */
const SectionTitle = ({ label, title }) => (
  <div>
    <p className="text-xs font-bold text-green-600 uppercase tracking-widest mb-1">{label}</p>
    <h2
      className="text-4xl font-black text-green-950 tracking-wide"
      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
    >
      {title}
    </h2>
    <div className="w-10 h-1 bg-green-500 rounded-full mt-2" />
  </div>
);

export default Nosotros;