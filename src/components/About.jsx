import { pillars, skills } from '../data/profile.js'

// Three overlapping circles: the positioning in one picture.
function Venn() {
  return (
    <svg className="venn" viewBox="0 0 320 300" role="img" aria-labelledby="venn-title">
      <title id="venn-title">Software, AI and Electrical Engineering overlap; that intersection is where I build.</title>
      <circle className="venn__c venn__c--sw" cx="112" cy="108" r="82" />
      <circle className="venn__c venn__c--ai" cx="208" cy="108" r="82" />
      <circle className="venn__c venn__c--ee" cx="160" cy="190" r="82" />
      <text x="82" y="92" className="venn__label">Software</text>
      <text x="238" y="92" className="venn__label">AI</text>
      <text x="160" y="240" className="venn__label">Electrical</text>
      <circle cx="160" cy="137" r="5" className="venn__dot" />
      <text x="160" y="160" className="venn__core mono">you are here</text>
    </svg>
  )
}

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <header className="section__head" data-reveal>
        <p className="kicker mono">01 · about</p>
        <h2 id="about-title">Where software, AI and energy meet</h2>
        <p className="section__lead">
          I spend my days making LLMs dependable inside real products. In parallel I'm finishing Electrical Engineering at UTFPR. I want to build what sits in the overlap.
        </p>
      </header>

      <div className="about__grid">
        <div className="about__venn" data-reveal>
          <Venn />
        </div>
        <ul className="pillars">
          {pillars.map((p) => (
            <li key={p.key} className={`pillar pillar--${p.key}`} data-reveal>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="skills" data-reveal>
        {skills.map((g) => (
          <div key={g.group} className="skills__group">
            <h3 className="mono">{g.group}</h3>
            <ul className="chips">
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
