import { IpadFrame, type DemoStep } from '../components/IpadFrame'
import { Reveal } from '../components/Reveal'

/* Keyed to the cut points in /public/demo/app-demo.mp4 (0.6x speed, hard cuts).
   Re-cut the clip and these values move with it. */
const STEPS: DemoStep[] = [
  { at: 0, label: 'Select a patient and their prescribed exercises' },
  { at: 2.0, label: 'Sensor placement, three session modes, and past readings' },
  { at: 4.83, label: 'Bicep curl trend: symmetry and range across sessions' },
  { at: 8.0, label: 'Leg extension, set up the same way' },
  { at: 11.33, label: 'Leg extension trend: watching the deficit close' },
  { at: 14.83, label: 'Add a new referral for an ACL tear' },
]

export function AppDemo() {
  return (
    <section className="section band-warm hairline" id="app">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">The clinician app</span>
            <h2 className="section-head">See it in action</h2>
            <p className="lede">
              Select a patient&apos;s profile, run a session, read the trend, and add the next referral.
              All on the iPad already in the room.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={32}>
          <IpadFrame
            src="app-demo"
            steps={STEPS}
            label="The PlatoLabs clinician app: patient list, session setup, trend charts and adding a patient"
          />
        </Reveal>
      </div>
    </section>
  )
}
