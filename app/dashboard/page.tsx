import Link from 'next/link'
import { DashboardList } from '../../components/dashboard-list'
import { EmptyState } from '../../components/empty-state'
import { createSupabaseServerClient } from '../../lib/supabase/server'
import type { PostsListItem } from '../../types/api'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

async function loadPosts(): Promise<PostsListItem[]> {
  const supabase = createSupabaseServerClient()
  const { data, error } = await supabase
    .from('posts')
    .select('id,title,cid,sha256,created_at,author_label')
    .order('created_at', { ascending: false })
    .limit(20)

  if (error || !data) {
    return []
  }

  return data.map((row) => ({
    id: row.id,
    title: row.title,
    cid: row.cid,
    sha256: row.sha256,
    publishedAt: row.created_at,
    authorLabel: row.author_label
  }))
}

export default async function DashboardPage() {
  const items = await loadPosts()

  return (
    <main className="page-shell">
      <Link href="/" className="back-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 12H5m0 0l7 7m-7-7l7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Back to home
      </Link>

      <section className="hero-card">
        <p className="eyebrow">Dashboard</p>
        <h1 className="hero-title">Your published proofs</h1>
        <p className="hero-copy">
          Every text you&apos;ve published with ProofPost, newest first. Click any proof to verify it.
        </p>
      </section>

      {items.length > 0 ? (
        <DashboardList items={items} />
      ) : (
        <EmptyState
          title="No proofs yet"
          description="Publish your first proof from the homepage — it will appear here automatically."
        />
      )}
    </main>
  )
}
