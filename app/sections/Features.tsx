import Image from 'next/image'
import { Reveal } from '../components/Reveal'

const FEATURES = [
  { tag: 'IMU', title: 'Inertial sensing', body: 'Orientation and motion captured continuously. No cameras, no line of sight.' },
  { tag: 'ML', title: 'Form analysis', body: 'Joint angle, repetitions and limb symmetry read as the movement happens.' },
  { tag: 'BLE', title: 'Bluetooth Low Energy', body: 'Pairs straight to the clinician app and streams live.' },
  { tag: 'LOG', title: 'Session history', body: 'Every session stored against the patient record for review.' },
]

export function Features() {
  return (
    <section className="section hairline" id="hardware">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">The hardware</span>
            <h2 className="section-head">What is inside PL1</h2>
          </div>
        </Reveal>

        <div className="split">
          <Reveal>
            <div className="hero-stage" style={{ marginBlockStart: 0 }}>
              <Image
                src="/renders/pl1-front.png"
                alt="Front view of the PL1 sensor showing the teal status ring on the matt-black housing."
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
