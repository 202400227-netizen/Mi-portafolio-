import { profile } from '../data/portfolio.js'

// Botón flotante de WhatsApp: se queda fijo en la esquina mientras bajas por la página.
// Abre el chat con un mensaje ya escrito (profile.whatsappMessage).

export default function WhatsAppButton() {
  const link = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(profile.whatsappMessage)}`

  return (
    <a className="wa" href={link} target="_blank" rel="noreferrer" aria-label="Escríbeme por WhatsApp">
      <span className="wa-label">¿Platicamos por WhatsApp?</span>
      <span className="wa-icon">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          {/* Globito de chat */}
          <path
            d="M16 3.5A12.5 12.5 0 0 0 5.2 22.3L3.6 28.4l6.3-1.6A12.5 12.5 0 1 0 16 3.5z"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* Teléfono */}
          <path
            transform="translate(9.2 9.2) scale(0.57)"
            fill="#fff"
            d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
          />
        </svg>
      </span>
    </a>
  )
}
