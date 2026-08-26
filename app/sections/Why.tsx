import { Reveal } from '../components/Reveal'

export function Why() {
  return (
    <section className="section band-warm hairline" id="technology">
      <div className="shell">
        <Reveal>
          <div className="center-block" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">The problem</span>
            <h2 className="section-head">Most movement goes unmeasured</h2>
            <p className="lede">
              Between sessions, technique is invisible. Progress gets described from memory
              instead of recorded — so drift goes unnoticed until it matters.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="strapline">Objective measurement, not recall</p>
        </Reveal>
      </div>
    </section>
  )
}
