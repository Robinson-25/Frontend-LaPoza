import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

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
import Entrenamiento from './pages/Entrenamiento';
import Eventos from './pages/Eventos';
import LandingDisponibilidad from './pages/Landingcancha';
import DisponibilidadMediana from './pages/DisponibilidadMediana';
import ListaReservas from './pages/ListaReservas';

import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, AuthContext } from './pages/panel_admin/context/AuthContext';
import RoleRoute from './pages/panel_admin/routes/RoleRoute';

import LoginAdmin from './pages/panel_admin/pages/Login';
import ReportePagos from './pages/panel_admin/pages/ReportePagos';
import DashboardSuperAdmin from './pages/panel_admin/pages/DashboardSuperAdmin';
import DashboardAdmin from './pages/panel_admin/pages/DashboardAdmin';
import AdminList from './pages/panel_admin/pages/AdminList';
import AdminForm from './pages/panel_admin/pages/AdminForm';
import AdminEdit from './pages/panel_admin/pages/AdminEdit';
import ClienteList from './pages/panel_admin/pages/ClienteList';
import ClienteForm from './pages/panel_admin/pages/ClienteForm';
import ClienteEdit from './pages/panel_admin/pages/ClienteEdit';
import ReservaList from './pages/panel_admin/pages/ReservaList';
import ReservaForm from './pages/panel_admin/pages/ReservaForm';
import ReservaEdit from './pages/panel_admin/pages/ReservaEdit';
import ReservaPagar from './pages/panel_admin/pages/ReservaPagar';
import PagoList from './pages/panel_admin/pages/PagoList';
import PagoEdit from './pages/panel_admin/pages/PagoEdit';
import Perfil from './pages/panel_admin/pages/Perfil';

function ConditionalWhatsApp() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/superadmin') ||
                       location.pathname.startsWith('/admin') ||
                       location.pathname.startsWith('/clientes') ||
                       location.pathname.startsWith('/reservas') ||
                       location.pathname.startsWith('/pagos') ||
                       location.pathname.startsWith('/perfil') ||
                       location.pathname.startsWith('/reportes') ||
                       location.pathname.startsWith('/login-admin');

  if (isAdminRoute) return null;
  return <WhatsAppButton />;
}

function AppRoutes() {
  const { user } = useContext(AuthContext);

  return (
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
      <Route path="/servicios/cancha" element={<LandingDisponibilidad />} />
      <Route path="/disponibilidad-mediana" element={<DisponibilidadMediana />} />
      <Route path="/ListadeReservas" element={<ListaReservas />} />


      <Route 
        path="/login-admin" 
        element={<LoginAdmin />} 
      />

      <Route
        path="/superadmin/dashboard"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN']}>
            <DashboardSuperAdmin />
          </RoleRoute>
        }
      />

      <Route
        path="/superadmin/admins"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN']}>
            <AdminList />
          </RoleRoute>
        }
      />

      <Route
        path="/superadmin/admins/:id"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN']}>
            <AdminEdit />
          </RoleRoute>
        }
      />

      <Route
        path="/superadmin/admins/nuevo"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN']}>
            <AdminForm />
          </RoleRoute>
        }
      />

      <Route
        path="/clientes"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <ClienteList />
          </RoleRoute>
        }
      />

      <Route
        path="/clientes/nuevo"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <ClienteForm />
          </RoleRoute>
        }
      />

      <Route
        path="/clientes/:id"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <ClienteEdit />
          </RoleRoute>
        }
      />

      <Route
        path="/reservas"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <ReservaList />
          </RoleRoute>
        }
      />

      <Route
        path="/reservas/nueva"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <ReservaForm />
          </RoleRoute>
        }
      />

      <Route path="/reservas/:id/pagar" element={<ReservaPagar />} />

      <Route
        path="/reservas/:id"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <ReservaEdit />
          </RoleRoute>
        }
      />

      <Route
        path="/admin/dashboard"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <DashboardAdmin />
          </RoleRoute>
        }
      />

      <Route
        path="/pagos"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <PagoList />
          </RoleRoute>
        }
      />

      <Route
        path="/pagos/:id"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <PagoEdit />
          </RoleRoute>
        }
      />

      <Route
        path="/reportes"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN']}>
            <ReportePagos />
          </RoleRoute>
        }
      />

      <Route
        path="/perfil"
        element={
          <RoleRoute user={user} allowedRoles={['SUPERADMIN', 'ADMIN']}>
            <Perfil />
          </RoleRoute>
        }
      />
    </Routes>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <AppRoutes />
          <ConditionalWhatsApp />
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;