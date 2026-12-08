import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../data/portfolio.js'

// Barra de navegación. En celular los links se esconden detrás del botón de hamburguesa.

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)

  // Mientras el menú está abierto: se cierra con Escape, con un clic afuera
  // o si la pantalla crece a tamaño de computadora
  useEffect(() => {
    if (!open) return

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClickOutside)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClickOutside)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <nav ref={navRef} className={open ? 'open' : undefined}>
      <div className="wrap">
        <strong className="logo">
          karlo<span>.</span>dev
        </strong>

        <button
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="links" id="menu">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
