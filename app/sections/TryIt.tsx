import { Goniometer } from '../components/Goniometer'
import { Reveal } from '../components/Reveal'

export function TryIt() {
  return (
    <section className="section band-warm hairline" id="try-it">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">Try it</span>
            <h2 className="section-head">Drag to measure</h2>
            <p className="lede">
              This is the reading PL1 takes, and the threshold it&apos;s measured against. Move the arm and
              watch a limb go from within range to a flagged deficit.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={30}>
          <Goniometer />
        </Reveal>

        <Reveal delay={0.16}>
          <p className="gonio-hint">Drag the handle, or focus it and use the arrow keys.</p>
        </Reveal>
      </div>
    </section>
  )
}
