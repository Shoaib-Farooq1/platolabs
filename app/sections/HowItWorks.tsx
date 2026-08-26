'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from '../components/Reveal'

const STEPS = [
  {
    n: 'Step 01',
    title: 'Wear the sensors',
    body: 'One on each limb, placed the same way every time. They pair over Bluetooth in seconds — no cameras, no markers.',
  },
  {
    n: 'Step 02',
    title: 'Move',
    body: 'Work through the exercise as normal. The IMU captures orientation continuously, through every repetition.',
  },
  {
    n: 'Step 03',
    title: 'See the form',
    body: 'Joint angle and left-against-right symmetry resolve live on screen, and are kept against the patient record.',
  },
]

export function HowItWorks() {
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const nodes = stepRefs.current.filter(Boolean) as HTMLElement[]
    if (!nodes.length) return

    const observer = new IntersectionObserver(
      entries => {
        // The step nearest the middle of the viewport wins.
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) {
          const i = nodes.indexOf(visible.target as HTMLElement)
          if (i >= 0) setActive(i)
        }
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: [0, 0.5, 1] },
    )

    nodes.forEach(n => observer.observe(n))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section hairline" id="how-it-works">
      <div className="shell">
        <Reveal>
          <div className="center-block">
            <span className="eyebrow">How PL1 works</span>
            <h2 className="section-head">Three steps, no setup</h2>
          </div>
        </Reveal>

        <div className="story">
          <div className="story-media">
            <span className="pulse-ring" aria-hidden="true" />
            <span className="pulse-ring" aria-hidden="true" />
            <span className="pulse-ring" aria-hidden="true" />
            <Image
              src="/renders/pl1-pair.png"
              alt="A pair of PL1 sensors, one for each limb."
              width={1557}
              height={1027}
              sizes="(max-width: 62rem) 85vw, 30rem"
            />
          </div>

          <div className="story-steps">
            {STEPS.map((step, i) => (
              <article
                key={step.n}
                className="story-step"
                data-active={i === active}
                ref={el => {
                  stepRefs.current[i] = el
                }}
              >
                <span className="story-rail" aria-hidden="true" />
                <div>
                  <span className="step-num">{step.n}</span>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
