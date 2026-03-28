'use client'

import { useEffect, useState, useTransition } from 'react'
import { canonicalizeProofBody } from '../lib/canonicalize'
import { getPublicEnv } from '../lib/env'
import { sha256Hex } from '../lib/hash'
import { validateDraftInput } from '../lib/validators'
import { PublishSubmit } from './publish-submit'
import { ProofReceipt } from './proof-receipt'
import { VerifyResultBadge } from './verify-result-badge'
import type {
  ApiErrorResponse,
  ProofReceiptView,
  PublishRequestBody,
  PublishSuccessResponse,
  VerifyRequestBody,
  VerifySuccessResponse
} from '../types/api'

const initialTitle = 'Water shortage update'
const initialBody = 'Government confirms water shortage in Bangalore affecting 2M people'

export function PublishComposer() {
  const env = getPublicEnv()
  const [title, setTitle] = useState(initialTitle)
  const [body, setBody] = useState(initialBody)
  const [previewHash, setPreviewHash] = useState<string | null>(null)
  const [isHashing, setIsHashing] = useState(false)
  const [receipt, setReceipt] = useState<ProofReceiptView | null>(null)
  const [publishedCid, setPublishedCid] = useState<string | null>(null)
  const [verifyResult, setVerifyResult] = useState<VerifySuccessResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isPublishing, startPublishTransition] = useTransition()
  const [isVerifying, startVerifyTransition] = useTransition()

  const validation = validateDraftInput({
    title,
    body,
    maxBodyChars: env.maxBodyChars
  })

  const canonicalBody = canonicalizeProofBody(body)

  useEffect(() => {
    let isActive = true

    async function updateHashPreview() {
      if (!validation.isValid) {
        setPreviewHash(null)
        return
      }

      setIsHashing(true)

      try {
        const nextHash = await sha256Hex(canonicalBody)

        if (isActive) {
          setPreviewHash(nextHash)
        }
      } catch {
        if (isActive) {
          setPreviewHash(null)
        }
      } finally {
        if (isActive) {
          setIsHashing(false)
        }
      }
    }

    void updateHashPreview()

    return () => {
      isActive = false
    }
  }, [canonicalBody, validation.isValid])

  function handlePublish() {
    startPublishTransition(async () => {
      setError(null)
      setVerifyResult(null)

      const requestBody: PublishRequestBody = {
        title,
        body,
        authorLabel: 'demo',
        uploadMode: 'server',
        cid: null,
        sha256: previewHash,
        normalization: env.normalizationVersion
      }

      const response = await fetch('/api/publish', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      })

      const data = (await response.json()) as PublishSuccessResponse | ApiErrorResponse

      if (!response.ok) {
        setError('error' in data ? data.error.message : 'Publish failed.')
        return
      }

      const success = data as PublishSuccessResponse
      setPublishedCid(success.cid)
      setReceipt({
        status: 'verified',
        statusLabel: 'Published',
        cid: success.cid,
        publishedAtLabel: success.publishedAt,
        verifyUrlLabel: success.verifyUrl,
        gatewayUrlLabel: success.gatewayUrl,
        titleLabel: title
      })
    })
  }

  function handleVerify() {
    if (!publishedCid) {
      setError('Publish the original text first so verification has a CID to compare against.')
      return
    }

    startVerifyTransition(async () => {
      setError(null)

      const requestBody: VerifyRequestBody = {
        cid: publishedCid,
        claimedBody: body,
        normalization: env.normalizationVersion
      }

      const response = await fetch('/api/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      })

      const data = (await response.json()) as VerifySuccessResponse | ApiErrorResponse

      if (!response.ok) {
        setVerifyResult(null)
        setError('error' in data ? data.error.message : 'Verification failed.')
        return
      }

      setVerifyResult(data as VerifySuccessResponse)
    })
  }

  const currentStep = verifyResult?.status === 'tampered' ? 'tampered' : verifyResult?.status === 'verified' ? 'verified' : publishedCid ? 'published' : 'draft'
  const publishDisabledReason =
    !validation.isValid ? 'Fix the form errors before publishing.' : isHashing ? 'Wait for the local hash preview to finish.' : null

  return (
    <section className="panel-card">
      <p className="eyebrow">Publish</p>
      <h2 className="panel-title">Write something worth proving</h2>
      <p className="panel-copy">
        Publish your text to get a permanent proof. Then edit even one word and verify — you&apos;ll
        see the tamper detection in action.
      </p>

      <form
        className="publish-form"
        onSubmit={(event) => {
          event.preventDefault()
        }}
      >
        <label className="label-stack">
          <span className="label-title">Title</span>
          <input
            className="text-input"
            type="text"
            value={title}
            placeholder="Title"
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        {validation.titleError ? <p className="field-error">{validation.titleError}</p> : null}

        <label className="label-stack">
          <span className="label-title">Body</span>
          <textarea
            className="text-area"
            value={body}
            placeholder="Paste the text you want to prove."
            onChange={(event) => setBody(event.target.value)}
          />
        </label>
        {validation.bodyError ? <p className="field-error">{validation.bodyError}</p> : null}

        <PublishSubmit
          bodyLength={body.length}
          canonicalBody={canonicalBody}
          isHashing={isHashing}
          isValid={validation.isValid}
          isPublishing={isPublishing}
          isVerifying={isVerifying}
          maxBodyChars={env.maxBodyChars}
          normalizationVersion={env.normalizationVersion}
          onPublish={handlePublish}
          onVerify={handleVerify}
          publishDisabledReason={publishDisabledReason}
          verifyDisabled={!publishedCid}
          previewHash={previewHash}
        />
      </form>

      {error ? <p className="field-error">{error}</p> : null}

      {receipt ? (
        <div className="inline-section">
          <p className="eyebrow">Live Receipt</p>
          <ProofReceipt receipt={receipt} />
        </div>
      ) : null}

      {verifyResult ? (
        <VerifyResultBadge
          status={verifyResult.status}
          title={verifyResult.status === 'verified' ? 'Current text matches' : 'Current text is tampered'}
          description={
            verifyResult.status === 'verified'
              ? 'The current editor content still matches the original proof payload.'
              : 'The current editor content no longer matches the original proof payload.'
          }
          details={[
            `CID: ${verifyResult.cid}`,
            `Original hash: ${verifyResult.originalSha256}`,
            `Claimed hash: ${verifyResult.claimedSha256}`
          ]}
        />
      ) : null}

      <div className="inline-section">
        <p className="eyebrow">Demo Progress</p>
        <div className="demo-progress" data-step={currentStep}>
          {currentStep === 'draft'
            ? 'Drafting'
            : currentStep === 'published'
              ? 'Published'
              : currentStep === 'verified'
                ? 'Verified'
                : 'Tampered'}
        </div>
      </div>
    </section>
  )
}
