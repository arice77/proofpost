import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'ProofPost — Publish. Prove. Verify.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #f9f4ea 0%, #f1ebdf 60%, #e8ddd0 100%)',
          fontFamily: 'system-ui, sans-serif'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            marginBottom: '24px'
          }}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              background: '#095846',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#f9fffd',
              fontSize: '24px',
              fontWeight: 800
            }}
          >
            ✓
          </div>
          <span
            style={{
              fontSize: '28px',
              fontWeight: 800,
              color: '#095846',
              letterSpacing: '-0.02em'
            }}
          >
            ProofPost
          </span>
        </div>
        <h1
          style={{
            fontSize: '72px',
            fontWeight: 800,
            color: '#27170a',
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            margin: 0,
            maxWidth: '16ch'
          }}
        >
          Publish anything. Prove it hasn't changed.
        </h1>
        <p
          style={{
            fontSize: '26px',
            color: '#6f5a46',
            marginTop: '24px',
            lineHeight: 1.5,
            maxWidth: '48ch'
          }}
        >
          Cryptographic content integrity powered by Storacha & IPFS content addressing.
        </p>
      </div>
    ),
    { ...size }
  )
}
