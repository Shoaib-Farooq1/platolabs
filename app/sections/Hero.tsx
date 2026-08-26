import Image from 'next/image'
import { Reveal } from '../components/Reveal'

export function Hero() {
  return (
    <section className="section hero" id="top">
      <div className="shell">
        <div className="hero-copy">
          <Reveal>
            <span className="eyebrow">Meet PL1</span>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="display hero-h1">Movement you can measure</h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="lede">
              PL1 is a wearable sensor system that turns movement into objective data, live,
              wherever the work happens.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div>
              <div className="hero-cta">
                <a href="#waitlist" className="btn btn-primary">
                  Join the waitlist
                </a>
                <a href="#how-it-works" className="btn btn-ghost">
                  See how it works
                </a>
              </div>
              <p className="hero-note">In development. Early access for clinics and researchers.</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={32}>
          <div className="hero-stage">
            <Image
              src="/renders/pl1-angle.png"
              alt="A PL1 sensor unit, a compact matt black housing with a teal indicator ring and a USB-C port."
              width={1263}
              height={1022}
              sizes="(max-width: 60rem) 80vw, 34rem"
              className="float"
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
