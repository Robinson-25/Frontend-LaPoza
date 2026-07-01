import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import logo from "../assets/logo.png";

const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const RegisterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
      d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
  </svg>
);

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  const navigate = useNavigate();
  const { t, toggleLanguage, language } = useLanguage();

  useEffect(() => {
    const loggedUser = localStorage.getItem('user');
    if (loggedUser) {
      setUser(JSON.parse(loggedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className="bg-white text-green-700 shadow-md border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="La Poza" className="w-17 h-14 object-contain" />
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex gap-8 items-center">
          <Link to="/">{t('inicio')}</Link>
          <Link to="/nosotros">{t('nosotros')}</Link>
          <Link to="/servicios/cancha">{t('Reservar')}</Link>
          <Link to="/eventos">{t('eventos')}</Link>
          <Link to="/entrenamiento">{t('Academia')}</Link>
          <Link to="/Contacto">{t('Contacto')}</Link>
          <Link to="/ListadeReservas">{t('Mis Reservas')}</Link>

          {/* 🌐 BOTÓN IDIOMA */}
          <button
             onClick={toggleLanguage}
             className="text-xl hover:scale-110 transition-transform"
           >
             🌐
          </button>
        </div>

        {/* USUARIO */}
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <div className="flex items-center gap-4 border-l pl-5 border-gray-200">
              <div className="flex flex-col items-end leading-tight">
                <span className="text-sm font-bold text-gray-800 uppercase tracking-wide">
                  {user.nombre || user.nombres || "USUARIO"}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs text-red-500 font-bold hover:text-red-700 transition"
                >
                  {t('cerrarSesion')}
                </button>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-green-500 flex items-center justify-center bg-white shadow-sm">
                <span className="text-green-600 font-bold text-lg">
                  {(user.nombre || user.nombres || "U").substring(0, 2).toUpperCase()}
                </span>
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" className="flex items-center gap-1">
                <UserIcon /> {t('login')}
              </Link>
              <Link to="/registro" className="bg-green-500 text-white px-3 py-1 rounded flex items-center gap-1">
                <RegisterIcon /> {t('registro')}
              </Link>
            </>
          )}
        </div>

        {/* MOBILE TOGGLE */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden">
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden flex flex-col p-4 gap-3">
          <Link to="/">{t('inicio')}</Link>
          <Link to="/nosotros">{t('nosotros')}</Link>
          <Link to="/servicios/cancha">{t('disponibilidad')}</Link>
          <Link to="/entrenamiento">{t('academia')}</Link>
          <Link to="/eventos">{t('eventos')}</Link>
          <Link to="/contacto">{t('contacto')}</Link>

          {/* 🌐 BOTÓN IDIOMA MOBILE */}
          <button
             onClick={toggleLanguage}
             className="text-xl hover:scale-110 transition-transform"
           >
             🌐
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;