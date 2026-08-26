'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

const NAV = [
  { href: '#technology', label: 'Technology' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#in-session', label: 'In session' },
  { href: '#who-its-for', label: "Who it's for" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <a href="#top" className="wordmark" aria-label="PlatoLabs — home">
          <Image src="/logo.png" alt="" width={72} height={64} />
          <span className="wordmark-text">PlatoLabs</span>
        </a>

        <nav className="header-nav" aria-label="Primary">
          {NAV.map(item => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#waitlist" className="btn btn-primary header-cta">
          Join Waitlist
        </a>
      </div>
    </header>
  )
}
