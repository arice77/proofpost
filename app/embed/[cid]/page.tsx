import { VerifyResultBadge } from '../../../components/verify-result-badge'

export const metadata = {
  title: 'ProofPost Badge',
  robots: 'noindex, nofollow'
}

type EmbedPageProps = {
  params: { cid: string }
}

export default async function EmbedPage({ params }: EmbedPageProps) {
  const { cid } = params

  const gatewayUrl = `https://${cid}.ipfs.storacha.link/proof.json`
  
  let status: 'verified' | 'tampered' = 'tampered'
  let publishedAt = 'Unknown'
  let originalSha256 = 'Unknown'

  try {
    const res = await fetch(gatewayUrl, { next: { revalidate: 3600 } })
    if (res.ok) {
      const data = await res.json()
      if (data && data.sha256 && data.publishedAt) {
        status = 'verified'
        publishedAt = new Date(data.publishedAt).toLocaleString()
        originalSha256 = data.sha256.substring(0, 16) + '...'
      }
    }
  } catch (err) {
    status = 'tampered'
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        header, footer { display: none !important; }
        body { min-height: 100vh; display: flex; align-items: flex-start; justify-content: flex-start; background-color: transparent !important; padding: 0 !important; }
      `}} />
      <main style={{ width: '100%', padding: '0.5rem' }}>
        <VerifyResultBadge
          status={status}
          title={status === 'verified' ? 'Content verified' : 'Proof not found'}
          description={
            status === 'verified'
              ? 'This content exists authentically on the Storacha network.'
              : 'We could not verify this proof on the Storacha network.'
          }
          details={
            status === 'verified' ? [
            `Published: ${publishedAt}`,
            `CID: ${cid.substring(0, 12)}...`
          ] : []}
        />
        <div style={{ marginTop: '0.75rem', textAlign: 'right' }}>
          <a href="https://proofpost.app" target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px', color: 'var(--text-muted, #737373)', textDecoration: 'none', fontWeight: 500 }}>
            Powered by <b style={{ color: 'var(--text-color, #171717)' }}>ProofPost</b>
          </a>
        </div>
      </main>
    </>
  )
}
