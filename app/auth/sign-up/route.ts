import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function POST(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const formData = await request.formData()
  const email = String(formData.get('email'))
  const password = String(formData.get('password'))
  const username = String(formData.get('username'))

  let response = NextResponse.redirect(new URL('/dashboard', requestUrl))

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  // Sign up the user
  const { error, data } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${requestUrl.origin}/auth/callback`,
      data: {
        username,
      },
    },
  })

  if (error) {
    return NextResponse.redirect(
      `${requestUrl.origin}/login?error=${encodeURIComponent(error.message)}&mode=signup`,
      { status: 301 }
    )
  }

  // Check if email confirmation is required
  if (data.user && !data.session) {
    return NextResponse.redirect(
      `${requestUrl.origin}/login?message=${encodeURIComponent('Check your email to confirm your account!')}&mode=signup`,
      { status: 301 }
    )
  }

  // Success - redirect to dashboard
  response.headers.set('Location', `${requestUrl.origin}/dashboard`)
  return response
}

