import { profile } from '../data/portfolio.js'

export default function Hero() {
  return (
    <header className="band hero">
      <div className="wrap">
        <div className="txt">
          <h1>
            Hola, soy {profile.firstName} <em>{profile.lastName}</em>
          </h1>
          <p className="role">
            Desarrollador web <strong>full stack</strong>. {profile.pitch}
          </p>
          <div className="btns">
            <a className="btn primary" href="#proyectos">Ver mis proyectos</a>
            <a className="btn" href="#contacto">Escríbeme</a>
          </div>
          <div className="meta">
            <span>{profile.location}</span>
            <span className="on">{profile.available}</span>
          </div>
        </div>

        <div className="photo">
          <div className="pola">
            <div className="tape" />
            <img src={profile.photo} alt={`Foto de ${profile.fullName}`} width="744" height="744" />
            <p>ese soy yo :)</p>
          </div>
          <div className="note hand">
            {profile.age} años, soy de Cancún
            <svg width="60" height="40" viewBox="0 0 60 40" aria-hidden="true">
              <path d="M50 4 C40 18 26 28 8 32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M8 32 l10 -8 M8 32 l12 3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* El mar del Caribe al fondo */}
      <div className="sea" aria-hidden="true">
        <svg viewBox="0 0 1440 300" preserveAspectRatio="none">
          <defs>
            <linearGradient id="sea-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--sea2)" />
              <stop offset="1" stopColor="var(--sea)" />
            </linearGradient>
          </defs>
          <path
            className="wave"
            d="M-60 120 C120 90 260 150 440 118 S760 80 940 116 S1260 150 1500 104 V300 H-60Z"
            fill="var(--sea2)"
            opacity=".45"
          />
          <path d="M0 160 C180 135 330 185 520 158 S860 125 1040 160 S1300 180 1440 150 V300 H0Z" fill="url(#sea-gradient)" />
          <path d="M0 230 C200 212 380 248 600 228 S980 205 1180 232 S1360 240 1440 226 V300 H0Z" fill="var(--sea)" />
          <path d="M0 270 C260 258 480 282 760 268 S1200 256 1440 270 V300 H0Z" fill="var(--sand)" />
        </svg>
      </div>
    </header>
  )
}
