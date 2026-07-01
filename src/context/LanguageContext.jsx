import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

const translations = {
  es: {
    // Navbar
    inicio: "Inicio",
    nosotros: "Nosotros",
    reserva: "Reserva",
    eventos: "Eventos",
    academia: "Academia",
    contacto: "Contacto",
    disponibilidad: "Disponibilidad",
    login: "Login",
    registro: "Registro",
    cerrarSesion: "CERRAR SESIÓN",

    // Página principal
    titulo: "La Poza",
    usoGratuito: "USO GRATUITO",
    canchaSintetica: "Cancha Sintética",
    reservarTexto: "Reserva tu horario de manera rápida, fácil y sin costo.",
    disponibleVecinos: "Disponible para todos los vecinos.",
    verDisponibilidad: "Ver disponibilidad",

    // Eventos
    viveEmocion: "Vive la emoción del deporte",
    campeonatos: "Campeonatos, torneos y eventos deportivos para toda la comunidad. ¡Anímate a participar!",

    // Confirmación
    confirmarReserva: "Confirmar Reserva",
    reservaExitosa: "¡Reserva exitosa!",
    cancelar: "Cancelar",
    confirmar: "Confirmar",

    // Contacto
    contactoTitle: "Contacto",
    nombre: "Nombre",
    email: "Correo electrónico",
    mensaje: "Mensaje",
    enviar: "Enviar",

    // Footer
    derechos: "Todos los derechos reservados",

    // Home - Eventos cards
    destacado: "Destacado",
    campeonatoBarrial: "Campeonato Barrial",
    campeonatoDesc: "El torneo más esperado del año. Inscribe tu equipo y compite.",
    reservarCancha: "Reservar cancha",
    infantil: "Infantil",
    futbolInfantil: "Fútbol Infantil",
    futbolInfantilDesc: "Para los más pequeños de la comunidad.",
    relampago: "Relámpago",
    torneoRelampago: "Torneo Relámpago",
    torneoRelámpagoDesc: "Cada fin de semana. ¡Sin inscripción previa!",
    especial: "Especial",
    eventosEspeciales: "Eventos Especiales",
    eventosEspecialesDesc: "Celebraciones y actividades para toda la familia.",
    tieneEvento: "¿Tienes un evento?",
    tieneEventoDesc: "Reserva la cancha para tu próximo campeonato o actividad especial.",
    reservarAhora: "Reservar ahora",

    // Footer
    navegacion: "Navegación",
    footerDesc: "Cancha de fútbol sintética de uso gratuito para todos los vecinos de La Libertad.",
    direccion: "La Libertad, Perú",
    horario: "Lun - Dom: 6:00 am - 10:30 pm",
    hechoCon: "Hecho con ❤️ para la comunidad de La Libertad",
  },

  en: {
    // Navbar
    inicio: "Home",
    nosotros: "About Us",
    reserva: "Booking",
    eventos: "Events",
    academia: "Academy",
    contacto: "Contact",
    disponibilidad: "Availability",
    login: "Login",
    registro: "Sign Up",
    cerrarSesion: "LOG OUT",

    // Página principal
    titulo: "La Poza",
    usoGratuito: "FREE USE",
    canchaSintetica: "Artificial Field",
    reservarTexto: "Book your schedule quickly, easily and at no cost.",
    disponibleVecinos: "Available for all neighbors.",
    verDisponibilidad: "Check availability",

    // Eventos
    viveEmocion: "Experience the thrill of sports",
    campeonatos: "Championships, tournaments and sports events for the whole community. Join now!",

    // Confirmación
    confirmarReserva: "Confirm Booking",
    reservaExitosa: "Booking successful!",
    cancelar: "Cancel",
    confirmar: "Confirm",

    // Contacto
    contactoTitle: "Contact",
    nombre: "Name",
    email: "Email",
    mensaje: "Message",
    enviar: "Send",

    // Footer
    derechos: "All rights reserved",

    // Home - Eventos cards
    destacado: "Featured",
    campeonatoBarrial: "Neighborhood Championship",
    campeonatoDesc: "The most awaited tournament of the year. Register your team and compete.",
    reservarCancha: "Book field",
    infantil: "Youth",
    futbolInfantil: "Youth Soccer",
    futbolInfantilDesc: "For the youngest members of the community.",
    relampago: "Lightning",
    torneoRelampago: "Lightning Tournament",
    torneoRelámpagoDesc: "Every weekend. No prior registration needed!",
    especial: "Special",
    eventosEspeciales: "Special Events",
    eventosEspecialesDesc: "Celebrations and activities for the whole family.",
    tieneEvento: "Have an event?",
    tieneEventoDesc: "Book the field for your next championship or special activity.",
    reservarAhora: "Book now",

    // Footer
    navegacion: "Navigation",
    footerDesc: "Free synthetic football field available for all residents of La Libertad.",
    direccion: "La Libertad, Peru",
    horario: "Mon - Sun: 6:00 am - 10:30 pm",
    hechoCon: "Made with ❤️ for the community of La Libertad",
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('es');

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  return (
    <LanguageContext.Provider value={{ language, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};