import { useState } from 'react'
import ContactForm from '../components/ContactForm.jsx'
import Footer from '../components/Footer.jsx'
import { profile } from '../data/portfolio.js'

function CopyButton({ text }) {
  const [label, setLabel] = useState('Copiar')

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setLabel('¡Copiado!')
    } catch {
      setLabel('Selecciona y copia')
    }
    setTimeout(() => setLabel('Copiar'), 1800)
  }

  return (
    <button type="button" className="copy" onClick={copy}>
      {label}
    </button>
  )
}

export default function Contact() {
  return (
    <section className="band contact" id="contacto">
      <div className="wrap">
        <div className="contact-info">
          <h2>¿Tienes un proyecto o una vacante? Platiquemos.</h2>
          <p>
            Déjame un mensaje aquí o escríbeme directo por correo o WhatsApp. Si buscas a alguien que se encargue
            del sistema completo, me interesa escucharte.
          </p>

          <div className="cards">
            <div>
              <small>Correo</small>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyButton text={profile.email} />
            </div>
            <div>
              <small>Teléfono / WhatsApp</small>
              <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noreferrer">
                {profile.phone}
              </a>
              <CopyButton text={profile.phone.replaceAll(' ', '')} />
            </div>
            <div>
              <small>Ubicación</small>
              <span className="place">{profile.location}</span>
              <small>Remoto o presencial · hora de Cancún</small>
            </div>
          </div>
        </div>

        {/* El formulario manda los mensajes al backend de Python (POST /api/contact) */}
        <ContactForm />

        <Footer />
      </div>
    </section>
  )
}
