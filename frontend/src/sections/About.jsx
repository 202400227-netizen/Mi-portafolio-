import { about } from '../data/portfolio.js'

export default function About() {
  return (
    <section className="band about" id="sobre-mi">
      <div className="wrap">
        {/* Fila 1: título y foto | texto y datos */}
        <div>
          <h2>Un poco sobre mí</h2>
          <span className="hand">en corto: me gusta que las cosas funcionen</span>

          <figure className="pola trip">
            <div className="tape" />
            <img src={about.photo.src} alt="Karlo sentado en una silla gigante frente al mar en Xcaret" loading="lazy" />
          </figure>
        </div>

        <div>
          {about.paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
          <div className="facts">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <b>{fact.value}</b>
                <span>{fact.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Fila 2: lo que me gusta */}
        <div className="likes">
          <h3>Lo que me gusta</h3>
          {about.likes.map((like) => (
            <div key={like.title} className="sticker">
              <b>{like.title}</b>
              <p>{like.text}</p>
            </div>
          ))}
        </div>

        {/* Fila 3: lo que busco | cómo trabajo */}
        <div className="seek">
          <h3 className="hand">lo que busco</h3>
          <ul>
            {about.lookingFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="ways">
          <h3>Cómo trabajo</h3>
          {about.workStyle.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
