import Image from 'next/image'
import { Reveal } from '../components/Reveal'

const TRENDS = [
  {
    src: '/screens/bicep-curls-trend.jpg',
    title: 'Bicep curls',
    note: 'Limb symmetry + range of motion',
    alt: 'Bicep curls trend screen: limb symmetry index over time, range of motion for left and right, and change since the first session.',
  },
  {
    src: '/screens/leg-extensions-trend.jpg',
    title: 'Leg extensions',
    note: 'Limb symmetry + range of motion',
    alt: 'Leg extensions trend screen: limb symmetry index over time, range of motion for left and right, and change since the first session.',
  },
]

export function Trends() {
  return (
    <section className="section hairline" id="trends">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">Across sessions</span>
            <h2 className="section-head">Progress you can plot</h2>
            <p className="lede">
              Every session stacks into a trend — limb symmetry against the 90% threshold, range of
              motion side by side, and the change since the first reading.
            </p>
          </div>
        </Reveal>

        <div className="trend-grid">
          {TRENDS.map((t, i) => (
            <Reveal key={t.src} delay={i * 0.08}>
              <figure className="media-frame trend-card">
                <div className="media-body">
                  <Image src={t.src} alt={t.alt} width={663} height={1264} sizes="(max-width: 44rem) 90vw, 22rem" />
                </div>
                <figcaption className="media-bar">
                  <span className="media-bar-title">{t.title}</span>
                  <span className="media-bar-note">{t.note}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
