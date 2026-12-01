import Image from 'next/image'

/** TODO: swap in the real PlatoLabs LinkedIn URL. */
const LINKEDIN_URL = 'https://www.linkedin.com/company/platolabs'

/**
 * The UCL endorsement sits in its own row, diagonally opposite the PlatoLabs
 * wordmark, and is rendered at well under half the height of our own mark.
 * Both conditions come from the Hatchery licence (Schedule 3) and the UCL brand
 * guidance: place it away from your logo, and always smaller than your logo.
 * The artwork itself is used exactly as supplied, unaltered and uncropped.
 */
function UclEndorsement() {
  return (
    <div className="endorsement">
      <span className="endorsement-label">Supported by</span>
      <Image
        src="/partners/ucl-innovation-enterprise-reversed.webp"
        alt="UCL Innovation and Enterprise"
        width={2000}
        height={312}
        sizes="167px"
        className="endorsement-mark"
      />
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-inner">
          <div className="wordmark">
            <Image src="/logo.png" alt="" width={64} height={57} />
            <span className="wordmark-text">PlatoLabs</span>
          </div>

          <a className="footer-link" href={LINKEDIN_URL} target="_blank" rel="noreferrer noopener">
            LinkedIn
          </a>
        </div>

        <div className="footer-base">
          <p className="footer-copy">
            © {new Date().getFullYear()} PlatoLabs. All rights reserved.
          </p>
          <UclEndorsement />
        </div>
      </div>
    </footer>
  )
}
