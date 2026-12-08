// Funciones para hablar con el backend de Python.
// En desarrollo, Vite manda /api al puerto 8000 (ver vite.config.js).
// Cuando lo publiquemos, VITE_API_URL tendrá la dirección real del backend.

const BASE_URL = import.meta.env.VITE_API_URL ?? ''

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })

  if (!res.ok) {
    // Guardamos el código y el detalle para que el formulario sepa qué campo falló
    const body = await res.json().catch(() => null)
    const error = new Error(`El servidor respondió ${res.status} en ${path}`)
    error.status = res.status
    error.details = body?.detail
    throw error
  }
  return res.json()
}

// La usa el formulario de contacto (components/ContactForm.jsx)
export function sendContact(data) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
