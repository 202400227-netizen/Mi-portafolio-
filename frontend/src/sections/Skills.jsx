import { skills, aiUses } from '../data/portfolio.js'

export default function Skills() {
  return (
    <section className="band skills" id="stack">
      <div className="wrap">
        <div className="head">
          <h2>Con qué trabajo</h2>
          <p>Las herramientas que uso en mis proyectos y las que voy sumando.</p>
        </div>

        <div className="stack">
          {skills.map((group) => (
            <div key={group.group}>
              <h3>{group.group}</h3>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    {skill.name}
                    {skill.isNew && <span className="new">¡nuevo!</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="ai">
          <div>
            <h3>Cómo uso la IA</h3>
            <p className="hand">como un compañero más, no como atajo</p>
          </div>
          <ol>
            {aiUses.map((use) => (
              <li key={use.title}>
                <b>{use.title}</b>
                {use.text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
