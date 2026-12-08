import { education, languages, schedule } from '../data/portfolio.js'

export default function Education() {
  return (
    <section className="band edu" id="estudios">
      <div className="wrap">
        <div>
          <h2>Estudios</h2>
          <ol className="time">
            {education.map((item) => (
              <li key={item.title} className={item.current ? 'now' : undefined}>
                <small>{item.status}</small>
                <h3>{item.title}</h3>
                {item.school}
                {item.progress && (
                  <div className="prog" role="img" aria-label={`Avance aproximado: ${item.progress}%`}>
                    <i style={{ width: `${item.progress}%` }} />
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2>Idiomas</h2>
          <div className="lang">
            {languages.map((lang) => (
              <div key={lang.name}>
                <b>{lang.name}</b>
                <span>{lang.level}</span>
              </div>
            ))}
          </div>
          <div className="avail">
            <h3>Mi horario</h3>
            <p>{schedule}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
