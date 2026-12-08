import { useState } from 'react'
import ShotViewer from './ShotViewer.jsx'

// Tarjeta de un proyecto: una ventana de navegador con las capturas como pestañas,
// y abajo el título, la descripción y las etiquetas.

export default function ProjectCard({ project }) {
  const [current, setCurrent] = useState(0)
  const [viewing, setViewing] = useState(false)
  const shot = project.shots[current]
  const hasTabs = project.shots.length > 1

  return (
    <article className="proj">
      <div className="win">
        <div className="bar">
          <i />
          <i />
          <i />
          <div className="tabs">
            {hasTabs ? (
              project.shots.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  className={i === current ? 'tab on' : 'tab'}
                  aria-pressed={i === current}
                  onClick={() => setCurrent(i)}
                >
                  {s.label}
                </button>
              ))
            ) : (
              <span className="tab on">{shot.label}</span>
            )}
          </div>
        </div>

        {/* Al darle clic se abre la captura en grande, en la misma página */}
        <button
          type="button"
          className="shot"
          title="Ver captura completa"
          style={{ background: shot.bg }}
          onClick={() => setViewing(true)}
        >
          <img src={shot.src} alt={`${project.title}: ${shot.label}`} loading="lazy" />
        </button>
      </div>

      <ShotViewer
        open={viewing}
        shot={shot}
        title={project.title}
        onClose={() => setViewing(false)}
      />

      <small className="kind">{project.kind}</small>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul className="tags">
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </article>
  )
}
