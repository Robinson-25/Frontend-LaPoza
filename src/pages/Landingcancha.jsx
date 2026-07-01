import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import canchaImg from '../assets/cancha.jpg';

const LandingDisponibilidad = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const handleCardClick = (nombreCancha) => {
    const user = localStorage.getItem('user');
    if (user) {
      if (nombreCancha === 'La Poza Cancha Mediana') {
        navigate('/disponibilidad-mediana');
      } else {
        navigate('/disponibilidad');
      }
    } else {
      setShowModal(true);
    }
  };

  const closeModal = () => setShowModal(false);
  const goToLogin = () => {
    setShowModal(false);
    navigate('/login');
  };

  const canchas = [
    { nombre: 'La Poza Cancha Grande',  tamaño: 'Grande',  precio: 'S/. 2.00',  hora: '/hora', horario: '7am a 11pm', imagen: canchaImg, tipo: '⚽' },
    { nombre: 'La Poza Cancha Mediana', tamaño: 'Mediana', precio: 'S/. 2.00',  hora: '/hora', horario: '7am a 11pm', imagen: canchaImg, tipo: '⚽' },
  ];

  return (
    <div style={s.page}>
      <div style={s.container}>

        {/* ── HERO ── */}
        <div style={s.hero}>
          <div style={s.heroBadge}>⚽ RESERVA TU CANCHA</div>
          <h1 style={s.heroTitle}>
            Elige tu cancha,{' '}
            <span style={s.heroGold}>vive la experiencia</span>
          </h1>
        </div>

        {/* ── TARJETAS ── */}
        <div style={s.grid}>
          {canchas.map((c, i) => (
            <div
              key={i}
              style={s.card}
              onClick={() => handleCardClick(c.nombre)}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-12px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 30px 70px rgba(0,0,0,0.45)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 12px 35px rgba(0,0,0,0.25)';
              }}
            >
              {/* imagen */}
              <div style={s.imgBox}>
                <img src={c.imagen} alt={c.nombre} style={s.img} />
                <div style={s.imgOverlay} />
                <div style={s.badge}>{c.tamaño}</div>
                <div style={s.precioFloat}>
                  {c.precio}<span style={s.precioHr}>{c.hora}</span>
                </div>
                <div style={s.disponibleChip}>● Disponible</div>
              </div>

              {/* info */}
              <div style={s.body}>
                <h3 style={s.cardTitle}>{c.nombre}</h3>

                <div style={s.infoRow}>
                  <span>🕐</span>
                  <span style={s.infoTxt}>Atención de {c.horario}</span>
                </div>

                <div style={s.infoRow}>
                  <span>{c.tipo}</span>
                  <span style={s.infoTxt}>Cancha {c.tamaño}</span>
                </div>

                
              </div>
            </div>
          ))}
        </div>

        {/* ── FRASE ── */}
        <div style={s.frase}>
          <span style={s.fraseIcono}>"</span>
          <p style={s.fraseTxt}>
            El fútbol es emoción, estrategia y trabajo en equipo.<br />
            Cada jugada te acerca a ser la mejor versión de ti mismo.
          </p>
          <span style={s.fraseFirma}>— La Poza, donde nacen los campeones —</span>
        </div>

      </div>

      {/* ── MODAL ── */}
      {showModal && (
        <div style={s.modalOverlay} onClick={closeModal}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <button style={s.modalX} onClick={closeModal}>✕</button>
            <div style={s.modalIco}>🔐</div>
            <h3 style={s.modalTitle}>Inicia Sesión</h3>
            <p style={s.modalTxt}>
              Para reservar necesitas una cuenta activa.<br />
              <strong>¡Es rápido y gratuito!</strong>
            </p>
            <div style={s.modalBtns}>
              <button style={s.btnCancel} onClick={closeModal}>Cancelar</button>
              <button style={s.btnLogin}  onClick={goToLogin}>Iniciar Sesión</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const s = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(160deg, #071a0e 0%, #0f3d20 50%, #1a6b3a 100%)',
    fontFamily: "'Segoe UI', sans-serif",
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px 20px 60px',
  },

  /* HERO */
  hero: {
    textAlign: 'center',
    marginBottom: '44px',
    paddingTop: '10px',
  },
  heroBadge: {
    display: 'inline-block',
    background: 'rgba(255,215,0,0.15)',
    border: '1px solid rgba(255,215,0,0.4)',
    color: '#FFD700',
    padding: '8px 22px',
    borderRadius: '50px',
    fontSize: '13px',
    fontWeight: '700',
    letterSpacing: '2px',
    marginBottom: '18px',
  },
  heroTitle: {
    fontSize: 'clamp(30px, 5vw, 52px)',
    fontWeight: '800',
    color: '#fff',
    margin: '0 0 14px',
    lineHeight: '1.15',
    textShadow: '2px 4px 12px rgba(0,0,0,0.4)',
  },
  heroGold: {
    background: 'linear-gradient(135deg, #FFD700, #FFA500)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },
  heroSub: {
    fontSize: '15px',
    color: 'rgba(255,255,255,0.6)',
    margin: 0,
    letterSpacing: '1px',
  },

  /* GRID — dos columnas centradas */
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 420px))',
    justifyContent: 'center',
    gap: '32px',
    marginBottom: '50px',
  },

  /* CARD */
  card: {
    background: '#fff',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 12px 35px rgba(0,0,0,0.25)',
    cursor: 'pointer',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  },
  imgBox: {
    position: 'relative',
    height: '240px',
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.4s ease',
  },
  imgOverlay: {
    position: 'absolute',
    inset: 0,
    background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)',
  },
  badge: {
    position: 'absolute',
    top: '14px',
    right: '14px',
    background: 'linear-gradient(135deg, #FFD700, #FFA500)',
    color: '#fff',
    padding: '5px 16px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '700',
    boxShadow: '0 2px 10px rgba(0,0,0,0.25)',
  },
  disponibleChip: {
    position: 'absolute',
    top: '14px',
    left: '14px',
    background: 'rgba(26,107,58,0.85)',
    backdropFilter: 'blur(4px)',
    color: '#7effa0',
    padding: '5px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    letterSpacing: '0.5px',
  },
  precioFloat: {
    position: 'absolute',
    bottom: '14px',
    left: '16px',
    fontSize: '28px',
    fontWeight: '900',
    color: '#fff',
    textShadow: '0 2px 8px rgba(0,0,0,0.5)',
  },
  precioHr: {
    fontSize: '13px',
    fontWeight: '500',
    marginLeft: '2px',
  },
  body: {
    padding: '22px',
  },
  cardTitle: {
    fontSize: '19px',
    fontWeight: '800',
    color: '#111',
    margin: '0 0 16px',
  },
  infoRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 14px',
    background: '#f7f7f7',
    borderRadius: '12px',
    marginBottom: '10px',
  },
  infoTxt: {
    fontSize: '14px',
    color: '#555',
  },
  btn: {
    marginTop: '10px',
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #1a6b3a, #27a05a)',
    color: '#fff',
    border: 'none',
    borderRadius: '14px',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    letterSpacing: '0.5px',
    boxShadow: '0 4px 15px rgba(26,107,58,0.35)',
    transition: 'opacity 0.2s',
  },

  /* FRASE */
  frase: {
    textAlign: 'center',
    padding: '36px 30px',
    background: 'rgba(255,255,255,0.06)',
    borderRadius: '24px',
    border: '1px solid rgba(255,255,255,0.1)',
  },
  fraseIcono: {
    fontSize: '56px',
    fontFamily: 'Georgia, serif',
    color: '#FFD700',
    opacity: 0.5,
    lineHeight: '0.6',
    display: 'block',
    marginBottom: '16px',
  },
  fraseTxt: {
    fontSize: '16px',
    color: '#e8f5e9',
    lineHeight: '1.8',
    margin: '0 0 14px',
  },
  fraseFirma: {
    fontSize: '13px',
    color: '#FFD700',
    fontStyle: 'italic',
  },

  /* MODAL */
  modalOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.75)',
    backdropFilter: 'blur(6px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: '#fff',
    borderRadius: '24px',
    padding: '40px',
    maxWidth: '380px',
    width: '90%',
    textAlign: 'center',
    position: 'relative',
  },
  modalX: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'none',
    border: 'none',
    fontSize: '22px',
    cursor: 'pointer',
    color: '#aaa',
  },
  modalIco:   { fontSize: '56px', marginBottom: '16px' },
  modalTitle: { fontSize: '26px', fontWeight: '700', color: '#1a6b3a', marginBottom: '12px' },
  modalTxt:   { fontSize: '15px', color: '#555', lineHeight: '1.6', marginBottom: '28px' },
  modalBtns:  { display: 'flex', gap: '14px', justifyContent: 'center' },
  btnCancel: {
    padding: '12px 22px', background: '#f0f0f0', border: 'none',
    borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
  },
  btnLogin: {
    padding: '12px 26px', background: '#1a6b3a', color: '#fff', border: 'none',
    borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
  },
};

export default LandingDisponibilidad;