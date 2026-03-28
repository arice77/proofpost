import { NextResponse } from 'next/server'
import { createSupabaseServerClient } from '../../../lib/supabase/server'
import type { ApiErrorResponse, PostsListResponse } from '../../../types/api'

export const runtime = 'nodejs'

function errorResponse(message: string, status = 500) {
  return NextResponse.json<ApiErrorResponse>(
    {
      error: {
        code: 'DB_WRITE_FAILED',
        message
      }
    },
    { status }
  )
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const limitValue = Number(searchParams.get('limit') ?? '20')
  const limit = Number.isFinite(limitValue) ? Math.min(Math.max(limitValue, 1), 50) : 20
  const cursor = searchParams.get('cursor')

  try {
    const supabase = createSupabaseServerClient()
    let query = supabase
      .from('posts')
      .select('id,title,cid,sha256,created_at,author_label')
      .order('created_at', { ascending: false })
      .limit(limit + 1)

    if (cursor) {
      query = query.lt('created_at', cursor)
    }

    const { data, error } = await query

    if (error || !data) {
      throw error ?? new Error('No rows returned.')
    }

    const hasMore = data.length > limit
    const items = data.slice(0, limit).map((row) => ({
      id: row.id,
      title: row.title,
      cid: row.cid,
      sha256: row.sha256,
      publishedAt: row.created_at,
      authorLabel: row.author_label
    }))

    const response: PostsListResponse = {
      items,
      nextCursor: hasMore ? data[limit].created_at : null
    }

    return NextResponse.json<PostsListResponse>(response)
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load posts.'
    return errorResponse(message)
  }
}
