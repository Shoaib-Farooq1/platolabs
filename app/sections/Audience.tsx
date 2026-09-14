import { Reveal } from '../components/Reveal'

const GROUPS = [
  {
    eyebrow: 'For clinicians',
    title: 'Physiotherapy & clinics',
    points: [
      'Range of motion tracked across a course of treatment',
      'Technique recorded, not just attendance',
      'Progress conversations grounded in data',
    ],
  },
  {
    eyebrow: 'For patients',
    title: 'Recovery & performance',
    points: [
      'Confirm each repetition is performed correctly',
      'Watch range of motion improve week to week',
      'Return to daily activity or sport on evidence, not guesswork',
    ],
  },
]

export function Audience() {
  return (
    <section className="section band-warm hairline" id="who-its-for">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">Who it&apos;s for</span>
            <h2 className="section-head">Clinicians and their patients</h2>
          </div>
        </Reveal>

        <div className="audience-grid">
          {GROUPS.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <article className="card audience-card">
                <span className="eyebrow">{g.eyebrow}</span>
                <h3>{g.title}</h3>
                <ul>
                  {g.points.map(p => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
