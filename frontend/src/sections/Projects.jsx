import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/portfolio.js'

export default function Projects() {
  return (
    <section className="band" id="proyectos">
      <div className="wrap">
        <div className="head">
          <h2>Proyectos</h2>
          <p>
            Trabajos freelance para clientes reales, hechos de principio a fin. Dale clic a una captura para verla
            completa.
          </p>
        </div>
        <div className="projects">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <p className="small">Con gusto te muestro los dos sistemas funcionando en una entrevista.</p>
      </div>
    </section>
  )
}
