'use client'

import { useCallback, useRef, useState } from 'react'
import { MediaPlaceholder } from './MediaFrame'

export type DemoStep = {
  /** Seconds into the clip where this step begins. */
  at: number
  label: string
}

type IpadFrameProps = {
  /** Basename inside /public/demo, without extension. Omit while awaiting the clip. */
  src?: string
  /** Set once a matching .webm sits alongside the .mp4. */
  webm?: boolean
  /** Screen aspect, as `w / h`. The clinician app is used in portrait. */
  ratio?: string
  /** Captions keyed to the clip's timeline, so the walkthrough narrates itself. */
  steps?: DemoStep[]
  label: string
}

/**
 * A CSS iPad bezel. `ratio` matches the screen to the recording so the footage
 * fills it exactly rather than letterboxing. When `steps` are given, the caption
 * under the device tracks playback and the dots seek.
 */
export function IpadFrame({
  src,
  webm,
  ratio = '820 / 1150',
  steps,
  label,
}: IpadFrameProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(0)

  const onTimeUpdate = useCallback(() => {
    const v = videoRef.current
    if (!v || !steps?.length) return
    let i = 0
    for (let s = 0; s < steps.length; s++) if (v.currentTime >= steps[s].at) i = s
    setActive(prev => (prev === i ? prev : i))
  }, [steps])

  const seek = (i: number) => {
    const v = videoRef.current
    if (!v || !steps) return
    v.currentTime = steps[i].at + 0.01
    setActive(i)
    v.play().catch(() => {})
  }

  return (
    <div className="ipad-wrap">
      <div className="ipad">
        <div className="ipad-screen" style={{ aspectRatio: ratio }}>
          {src ? (
            <video
              ref={videoRef}
              autoPlay
              muted
              loop
              playsInline
              aria-label={label}
              onTimeUpdate={onTimeUpdate}
            >
              {webm ? <source src={`/demo/${src}.webm`} type="video/webm" /> : null}
              <source src={`/demo/${src}.mp4`} type="video/mp4" />
            </video>
          ) : (
            <MediaPlaceholder dark slug={`/demo/${src ?? 'app-demo'}.mp4`} />
          )}
        </div>
      </div>

      {src && steps?.length ? (
        <div className="demo-steps">
          <p className="demo-step-label" key={active}>
            <span className="demo-step-num">{String(active + 1).padStart(2, '0')}</span>
            {steps[active].label}
          </p>
          <div className="demo-dots" role="tablist" aria-label="Walkthrough steps">
            {steps.map((s, i) => (
              <button
                key={s.at}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Step ${i + 1}: ${s.label}`}
                data-active={i === active}
                className="demo-dot"
                onClick={() => seek(i)}
              />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}
