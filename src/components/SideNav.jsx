import Icon from './Icon.jsx'
import { sections } from '../data/sections.js'

// Floating pill nav, carried over from the first version of this portfolio.
// Desktop: vertical on the left. Mobile: horizontal at the bottom, within thumb reach.

export default function SideNav({ active }) {
  return (
    <nav className="sidenav" aria-label="Sections">
      <a className="sidenav__mono" href="#home" aria-label="Back to top">
        MT
      </a>
      <ul>
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className={active === s.id ? 'is-active' : undefined}
              aria-current={active === s.id ? 'true' : undefined}
              aria-label={s.label}
            >
              <Icon name={s.icon} />
              <span className="sidenav__tip">{s.label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
