import { CidChip } from './cid-chip'
import { EmbedCodeSnippet } from './embed-code-snippet'
import { formatDate } from '../lib/format'
import type { PostsListItem } from '../types/api'

type DashboardListProps = {
  items: PostsListItem[]
}

export function DashboardList({ items }: DashboardListProps) {
  return (
    <section className="panel-card">
      <p className="eyebrow">Recent Proofs</p>
      <h2 className="panel-title">Your published proofs</h2>
      <ul className="dashboard-list">
        {items.map((item) => (
          <li key={item.id}>
            <p className="panel-title dashboard-item-title">{item.title}</p>
            <CidChip cid={item.cid} />
            <p className="meta-copy">{formatDate(item.publishedAt)}</p>
            <p className="meta-copy" style={{ marginBottom: '1rem' }}>
              <a className="inline-link" href={`/verify/${item.cid}`}>
                Verify this proof &rarr;
              </a>
            </p>
            <EmbedCodeSnippet cid={item.cid} />
          </li>
        ))}
      </ul>
    </section>
  )
}
