import { useState } from 'react'
import Icon from './Icon.jsx'
import { profile } from '../data/profile.js'

const year = new Date().getFullYear()

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact__card" data-reveal>
        <p className="kicker mono">04 · contact</p>
        <h2 id="contact-title">Let's build something useful with AI.</h2>
        <p className="section__lead">
          Want to talk about AI engineering, MCP and RAG, or where AI meets energy? My inbox is open.
        </p>
        <div className="contact__actions">
          <a className="btn btn--primary" href={`mailto:${profile.email}`}>
            <Icon name="mail" size={18} /> {profile.email}
          </a>
          <button type="button" className="btn btn--ghost" onClick={copy} aria-live="polite">
            <Icon name={copied ? 'check' : 'copy'} size={18} /> {copied ? 'Copied' : 'Copy email'}
          </button>
        </div>
        <div className="contact__links">
          <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
            <Icon name="linkedin" size={18} /> LinkedIn
          </a>
          <a href={profile.links.github} target="_blank" rel="noreferrer">
            <Icon name="github" size={18} /> GitHub
          </a>
          {profile.cv.map((c) => (
            <a key={c.href} href={c.href} download>
              <Icon name="download" size={18} /> {c.label}
            </a>
          ))}
        </div>
      </div>
      <footer className="footer mono">
        © {year} {profile.name} · Built with React
      </footer>
    </section>
  )
}
