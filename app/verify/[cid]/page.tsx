import Link from 'next/link'
import { VerifyPanel } from '../../../components/verify-panel'

type VerifyPageProps = {
  params: {
    cid: string
  }
}

export default function VerifyCidPage({ params }: VerifyPageProps) {
  return (
    <main className="page-shell">
      <Link href="/" className="back-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 12H5m0 0l7 7m-7-7l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to home
      </Link>

      <section className="hero-card">
        <p className="eyebrow">Verify</p>
        <h1 className="hero-title">Does this text match the original?</h1>
        <p className="hero-copy">
          Paste the claimed content below. ProofPost will compare it against the proof stored on Storacha.
        </p>
      </section>

      <VerifyPanel cid={params.cid} />
    </main>
  )
}
