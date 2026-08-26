import Image from 'next/image'

/** TODO: swap in the real PlatoLabs LinkedIn URL. */
const LINKEDIN_URL = 'https://www.linkedin.com/company/platolabs'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="wordmark">
          <Image src="/logo.png" alt="" width={64} height={57} />
          <span className="wordmark-text">PlatoLabs</span>
        </div>

        <p className="footer-copy">© {new Date().getFullYear()} PlatoLabs. All rights reserved.</p>

        <a className="footer-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer noopener">
          LinkedIn
        </a>
      </div>
    </footer>
  )
}
