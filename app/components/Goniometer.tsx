'use client'

import { useCallback, useId, useRef, useState } from 'react'

/** Geometry of the SVG dial, in viewBox units. */
const VB = { w: 460, h: 300 }
const PIVOT = { x: 234, y: 258 }
const RAY = 196
const ARC = 96

/** Each limb can be measured from full extension up to its own ceiling. */
const LIMBS = {
  healthy: { label: 'Healthy limb', ceiling: 104 },
  injured: { label: 'Injured limb', ceiling: 74 },
} as const

type Limb = keyof typeof LIMBS

/** The healthy limb's range, which the injured one is compared against. */
const BENCHMARK = LIMBS.healthy.ceiling
/** Below this share of the healthy limb, the app flags a real deficit. */
const THRESHOLD = 90
/** How far past the ceiling the handle may be pushed before it stops dead. */
const OVERPULL = 35

const rad = (deg: number) => (deg * Math.PI) / 180
const pointOnRay = (deg: number, r: number) => ({
  x: PIVOT.x + r * Math.cos(rad(deg)),
  y: PIVOT.y - r * Math.sin(rad(deg)),
})
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))

function arcPath(deg: number, r: number) {
  const from = pointOnRay(0, r)
  const to = pointOnRay(deg, r)
  return `M ${from.x} ${from.y} A ${r} ${r} 0 ${deg > 180 ? 1 : 0} 0 ${to.x} ${to.y}`
}

/**
 * A working goniometer. Pick a limb and drag the arm: it drops freely to full
 * extension, but coming up it stops at that limb's available range and resists
 * being pushed further. That gap is the deficit PL1 is there to measure.
 */
export function Goniometer() {
  const [limb, setLimb] = useState<Limb>('injured')
  // What the pointer is asking for; the limb decides how much of it to give.
  const [pull, setPull] = useState<number>(LIMBS.injured.ceiling)
  const stageRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const labelId = useId()

  const { ceiling } = LIMBS[limb]

  // Past the ceiling the arm barely moves, and the rest becomes resistance.
  const over = Math.max(0, pull - ceiling)
  const angle = over > 0 ? ceiling + Math.min(6, over * 0.12) : pull
  const resist = clamp(over / OVERPULL, 0, 1)
  const atEnd = resist > 0.02

  const lsi = Math.round((angle / BENCHMARK) * 100)
  const pass = lsi >= THRESHOLD
  const deficit = Math.max(0, BENCHMARK - angle)

  const commit = useCallback(
    (next: number) => setPull(clamp(next, 0, ceiling + OVERPULL)),
    [ceiling],
  )

  // Held arrow keys fire faster than React re-renders, so step from the live
  // value rather than the one captured in this render's closure.
  const nudge = useCallback(
    (delta: number) => setPull(p => clamp(p + delta, 0, ceiling + OVERPULL)),
    [ceiling],
  )

  const chooseLimb = (next: Limb) => {
    setLimb(next)
    setPull(LIMBS[next].ceiling)
  }

  const setFromPointer = useCallback(
    (clientX: number, clientY: number) => {
      const el = stageRef.current
      if (!el) return
      const r = el.getBoundingClientRect()
      // Map client pixels into viewBox units.
      const x = ((clientX - r.left) / r.width) * VB.w
      const y = ((clientY - r.top) / r.height) * VB.h
      const deg = (Math.atan2(PIVOT.y - y, x - PIVOT.x) * 180) / Math.PI
      commit(deg)
    },
    [commit],
  )

  const onPointerDown = (e: React.PointerEvent) => {
    dragging.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    setFromPointer(e.clientX, e.clientY)
  }

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return
    setFromPointer(e.clientX, e.clientY)
  }

  const onPointerUp = (e: React.PointerEvent) => {
    dragging.current = false
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 1
    const map: Record<string, number> = {
      ArrowRight: step,
      ArrowUp: step,
      ArrowLeft: -step,
      ArrowDown: -step,
    }
    if (e.key in map) {
      e.preventDefault()
      nudge(map[e.key])
    } else if (e.key === 'Home') {
      e.preventDefault()
      commit(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      commit(ceiling)
    }
  }

  const tip = pointOnRay(angle, RAY)
  const refTip = pointOnRay(BENCHMARK, RAY)
  const stopInner = pointOnRay(ceiling, ARC + 6)
  const stopOuter = pointOnRay(ceiling, ARC + 34)
  const armColour = atEnd ? 'var(--signal)' : pass ? 'var(--teal)' : 'var(--signal)'

  return (
    <div className="gonio">
      <div
        className="gonio-stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <svg viewBox={`0 0 ${VB.w} ${VB.h}`} role="img" aria-labelledby={labelId}>
          {/* One interpolated string: multiple text children would split the node
              and trip hydration. */}
          <title id={labelId}>
            {`Goniometer showing ${angle.toFixed(1)} degrees on the ${LIMBS[limb].label.toLowerCase()}, which reaches ${ceiling} degrees. That is ${lsi} percent of the healthy limb's ${BENCHMARK} degrees.`}
          </title>

          {/* degree ticks every 15° */}
          {Array.from({ length: 11 }, (_, i) => i * 15).map(t => {
            const a = pointOnRay(t, ARC + 14)
            const b = pointOnRay(t, ARC + (t % 45 === 0 ? 26 : 20))
            return (
              <line
                key={t}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="var(--line)"
                strokeWidth={t % 45 === 0 ? 1.5 : 1}
              />
            )
          })}

          {/* benchmark limb */}
          <line
            x1={PIVOT.x}
            y1={PIVOT.y}
            x2={refTip.x}
            y2={refTip.y}
            stroke="var(--ink-faint)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
          <text
            x={refTip.x - 6}
            y={refTip.y - 12}
            textAnchor="end"
            fontSize="12"
            fill="var(--ink-mute)"
          >
            Healthy limb {BENCHMARK}°
          </text>

          {/* baseline */}
          <line
            x1={PIVOT.x}
            y1={PIVOT.y}
            x2={PIVOT.x + RAY}
            y2={PIVOT.y}
            stroke="var(--ink-faint)"
            strokeWidth="2"
          />

          {/* hard stop at this limb's available range */}
          <line
            x1={stopInner.x}
            y1={stopInner.y}
            x2={stopOuter.x}
            y2={stopOuter.y}
            stroke={pass ? 'var(--teal)' : 'var(--signal)'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* swept angle */}
          <path
            d={arcPath(angle, ARC)}
            fill="none"
            stroke={pass ? 'var(--teal)' : 'var(--signal)'}
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* the moving arm */}
          <line
            x1={PIVOT.x}
            y1={PIVOT.y}
            x2={tip.x}
            y2={tip.y}
            stroke="var(--ink)"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* resistance marks, growing as the arm is pushed past its range */}
          {atEnd
            ? [-16, 0, 16].map((off, i) => {
                const a = pointOnRay(angle + off, RAY - 34)
                const b = pointOnRay(angle + off, RAY - 34 + 10 + 8 * resist)
                return (
                  <line
                    key={i}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="var(--signal)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    opacity={resist}
                  />
                )
              })
            : null}

          <circle cx={PIVOT.x} cy={PIVOT.y} r="7" fill="var(--ink)" />

          <g
            className="gonio-handle"
            role="slider"
            tabIndex={0}
            aria-label={`${LIMBS[limb].label} joint angle in degrees`}
            aria-valuemin={0}
            aria-valuemax={ceiling}
            aria-valuenow={Math.round(angle)}
            aria-valuetext={
              atEnd
                ? `${angle.toFixed(1)} degrees, end of available range`
                : `${angle.toFixed(1)} degrees, ${lsi} percent of the healthy limb`
            }
            onKeyDown={onKeyDown}
          >
            <circle
              cx={tip.x}
              cy={tip.y}
              r="15"
              fill="#fff"
              stroke={armColour}
              strokeWidth={atEnd ? 3.5 : 2.5}
            />
            <circle cx={tip.x} cy={tip.y} r="5" fill={armColour} />
          </g>
        </svg>

        {atEnd ? <span className="gonio-endstop">End of available range</span> : null}
      </div>

      <div className="gonio-readout" data-pass={pass}>
        <p className="gonio-value">{angle.toFixed(1)}°</p>
        <p style={{ color: 'var(--ink-mute)', fontSize: '0.8125rem' }}>Measured range of motion</p>

        <p className="gonio-lsi" style={{ marginBlockStart: '1.25rem' }}>
          {lsi}%{' '}
          <span style={{ fontSize: '0.875rem', color: 'var(--ink-mute)' }}>of the healthy limb</span>
        </p>

        <span className="gonio-verdict">
          {pass ? 'Close enough to count as matched' : `${deficit.toFixed(0)}° short of the healthy limb`}
        </span>

        <div className="gonio-presets" role="group" aria-label="Which limb to measure">
          {(Object.keys(LIMBS) as Limb[]).map(key => (
            <button
              key={key}
              type="button"
              className="gonio-preset"
              data-active={limb === key}
              aria-pressed={limb === key}
              onClick={() => chooseLimb(key)}
            >
              {LIMBS[key].label}
            </button>
          ))}
        </div>

        <p className="gonio-meta">
          The {LIMBS[limb].label.toLowerCase()} straightens fully but only comes up to {ceiling}°.
          The healthy limb reaches {BENCHMARK}°. Clinics generally treat anything under{' '}
          {THRESHOLD}% of the healthy side as a real deficit rather than normal variation between
          repetitions.
        </p>
      </div>
    </div>
  )
}
