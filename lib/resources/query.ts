import { createClient } from '@/lib/supabase/server'

export interface ResourceRow {
  id: string
  title: string
  description: string | null
  url: string
  type: 'video' | 'article' | 'pdf'
  created_at: string
  profiles?: { username?: string | null } | null
}

export interface ResourceQueryParams {
  q?: string | null
  type?: 'video' | 'article' | 'pdf' | null
  cursor?: string | null // ISO string for created_at
  limit?: number // default 20
}

export interface ResourceQueryResult {
  items: ResourceRow[]
  nextCursor: string | null
  prevCursor: string | null
}

export async function fetchResources(params: ResourceQueryParams): Promise<ResourceQueryResult> {
  const supabase = await createClient()
  const pageSize = Math.min(Math.max(params.limit ?? 20, 1), 50)

  let query = supabase
    .from('resources')
    .select('id,title,description,url,type,created_at')
    .order('created_at', { ascending: false })

  if (params.q && params.q.trim().length > 0) {
    const term = params.q.trim()
    // search in title OR description
    query = query.or(`title.ilike.%${term}%,description.ilike.%${term}%`)
  }

  if (params.type) {
    query = query.eq('type', params.type)
  }

  if (params.cursor) {
    // get items older than cursor (created_at desc)
    query = query.lt('created_at', params.cursor)
  }

  // Fetch one extra to compute nextCursor
  const { data, error } = await query.limit(pageSize + 1)

  if (error) {
    console.error('fetchResources error:', error)
    return { items: [], nextCursor: null, prevCursor: null }
  }

  const items = (data ?? []) as ResourceRow[]
  let nextCursor: string | null = null

  if (items.length > pageSize) {
    const last = items[pageSize - 1]
    nextCursor = last?.created_at ?? null
    items.length = pageSize
  }

  // For prevCursor, expose the first item's created_at for potential back navigation (not implemented)
  return { items, nextCursor, prevCursor: null }
}


