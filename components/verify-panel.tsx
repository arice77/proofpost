'use client'

import { useState, useTransition } from 'react'
import { getPublicEnv } from '../lib/env'
import { VerifyResultBadge } from './verify-result-badge'
import { VerifyDiff } from './verify-diff'
import type { ApiErrorResponse, VerifySuccessResponse } from '../types/api'

type VerifyPanelProps = {
  cid: string
}

export function VerifyPanel({ cid }: VerifyPanelProps) {
  const env = getPublicEnv()
  const [claimedBody, setClaimedBody] = useState(
    'Government confirms water shortage in Bangalore affecting 2M people'
  )
  const [result, setResult] = useState<VerifySuccessResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleVerify() {
    startTransition(async () => {
      setError(null)

      const response = await fetch('/api/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cid,
          claimedBody,
          normalization: env.normalizationVersion
        })
      })

      const data = (await response.json()) as VerifySuccessResponse | ApiErrorResponse

      if (!response.ok) {
        setResult(null)
        setError('error' in data ? data.error.message : 'Verification failed.')
        return
      }

      setResult(data as VerifySuccessResponse)
    })
  }

  return (
    <section className="panel-card">
      <p className="eyebrow">Verification</p>
      <h2 className="panel-title">Compare text against the original</h2>
      <p className="panel-copy">Paste the text you want to check. If even one character differs from the published proof, it will show as tampered.</p>

      <form
        className="verify-form"
        onSubmit={(event) => {
          event.preventDefault()
          handleVerify()
        }}
      >
        <label className="label-stack">
          <span className="label-title">Claimed body</span>
          <textarea
            className="text-area"
            value={claimedBody}
            onChange={(event) => setClaimedBody(event.target.value)}
          />
        </label>

        <button className="primary-button" type="submit" disabled={isPending}>
          {isPending ? 'Checking...' : 'Verify content'}
        </button>
      </form>

      {error ? <p className="field-error">{error}</p> : null}

      {result ? (
        <VerifyResultBadge
          status={result.status}
          title={result.status === 'verified' ? 'Content verified' : 'Content has been modified'}
          description={
            result.status === 'verified'
              ? 'The claimed content matches the original proof stored on Storacha.'
              : 'The claimed content no longer matches the original proof stored on Storacha.'
          }
          details={[
            `Published at: ${result.publishedAt}`,
            `Original hash: ${result.originalSha256}`,
            `Claimed hash: ${result.claimedSha256}`,
            `Gateway URL: ${result.gatewayUrl}`
          ]}
        />
      ) : null}

      {result?.status === 'tampered' && result.originalBody ? (
        <VerifyDiff original={result.originalBody} claimed={claimedBody} />
      ) : null}
    </section>
  )
}
