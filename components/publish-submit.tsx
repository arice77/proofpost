type PublishSubmitProps = {
  bodyLength: number
  canonicalBody: string
  isHashing: boolean
  isValid: boolean
  isPublishing: boolean
  isVerifying: boolean
  maxBodyChars: number
  normalizationVersion: string
  onPublish: () => void
  onVerify: () => void
  publishDisabledReason: string | null
  verifyDisabled: boolean
  previewHash: string | null
}

export function PublishSubmit({
  bodyLength,
  isHashing,
  isValid,
  isPublishing,
  isVerifying,
  maxBodyChars,
  onPublish,
  onVerify,
  publishDisabledReason,
  verifyDisabled,
  previewHash
}: PublishSubmitProps) {
  return (
    <div className="meta-row">
      <div className="action-row">
        <button className="primary-button" type="button" disabled={!isValid || isHashing || isPublishing} onClick={onPublish}>
          {isPublishing ? 'Publishing...' : 'Publish & Prove'}
        </button>
        <button className="ghost-button" type="button" disabled={verifyDisabled || isVerifying} onClick={onVerify}>
          {isVerifying ? 'Verifying...' : 'Verify Current Text'}
        </button>
      </div>
      {publishDisabledReason ? <p className="field-error">{publishDisabledReason}</p> : null}
      <div className="preview-card">
        <p className="meta-copy">
          {bodyLength.toLocaleString()} / {maxBodyChars.toLocaleString()} characters
        </p>
        <p className="meta-copy">
          SHA-256:{' '}
          <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: '0.82em' }}>
            {isHashing ? '...' : previewHash ? `${previewHash.slice(0, 16)}...${previewHash.slice(-8)}` : '—'}
          </span>
        </p>
      </div>
    </div>
  )
}
