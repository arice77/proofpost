import { PublishComposer } from '../components/publish-composer'
import { DemoSteps } from '../components/demo-steps'

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero-card">
        <p className="eyebrow">Content Integrity</p>
        <h1 className="hero-title">Publish anything. Prove it hasn&apos;t changed.</h1>
        <p className="hero-copy">
          Write any text, publish it with a cryptographic proof on Storacha/IPFS, and instantly
          detect if a single word is ever altered.
        </p>
      </section>

      <section className="grid-two">
        <PublishComposer />
        <DemoSteps currentStep="draft" />
      </section>
      <section className="panel-card" style={{ marginTop: '2rem' }}>
        <p className="eyebrow">Enterprise & Monetization</p>
        <h2 className="panel-title">Business Use Cases & Revenue Model</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
          
          <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-color)' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-color)' }}>1. Digital Media & Journalism</h3>
            <p className="meta-copy" style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
              <strong>Problem:</strong> News outlets suffer from fake screenshots and AI hallucinations misquoting them.<br/>
              <strong>Solution:</strong> ProofPost Developer API automatically hashes and publishes every article, injecting the Trust Badge.<br/>
              <strong>Revenue:</strong> B2B SaaS volume-based API pricing (e.g., $500/mo for 100k proofs).
            </p>
          </div>

          <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-color)' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-color)' }}>2. Corporate & Legal Disclosures</h3>
            <p className="meta-copy" style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
              <strong>Problem:</strong> Public companies need cryptographic proof of earnings releases to prevent SEC disputes.<br/>
              <strong>Solution:</strong> Immutable, timestamped proofs securely anchored to decentralized storage.<br/>
              <strong>Revenue:</strong> Enterprise SLAs delivering dedicated private IPFS pinning and compliance reporting.
            </p>
          </div>

          <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-color)' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-color)' }}>3. Intellectual Property Audit Trails</h3>
            <p className="meta-copy" style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
              <strong>Problem:</strong> Establishing prior art or proving the exact content of digital agreements at a specific point in time.<br/>
              <strong>Solution:</strong> ProofPost creates a verifiable, tamper-proof history of digital assets.<br/>
              <strong>Revenue:</strong> Pay-per-proof timestamping certificates for law firms and researchers.
            </p>
          </div>

          <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '8px', backgroundColor: 'var(--bg-color)' }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--text-color)' }}>4. Independent Creator Portfolios</h3>
            <p className="meta-copy" style={{ marginBottom: '0.5rem', lineHeight: '1.5' }}>
              <strong>Problem:</strong> Freelancers need to prove to clients their work is original and untampered.<br/>
              <strong>Solution:</strong> Decentralized portfolio verifying authorship and publication dates.<br/>
              <strong>Revenue:</strong> Pro subscription ($10/mo) for enhanced branding, analytics, and custom verified domains.
            </p>
          </div>

        </div>
      </section>
    </main>
  )
}
