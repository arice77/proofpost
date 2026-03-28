export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p className="footer-brand">ProofPost</p>
        <p className="footer-tagline">
          Content integrity powered by{' '}
          <a
            className="inline-link"
            href="https://storacha.network"
            target="_blank"
            rel="noreferrer"
          >
            Storacha
          </a>{' '}
          &amp; IPFS content addressing.
        </p>
      </div>
    </footer>
  )
}
