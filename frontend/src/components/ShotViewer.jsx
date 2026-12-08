import { useEffect, useRef } from 'react'

// Visor de capturas: muestra la imagen en grande encima de la página,
// sin salir del portafolio. Se cierra con la X, con la tecla Esc
// o tocando lo oscuro de afuera.
// Usa <dialog>, que ya trae el fondo oscuro y mantiene el foco adentro.
// Quien manda es "open": para cerrar siempre llamamos a onClose().

export default function ShotViewer({ open, shot, title, onClose }) {
  const dialogRef = useRef(null)
  // Si la captura se llama igual que el proyecto, no lo repetimos
  const caption = shot.label === title ? title : `${title} · ${shot.label}`

  // Abre o cierra el <dialog> cuando cambia "open"
  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // Esc: en vez de dejar que el navegador lo cierre solo, avisamos a React
  const handleCancel = (e) => {
    e.preventDefault()
    onClose()
  }

  // Si el clic cayó en el fondo (fuera de la ventana), cerramos
  const handleClick = (e) => {
    if (e.target === dialogRef.current) onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      className="viewer"
      aria-label={caption}
      onCancel={handleCancel}
      onClose={onClose}
      onClick={handleClick}
    >
      <div className="bar">
        <i />
        <i />
        <i />
        <span className="viewer-title">{caption}</span>
        <button type="button" className="viewer-close" aria-label="Cerrar captura" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      <div className="viewer-body" style={{ background: shot.bg }}>
        <img src={shot.src} alt={caption} />
      </div>
    </dialog>
  )
}
