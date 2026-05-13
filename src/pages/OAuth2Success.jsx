import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function OAuth2Success() {
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/usuarios/me", {
      credentials: 'include'
    })
      .then(res => res.json())
      .then(data => {
        if (data && data.correo) {
          localStorage.setItem('user', JSON.stringify(data));
          navigate('/disponibilidad');
        } else {
          navigate('/login?error=true');
        }
      })
      .catch(() => navigate('/login?error=true'));
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-500">Iniciando sesión con Google...</p>
    </div>
  );
}