type VerifyResultBadgeProps = {
  status: 'verified' | 'tampered'
  title: string
  description: string
  details?: string[]
}

function StatusIcon({ status }: { status: 'verified' | 'tampered' }) {
  if (status === 'verified') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function VerifyResultBadge({ status, title, description, details = [] }: VerifyResultBadgeProps) {
  const label = status === 'verified' ? 'Verified' : 'Tampered'

  return (
    <div className="panel-card verify-result-card">
      <span className="status-badge" data-status={status}>
        <StatusIcon status={status} />
        {label}
      </span>
      <h3 className="panel-title">{title}</h3>
      <p className="panel-copy">{description}</p>
      {details.length > 0 ? (
        <ul className="result-details">
          {details.map((detail) => (
            <li key={detail} className="meta-copy" style={{ wordBreak: 'break-all' }}>
              {detail}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}
