import SideNav from './components/SideNav.jsx'
import { sections } from './data/sections.js'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import { useScrollSpy } from './hooks/useScrollSpy.js'
import { useReveal } from './hooks/useReveal.js'

const ids = sections.map((s) => s.id)

export default function App() {
  const active = useScrollSpy(ids)
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="bg" aria-hidden="true" />
      <SideNav active={active} />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
