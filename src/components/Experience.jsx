import { certifications, education, experience, languages } from '../data/experience.js'

function Points({ items }) {
  return (
    <ul className="tl-item__points">
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  )
}

// Same timeline language as the CV: a rail with one node per role, the current one filled.
export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <header className="section__head" data-reveal>
        <p className="kicker mono">02 · experience</p>
        <h2 id="exp-title">Seven years across research and software, now focused on AI</h2>
      </header>

      <ol className="timeline">
        {experience.map((job) => (
          <li key={job.role + job.period} className={`tl-item${job.current ? ' is-current' : ''}`} data-reveal>
            <div className="tl-item__head">
              <h3>
                {job.role}
                {job.team && <span className="tl-item__team">{job.team}</span>}
              </h3>
              <span className="tl-item__period mono">{job.period}</span>
            </div>
            <p className="tl-item__org">{job.org}</p>
            {job.points && <Points items={job.points} />}
            {job.groups?.map((g) => (
              <div key={g.title}>
                <h4 className="tl-item__sub mono">{g.title}</h4>
                <Points items={g.points} />
              </div>
            ))}
            <ul className="chips chips--sm">
              {job.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="skills creds" data-reveal>
        <div className="skills__group">
          <h3 className="mono">Certifications</h3>
          {certifications.map((c) => (
            <div key={c.issuer} className="creds__item">
              <p>
                <strong>{c.issuer}</strong> <span className="creds__note">{c.date}</span>
              </p>
              <ul>
                {c.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <div className="skills__group">
            <h3 className="mono">Education</h3>
            <div className="creds__item">
              <p>
                <strong>{education.title}</strong> <span className="creds__note">{education.note}</span>
              </p>
              <p>{education.org}</p>
            </div>
          </div>
          <div className="skills__group">
            <h3 className="mono">Languages</h3>
            <ul className="chips">
              {languages.map((l) => (
                <li key={l.name}>
                  {l.name} · {l.level}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
