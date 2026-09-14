import { Reveal } from '../components/Reveal'

export function Why() {
  return (
    <section className="section band-warm hairline" id="technology">
      <div className="shell">
        <Reveal>
          <div className="center-block" style={{ marginBlockEnd: 0 }}>
            <span className="eyebrow">The problem</span>
            <h2 className="section-head">Recorded, but not measured</h2>
            <p className="lede">
              Physiotherapy sessions get recorded in notes, but rarely benchmarked. Notes capture what was done, not how
              well it was done, and without an objective reading to compare against, changes in
              range and symmetry go unnoticed until they matter.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="strapline">Benchmarked, not just noted</p>
        </Reveal>
      </div>
    </section>
  )
}
