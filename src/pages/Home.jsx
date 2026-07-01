import React from 'react';
import Navbar from '../components/Navbar';
import { Link } from "react-router-dom";
import { useLanguage } from '../context/LanguageContext';

const Home = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">
          
          {/* Texto */}
          <div className="flex-1 text-center md:text-left">
            <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {t('usoGratuito')}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
              {t('canchaSintetica')} <br /> La Poza
            </h1>
            <p className="text-green-200 mt-4 text-lg">
              {t('reservarTexto')} {t('disponibleVecinos')}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="/entrenamiento" className="bg-white text-green-700 font-bold px-6 py-3 rounded-lg hover:bg-green-100 transition text-center">
                ⚽ {t('academia')}
              </a>
              <a href="/servicios/cancha" className="border border-white text-white font-bold px-6 py-3 rounded-lg hover:bg-green-600 transition text-center">
                📅 {t('verDisponibilidad')}
              </a>
            </div>
          </div>

          {/* Imagen */}
          <div className="flex-1 flex justify-center">
            <img
              src={require('../assets/cancha01.png')}
              alt="Cancha La Poza"
              className="rounded-2xl w-full max-w-lg h-[360px] object-cover shadow-lg transition-transform duration-300 hover:scale-105 cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* Sección Eventos */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Título */}
          <div className="text-center mb-16">
            <span className="bg-green-100 text-green-700 text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest">
              {t('eventos')}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
              {t('viveEmocion')}
            </h2>
            <p className="text-gray-500 mt-4 text-lg max-w-2xl mx-auto">
              {t('campeonatos')}
            </p>
          </div>

          {/* Grid de eventos */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Evento grande */}
            <div className="md:col-span-2 relative overflow-hidden rounded-2xl group cursor-pointer h-80">
              <img
                src={require('../assets/cancha.jpg')}
                alt="Campeonato Barrial"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  🏆 {t('destacado')}
                </span>
                <h3 className="text-2xl font-bold mt-2">{t('campeonatoBarrial')}</h3>
                <p className="text-gray-300 text-sm mt-1">{t('campeonatoDesc')}</p>
                <a href="/eventos"
                   className="mt-3 inline-block bg-green-500 hover:bg-green-600 text-white text-sm font-bold px-4 py-2 rounded-lg transition"
                >
                  {t('reservarCancha')} →
                </a>
              </div>
            </div>

            {/* Evento pequeño derecha */}
            <div className="relative overflow-hidden rounded-2xl group cursor-pointer h-80">
              <img
                src={require('../assets/futbol infantil.webp')}
                alt="Fútbol Infantil"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  👦 {t('infantil')}
                </span>
                <h3 className="text-xl font-bold mt-2">{t('futbolInfantil')}</h3>
                <p className="text-gray-300 text-sm mt-1">{t('futbolInfantilDesc')}</p>
              </div>
            </div>

            {/* Evento pequeño izquierda */}
            <div className="relative overflow-hidden rounded-2xl group cursor-pointer h-64">
              <img
                src={require('../assets/torneo relampago.png')}
                alt="Torneo Relámpago"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  ⚡ {t('relampago')}
                </span>
                <h3 className="text-xl font-bold mt-2">{t('torneoRelampago')}</h3>
                <p className="text-gray-300 text-sm mt-1">{t('torneoRelámpagoDesc')}</p>
              </div>
            </div>

            {/* Evento mediano */}
            <div className="relative overflow-hidden rounded-2xl group cursor-pointer h-64">
              <img
                src={require('../assets/evento especiales.png')}
                alt="Evento Especial"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 text-white">
                <span className="bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                  🎉 {t('especial')}
                </span>
                <h3 className="text-xl font-bold mt-2">{t('eventosEspeciales')}</h3>
                <p className="text-gray-300 text-sm mt-1">{t('eventosEspecialesDesc')}</p>
              </div>
            </div>

            {/* CTA card */}
            <div className="bg-green-700 rounded-2xl h-64 flex flex-col items-center justify-center text-white text-center p-6 hover:bg-green-600 transition cursor-pointer">
              <div className="text-5xl mb-4">⚽</div>
              <h3 className="text-xl font-bold">{t('tieneEvento')}</h3>
              <p className="text-green-200 text-sm mt-2 mb-4">{t('tieneEventoDesc')}</p>
              <a href="/eventos" className="bg-white text-green-700 font-bold px-5 py-2 rounded-lg hover:bg-green-100 transition text-sm">
                {t('reservarAhora')} →
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-6 px-4">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

            {/* Logo y descripción */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">⚽</span>
                <div>
                  <h3 className="text-xl font-bold text-white">La Poza</h3>
                  <p className="text-green-400 text-xs">{t('canchaSintetica')}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {t('footerDesc')}
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 bg-blue-600 hover:bg-blue-500 rounded-xl flex items-center justify-center transition-transform hover:scale-110">
                  <span className="text-white font-bold text-sm">f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 hover:opacity-80 rounded-xl flex items-center justify-center transition-transform hover:scale-110">
                  <span className="text-white font-bold text-sm">in</span>
                </a>
                <a href="#" className="w-10 h-10 bg-black hover:bg-gray-800 border border-gray-600 rounded-xl flex items-center justify-center transition-transform hover:scale-110">
                  <span className="text-white font-bold text-sm">tt</span>
                </a>
                <a href="#" className="w-10 h-10 bg-red-600 hover:bg-red-500 rounded-xl flex items-center justify-center transition-transform hover:scale-110">
                  <span className="text-white font-bold text-sm">▶</span>
                </a>
                <a href="#" className="w-10 h-10 bg-green-600 hover:bg-green-500 rounded-xl flex items-center justify-center transition-transform hover:scale-110">
                  <span className="text-white font-bold text-sm">ws</span>
                </a>
              </div>
            </div>

            {/* Links rápidos */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
                {t('navegacion')}
              </h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="/" className="hover:text-green-400 transition">{t('inicio')}</a></li>
                <li><a href="/disponibilidad" className="hover:text-green-400 transition">{t('disponibilidad')}</a></li>
                <li><a href="/reservar" className="hover:text-green-400 transition">{t('reservarCancha')}</a></li>
                <li><a href="/eventos" className="hover:text-green-400 transition">{t('eventos')}</a></li>
                <li><a href="/contacto" className="hover:text-green-400 transition">{t('contacto')}</a></li>
              </ul>
            </div>

            {/* Contacto */}
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">
                {t('contacto')}
              </h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li className="flex items-start gap-2">
                  <span>📍</span>
                  <span>{t('direccion')}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>📞</span>
                  <span>+51 999 999 999</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✉️</span>
                  <span>lapoza@gmail.com</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>🕐</span>
                  <span>{t('horario')}</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Footer bottom */}
          <div className="border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
            <p>© 2025 {t('canchaSintetica')} La Poza — {t('derechos')}</p>
            <p>{t('hechoCon')}</p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default Home;