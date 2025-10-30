"use server";

import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { createServerClient } from '@supabase/ssr'
import { resourceCreateSchema } from '@/lib/validation/resource'

export interface FormState {
  errors?: {
    [key: string]: string[];
  };
}

export async function createResource(prevState: FormState | null, formData: FormData): Promise<FormState> {
  const raw = {
    title: String(formData.get('title') || ''),
    url: String(formData.get('url') || ''),
    type: String(formData.get('type') || ''),
    description: String(formData.get('description') || ''),
  }

  const parsed = resourceCreateSchema.safeParse(raw)
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors
    return { errors: fieldErrors }
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  const cookieStore = await cookies()

  // Response is not provided by Server Actions, so we use cookie bridge without manual setAll
  const supabase = createServerClient(supabaseUrl, supabaseAnon, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll() {
        // No-op: session already set via middleware/callbacks; inserting does not change cookies
      },
    },
  })

  const { error } = await supabase.from('resources').insert({
    title: parsed.data.title,
    url: parsed.data.url,
    type: parsed.data.type,
    description: parsed.data.description || null,
    // owner_id filled by trigger
  })

  if (error) {
    return { errors: { _form: [error.message] } }
  }

  redirect('/dashboard?created=1')
}


