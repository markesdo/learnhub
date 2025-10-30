import { createClient } from '@/lib/supabase/server'

export interface UserResourceRow {
  id: string
  title: string
  description: string | null
  url: string
  type: 'video' | 'article' | 'pdf'
  created_at: string
}

export interface UserResourcesResult {
  items: UserResourceRow[]
  stats: {
    total: number
    video: number
    article: number
    pdf: number
  }
}

export async function fetchUserResourcesAndStats(userId: string): Promise<UserResourcesResult> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('resources')
    .select('id,title,description,url,type,created_at')
    .eq('owner_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    return {
      items: [],
      stats: { total: 0, video: 0, article: 0, pdf: 0 },
    }
  }

  const items = (data ?? []) as UserResourceRow[]
  const stats = items.reduce(
    (acc, r) => {
      acc.total += 1
      if (r.type === 'video') acc.video += 1
      if (r.type === 'article') acc.article += 1
      if (r.type === 'pdf') acc.pdf += 1
      return acc
    },
    { total: 0, video: 0, article: 0, pdf: 0 }
  )

  return { items, stats }
}


