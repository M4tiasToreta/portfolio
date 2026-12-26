import { useMemo, useState } from 'react'
import Icon from './Icon.jsx'
import { categories, projects } from '../data/projects.js'
import { profile } from '../data/profile.js'

function ProjectCard({ p }) {
  return (
    <article className={`card${p.featured ? ' card--featured' : ''}`}>
      <div className="card__top">
        <span className={`tag tag--${p.category}`}>{categories.find((c) => c.key === p.category)?.label}</span>
        <span className="card__meta mono">
          {p.status} · {p.year}
        </span>
      </div>
      <h3 className="card__title">{p.title}</h3>
      <p className="card__summary">{p.summary}</p>
      {p.highlights && (
        <ul className="card__highlights">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <ul className="chips chips--sm">
        {p.stack.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {p.links && (
        <div className="card__links">
          {p.links.repo && (
            <a href={p.links.repo} target="_blank" rel="noreferrer">
              <Icon name="github" size={16} /> Code
            </a>
          )}
          {p.links.demo && (
            <a href={p.links.demo} target="_blank" rel="noreferrer">
              <Icon name="external" size={16} /> Live
            </a>
          )}
        </div>
      )}
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const list = useMemo(
    () => (filter === 'all' ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  )

  return (
    <section id="projects" className="section" aria-labelledby="proj-title">
      <header className="section__head" data-reveal>
        <p className="kicker mono">03 · projects</p>
        <h2 id="proj-title">Things I've built</h2>
        <p className="section__lead">From enterprise AI to an MCP server I use in my electrical engineering work.</p>
      </header>

      <div className="filters" role="group" aria-label="Filter projects by area">
        {categories.map((c) => {
          const count = c.key === 'all' ? projects.length : projects.filter((p) => p.category === c.key).length
          if (!count) return null
          return (
            <button
              key={c.key}
              type="button"
              className="filter"
              aria-pressed={filter === c.key}
              onClick={() => setFilter(c.key)}
            >
              {c.label} <span className="filter__count">{count}</span>
            </button>
          )
        })}
      </div>

      <div className="cards" aria-live="polite">
        {list.map((p) => (
          <ProjectCard key={p.title} p={p} />
        ))}
        <a className="card card--more" href={profile.links.github} target="_blank" rel="noreferrer">
          <Icon name="github" size={28} />
          <span>More on GitHub</span>
          <Icon name="arrow" size={18} />
        </a>
      </div>
    </section>
  )
}
