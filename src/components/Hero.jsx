import Icon from './Icon.jsx'
import AgentTerminal from './AgentTerminal.jsx'
import { profile, stats } from '../data/profile.js'

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="eyebrow mono">
            <span className="pulse" aria-hidden="true" /> {profile.role}
          </p>
          <h1 id="hero-title">
            Hi, I'm {profile.firstName}<span className="accent">.</span>
          </h1>
          <p className="hero__lead">{profile.tagline}</p>

          <ul className="hero__meta">
            <li>
              <Icon name="pin" size={16} /> {profile.location}
            </li>
            <li>
              <Icon name="globe" size={16} /> {profile.citizenship}
            </li>
          </ul>

          <div className="hero__ctas">
            <a className="btn btn--primary" href="#projects">
              See my work <Icon name="arrow" size={18} />
            </a>
            <a className="btn btn--ghost" href={profile.cv[0].href} download>
              <Icon name="download" size={18} /> Download CV
            </a>
            <span className="hero__social">
              <a className="icon-btn" href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <Icon name="github" />
              </a>
              <a className="icon-btn" href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
            </span>
          </div>
        </div>

        <AgentTerminal />
      </div>

      <dl className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
