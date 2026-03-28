'use client'

import { useState } from 'react'
import { copyToClipboard } from '../lib/format'

type CidChipProps = {
  cid: string
}

export function CidChip({ cid }: CidChipProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    const ok = await copyToClipboard(cid)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  return (
    <span className="cid-chip" title={cid}>
      <strong>CID</strong>
      <span>{cid.length > 18 ? `${cid.slice(0, 10)}...${cid.slice(-8)}` : cid}</span>
      <button
        className="copy-button"
        type="button"
        onClick={handleCopy}
        data-copied={copied}
        aria-label={copied ? 'Copied' : 'Copy CID'}
      >
        {copied ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
      </button>
    </span>
  )
}
