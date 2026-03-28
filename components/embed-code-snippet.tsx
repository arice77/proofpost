'use client'

import { useState } from 'react'
import { copyToClipboard } from '../lib/format'
import { getPublicEnv } from '../lib/env'

type EmbedCodeSnippetProps = {
  cid: string
}

export function EmbedCodeSnippet({ cid }: EmbedCodeSnippetProps) {
  const [copied, setCopied] = useState(false)
  const env = getPublicEnv()
  
  const embedCode = `<iframe src="${env.appUrl}/embed/${cid}" width="100%" height="220" title="ProofPost Verification" frameborder="0" style="border:1px solid #e0e0e0; border-radius:8px; max-width: 500px;"></iframe>`

  async function handleCopy() {
    const ok = await copyToClipboard(embedCode)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="embed-snippet" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
      <p className="meta-copy" style={{ marginBottom: '0.5rem', fontWeight: 600 }}>Embed Verification Badge</p>
      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
        <input 
          type="text" 
          readOnly 
          value={embedCode} 
          className="text-input" 
          style={{ flex: 1, minWidth: 0, padding: '0.5rem', fontSize: '0.85rem' }} 
        />
        <button className="secondary-button" onClick={handleCopy} style={{ padding: '0.5rem 1rem' }}>
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
