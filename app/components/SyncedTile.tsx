'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M9 6.5v11a1 1 0 0 0 1.53.85l8.5-5.5a1 1 0 0 0 0-1.7l-8.5-5.5A1 1 0 0 0 9 6.5Z" />
    </svg>
  )
}

/** A rectangle of a source video, as fractions of its frame, plus its pixel size. */
export type Region = {
  x0: number
  y0: number
  x1: number
  y1: number
  w: number
  h: number
}

/**
 * Crop a video to a region with no letterboxing: the box takes the region's own
 * aspect and the video is scaled and shifted so the region fills it exactly.
 */
function crop(r: Region) {
  const fw = r.x1 - r.x0
  const fh = r.y1 - r.y0
  return {
    box: { aspectRatio: `${fw * r.w} / ${fh * r.h}` },
    media: {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: 'auto',
      transformOrigin: 'top left',
      transform: `scale(${1 / fw}) translate(${-r.x0 * 100}%, ${-r.y0 * 100}%)`,
    },
  }
}

type SyncedTileProps = {
  /** Wide shot of the movement, in /public/showcase. */
  main: string
  mainRegion: Region
  /** App screen recording, insetted over the main shot. */
  inset?: string
  insetRegion?: Region
  /**
   * Seconds to add to the main clip's time to get the inset's time. Positive
   * means the screen recording started earlier than the camera.
   */
  offset?: number
  title: string
  note?: string
}

/**
 * Two recordings of one take played as a single clip: the movement itself, with
 * the app's reading insetted over it. The inset is nudged back onto `offset`
 * continuously so the pair stays locked through every loop.
 *
 * Load the page with `?cal=1` to tune `offset` live — hover a tile and use the
 * left/right arrow keys; the value shows in the corner.
 */
export function SyncedTile({
  main,
  mainRegion,
  inset,
  insetRegion,
  offset = 0,
  title,
  note,
}: SyncedTileProps) {
  const mainRef = useRef<HTMLVideoElement>(null)
  const insetRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [liveOffset, setLiveOffset] = useState(offset)
  const hovering = useRef(false)

  // Read once on the client; the server snapshot is false so hydration matches.
  const calibrating = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get('cal') === '1',
    () => false,
  )

  const resync = useCallback(() => {
    const a = mainRef.current
    const b = insetRef.current
    if (!a || !b || !b.duration || Number.isNaN(b.duration)) return
    const want = (((a.currentTime + liveOffset) % b.duration) + b.duration) % b.duration
    if (Math.abs(b.currentTime - want) > 0.12) b.currentTime = want
  }, [liveOffset])

  const play = useCallback(() => {
    const a = mainRef.current
    if (!a) return
    resync()
    a.play()
      .then(() => setPlaying(true))
      .catch(() => {})
    insetRef.current?.play().catch(() => {})
  }, [resync])

  const pause = useCallback(() => {
    mainRef.current?.pause()
    insetRef.current?.pause()
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (playing) pause()
    else play()
  }, [playing, play, pause])

  // Calibration: arrow keys nudge the offset while the pointer is over the tile.
  useEffect(() => {
    if (!calibrating) return
    const onKey = (e: KeyboardEvent) => {
      if (!hovering.current) return
      const step = e.shiftKey ? 0.25 : 0.05
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        setLiveOffset(o => +(o + step).toFixed(2))
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        setLiveOffset(o => +(o - step).toFixed(2))
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [calibrating])

  const mainCrop = crop(mainRegion)
  const insetCrop = insetRegion ? crop(insetRegion) : null

  return (
    <figure className="media-frame">
      <div
        className="media-body synced"
        style={mainCrop.box}
        role="button"
        tabIndex={0}
        aria-label={`${playing ? 'Pause' : 'Play'} ${title}`}
        aria-pressed={playing}
        onMouseEnter={() => {
          hovering.current = true
          play()
        }}
        onMouseLeave={() => {
          hovering.current = false
          pause()
        }}
        onFocus={play}
        onBlur={pause}
        onClick={toggle}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            toggle()
          }
        }}
      >
        <video
          ref={mainRef}
          style={mainCrop.media}
          muted
          loop
          playsInline
          preload="metadata"
          onTimeUpdate={resync}
          onSeeked={resync}
        >
          <source src={`/showcase/${main}.mp4`} type="video/mp4" />
        </video>

        {inset && insetCrop ? (
          <span className="synced-inset" style={insetCrop.box}>
            <video ref={insetRef} style={insetCrop.media} muted loop playsInline preload="metadata">
              <source src={`/showcase/${inset}.mp4`} type="video/mp4" />
            </video>
          </span>
        ) : null}

        {inset ? (
          <span className="synced-live">
            <i aria-hidden="true" />
            Live
          </span>
        ) : null}

        {calibrating && inset ? (
          <span className="synced-cal">offset {liveOffset.toFixed(2)}s — ← →</span>
        ) : null}

        <span className="media-scrim" data-playing={playing} aria-hidden="true">
          <span className="media-play">
            <PlayGlyph />
          </span>
        </span>
      </div>

      <figcaption className="media-bar">
        <span className="media-bar-title">{title}</span>
        {note ? <span className="media-bar-note">{note}</span> : null}
      </figcaption>
    </figure>
  )
}
