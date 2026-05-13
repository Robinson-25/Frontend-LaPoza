import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Disponibilidad from './pages/Disponibilidad';
import Reservar from './pages/Reservar';
import Confirmacion from './pages/Confirmacion';
import Contacto from './pages/Contacto';
import WhatsAppButton from './components/WhatsAppButton';

import OAuth2Success from './pages/OAuth2Success';

import Nosotros from './pages/Nosotros';


import Entrenamiento from "./pages/Entrenamiento";
import Eventos from "./pages/Eventos";

// ✅ Nombres exactos como están en disco
import LandingDisponibilidad from "./pages/Landingcancha";

//prueba
import DisponibilidadMediana from "./pages/DisponibilidadMediana";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/disponibilidad" element={<Disponibilidad />} />
        <Route path="/reservar" element={<Reservar />} />
        <Route path="/confirmacion" element={<Confirmacion />} />
        <Route path="/contacto" element={<Contacto />} />

        <Route path="/nosotros" element={<Nosotros />} />

        <Route path="/entrenamiento" element={<Entrenamiento />} />
        <Route path="/eventos" element={<Eventos />} />

        <Route path="/oauth2/success" element={<OAuth2Success />} />

        {/* ✅ Landing pages intermedias */}
        <Route path="/servicios/cancha"   element={<LandingDisponibilidad />} />

        <Route path="/disponibilidad-mediana" element={<DisponibilidadMediana />} />
        

      </Routes>
      <WhatsAppButton />
    </Router>
  );
}

export default App;