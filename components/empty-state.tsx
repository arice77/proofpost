type EmptyStateProps = {
  title: string
  description: string
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <section className="empty-state">
      <svg className="empty-icon" width="40" height="40" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 12h6m-3-3v6m-7 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <h2 className="panel-title">{title}</h2>
      <p className="empty-copy">{description}</p>
    </section>
  )
}
