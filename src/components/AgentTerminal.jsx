import { useEffect, useState } from 'react'

// A looping, illustrative run of an AI SDLC harness: the hero's "show, don't tell".
const lines = [
  { kind: 'cmd', text: 'harness run --ticket FEAT-142' },
  { kind: 'step', stage: 'refine', text: 'acceptance criteria drafted' },
  { kind: 'step', stage: 'develop', text: '6 files changed' },
  { kind: 'step', stage: 'test', text: '24 tests generated · passing' },
  { kind: 'step', stage: 'review', text: '2 suggestions applied' },
  { kind: 'done', text: 'ready for human review' },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function AgentTerminal() {
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? lines.length : 1))

  useEffect(() => {
    if (prefersReducedMotion()) return
    const delay = shown >= lines.length ? 3200 : 750
    const t = setTimeout(() => setShown((n) => (n >= lines.length ? 1 : n + 1)), delay)
    return () => clearTimeout(t)
  }, [shown])

  return (
    <figure className="terminal" aria-label="Illustration: an AI harness taking a ticket through refine, develop, test and review">
      <div className="terminal__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>sdlc-harness</em>
      </div>
      <ol className="terminal__body" aria-hidden="true">
        {lines.slice(0, shown).map((l, i) => (
          <li key={i} className={`t-line t-${l.kind}`}>
            {l.kind === 'cmd' && (
              <>
                <span className="t-prompt">$</span> {l.text}
              </>
            )}
            {l.kind === 'step' && (
              <>
                <span className="t-ok">✓</span> <span className="t-stage">{l.stage}</span> {l.text}
              </>
            )}
            {l.kind === 'done' && (
              <>
                <span className="t-arrow">→</span> {l.text}
                <span className="t-caret" />
              </>
            )}
          </li>
        ))}
      </ol>
      <div className="terminal__pipeline" aria-hidden="true">
        {['refine', 'develop', 'test', 'review'].map((s, i) => (
          <span key={s} className={shown > i + 1 ? 'is-done' : shown === i + 1 ? 'is-running' : ''}>
            {s}
          </span>
        ))}
      </div>
    </figure>
  )
}
