'use client'

import { useState } from 'react'
import { CidChip } from './cid-chip'
import { EmbedCodeSnippet } from './embed-code-snippet'
import { formatDate, copyToClipboard } from '../lib/format'
import type { ProofReceiptView } from '../types/api'

type ProofReceiptProps = {
  receipt: ProofReceiptView
}

function CopyLink({ href, label }: { href: string; label: string }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    const ok = await copyToClipboard(href)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    }
  }

  return (
    <p className="meta-copy">
      {label}:{' '}
      <a className="inline-link" href={href} target="_blank" rel="noreferrer">
        {href.length > 60 ? `${href.slice(0, 40)}...${href.slice(-16)}` : href}
      </a>{' '}
      <button
        className="copy-button"
        type="button"
        onClick={handleCopy}
        data-copied={copied}
        aria-label={copied ? 'Copied' : `Copy ${label}`}
      >
        {copied ? (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
            <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" stroke="currentColor" strokeWidth="2" />
          </svg>
        )}
      </button>
    </p>
  )
}

export function ProofReceipt({ receipt }: ProofReceiptProps) {
  return (
    <div className="receipt-grid">
      <span className="status-badge" data-status={receipt.status}>
        {receipt.status === 'verified' ? (
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
        {receipt.statusLabel}
      </span>
      {receipt.titleLabel ? <p className="meta-copy">{receipt.titleLabel}</p> : null}
      <CidChip cid={receipt.cid} />
      <p className="meta-copy">
        Published {receipt.publishedAtLabel !== '—' ? formatDate(receipt.publishedAtLabel) : '—'}
      </p>
      <CopyLink href={receipt.verifyUrlLabel} label="Verify" />
      <CopyLink href={receipt.gatewayUrlLabel} label="Storacha" />
      <div style={{ gridColumn: '1 / -1' }}>
        <EmbedCodeSnippet cid={receipt.cid} />
      </div>
    </div>
  )
}
