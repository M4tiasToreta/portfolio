import { experience } from '../data/experience.js'

// Same timeline language as the CV: a rail with one node per role, the current one filled.
export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <header className="section__head" data-reveal>
        <p className="kicker mono">02 · experience</p>
        <h2 id="exp-title">Five years of shipping, now focused on AI</h2>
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
            <ul className="tl-item__points">
              {job.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <ul className="chips chips--sm">
              {job.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
