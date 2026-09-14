import Image from 'next/image'
import { Reveal } from '../components/Reveal'

const FEATURES = [
  {
    tag: 'Motion',
    title: 'Movement sensing',
    body: 'Orientation and movement captured continuously. No cameras and no line of sight required.',
  },
  {
    tag: 'Analysis',
    title: 'Form analysis',
    body: 'Joint angle, repetitions and left against right symmetry read as the movement happens.',
  },
  {
    tag: 'Wireless',
    title: 'Bluetooth',
    body: 'Pairs straight to the clinician app and streams live.',
  },
  {
    tag: 'History',
    title: 'Session records',
    body: 'Every session stored against the patient record for review.',
  },
]

export function Features() {
  return (
    <section className="section hairline" id="hardware">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">The hardware</span>
            <h2 className="section-head">What&apos;s included</h2>
            <p className="lede">
              Sensor units worn on both limbs at once, streaming to the clinician app. We&apos;re
              actively expanding what PL1 measures.
            </p>
          </div>
        </Reveal>

        <div className="split">
          <Reveal>
            <div className="hero-stage" style={{ marginBlockStart: 0 }}>
              <Image
                src="/renders/pl1-front.png"
                alt="Front view of the PL1 sensor showing the teal status ring on the matt black housing."
                width={824}
                height={1076}
                sizes="(max-width: 60rem) 70vw, 22rem"
                style={{ maxInlineSize: '20rem' }}
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="feature-list">
              {FEATURES.map(f => (
                <div className="feature-row" key={f.tag}>
                  <span className="feature-tag">{f.tag}</span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
