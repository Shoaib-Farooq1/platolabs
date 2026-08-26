'use client'

import { useCallback, useRef, useState } from 'react'

function PlayGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d="M9 6.5v11a1 1 0 0 0 1.53.85l8.5-5.5a1 1 0 0 0 0-1.7l-8.5-5.5A1 1 0 0 0 9 6.5Z" />
    </svg>
  )
}

/** A slot waiting for a clip, showing the exact path the file should land at. */
export function MediaPlaceholder({ slug, dark = false }: { slug: string; dark?: boolean }) {
  return (
    <div className={dark ? 'screen-placeholder' : 'media-placeholder'}>
      <span className="media-play">
        <PlayGlyph />
      </span>
      <span className="media-slug">{slug}</span>
    </div>
  )
}

type MediaTileProps = {
  /** Basename inside /public/showcase, without extension. Omit while awaiting the clip. */
  src?: string
  /** Set once a matching .webm sits alongside the .mp4. */
  webm?: boolean
  /** Expected basename, used to label the placeholder before the clip arrives. */
  pending?: string
  title: string
  note?: string
}

/**
 * A showcase tile. Clips sit paused behind a scrim and play on hover, focus or
 * tap — so the grid reads as still rather than six things moving at once.
 */
export function MediaTile({ src, webm, pending, title, note }: MediaTileProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const play = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.play()
      .then(() => setPlaying(true))
      .catch(() => {
        /* playback refused; the scrim simply stays up */
      })
  }, [])

  const pause = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.pause()
    setPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (playing) pause()
    else play()
  }, [playing, play, pause])

  return (
    <figure className="media-frame">
      {src ? (
        <div
          className="media-body"
          role="button"
          tabIndex={0}
          aria-label={`${playing ? 'Pause' : 'Play'} ${title}`}
          aria-pressed={playing}
          onMouseEnter={play}
          onMouseLeave={pause}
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
          <video ref={videoRef} muted loop playsInline preload="metadata">
            {webm ? <source src={`/showcase/${src}.webm`} type="video/webm" /> : null}
            <source src={`/showcase/${src}.mp4`} type="video/mp4" />
          </video>
          <span className="media-scrim" data-playing={playing} aria-hidden="true">
            <span className="media-play">
              <PlayGlyph />
            </span>
          </span>
        </div>
      ) : (
        <div className="media-body">
          <MediaPlaceholder slug={`/showcase/${pending ?? 'clip'}.mp4`} />
        </div>
      )}

      <figcaption className="media-bar">
        <span className="media-bar-title">{title}</span>
        {note ? <span className="media-bar-note">{note}</span> : null}
      </figcaption>
    </figure>
  )
}
