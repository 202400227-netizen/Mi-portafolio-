import { useState } from 'react'
import { sendContact } from '../services/api.js'

const emptyForm = { name: '', email: '', company: '', message: '', website: '' }

// Mensajes de error en español (FastAPI los manda en inglés)
const errorText = {
  name: 'Escribe tu nombre (mínimo 2 letras).',
  email: 'Revisa tu correo, parece que no es válido.',
  company: 'El nombre de la empresa es muy largo.',
  message: 'Cuéntame un poco más (mínimo 10 caracteres).',
}

// Las mismas reglas que el backend, para avisar antes de enviar
function validate(form) {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = errorText.name
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = errorText.email
  if (form.message.trim().length < 10) errors.message = errorText.message
  return errors
}

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [sentName, setSentName] = useState('')

  function update(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    // si el campo tenía error, lo quitamos mientras escribe
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  async function submit(e) {
    e.preventDefault()

    const found = validate(form)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      setStatus('idle')
      document.getElementById(`contact-${Object.keys(found)[0]}`)?.focus()
      return
    }

    setStatus('sending')
    try {
      await sendContact(form)
      setSentName(form.name.trim().split(' ')[0])
      setForm(emptyForm)
      setErrors({})
      setStatus('sent')
    } catch (err) {
      // 422 = FastAPI rechazó algún campo; lo marcamos en el formulario
      if (err.status === 422 && Array.isArray(err.details)) {
        const fromServer = {}
        for (const detail of err.details) {
          const field = detail.loc?.[detail.loc.length - 1]
          if (errorText[field]) fromServer[field] = errorText[field]
        }
        setErrors(fromServer)
      }
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form sent" role="status">
        <p className="hand">¡gracias, {sentName}!</p>
        <p>Ya me llegó tu mensaje. Te respondo pronto al correo que dejaste.</p>
        <button type="button" className="send ghost" onClick={() => setStatus('idle')}>
          Enviar otro mensaje
        </button>
      </div>
    )
  }

  const fieldProps = (name) => ({
    id: `contact-${name}`,
    name,
    value: form[name],
    onChange: update,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
  })

  const errorFor = (name) =>
    errors[name] && (
      <span className="err" id={`contact-${name}-error`}>
        {errors[name]}
      </span>
    )

  return (
    <form className="form" onSubmit={submit} noValidate>
      <h3>Déjame un mensaje</h3>

      <div className="field">
        <label htmlFor="contact-name">Nombre</label>
        <input {...fieldProps('name')} autoComplete="name" maxLength={80} />
        {errorFor('name')}
      </div>

      <div className="field">
        <label htmlFor="contact-email">Correo</label>
        <input {...fieldProps('email')} type="email" autoComplete="email" maxLength={120} />
        {errorFor('email')}
      </div>

      <div className="field">
        <label htmlFor="contact-company">
          Empresa <small>(opcional)</small>
        </label>
        <input {...fieldProps('company')} autoComplete="organization" maxLength={100} />
        {errorFor('company')}
      </div>

      <div className="field">
        <label htmlFor="contact-message">Mensaje</label>
        <textarea {...fieldProps('message')} rows={5} maxLength={2000} placeholder="Cuéntame de la vacante o del proyecto" />
        {errorFor('message')}
      </div>

      {/* Campo trampa para bots: las personas no lo ven */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="contact-website">No llenes este campo</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update} />
      </div>

      <div className="form-end">
        <button type="submit" className="send" disabled={status === 'sending'}>
          {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
        </button>
        {status === 'error' && (
          <p className="status-error" role="alert">
            {Object.keys(errors).length > 0
              ? 'Revisa los campos marcados.'
              : 'No se pudo enviar. Intenta otra vez o escríbeme por WhatsApp.'}
          </p>
        )}
      </div>
    </form>
  )
}
