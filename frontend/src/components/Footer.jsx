import { profile } from '../data/portfolio.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer>
      <span>{profile.fullName} · Desarrollador web</span>
      <span>Hecho a mano en Cancún, {year}</span>
    </footer>
  )
}
