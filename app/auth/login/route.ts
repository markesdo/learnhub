import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

export async function POST(request: NextRequest) {
  const requestUrl = new URL(request.url)
  const formData = await request.formData()
  const email = String(formData.get('email'))
  const password = String(formData.get('password'))
  const returnUrl = String(formData.get('returnUrl') || '/dashboard')

  // Validate returnUrl to prevent open redirects - only allow relative paths
  const safeReturnUrl = returnUrl.startsWith('/') && !returnUrl.startsWith('//') 
    ? returnUrl 
    : '/dashboard'

  let response = NextResponse.redirect(new URL(safeReturnUrl, requestUrl))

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

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return NextResponse.redirect(
      `${requestUrl.origin}/login?error=${encodeURIComponent(error.message)}&mode=login`,
      { status: 301 }
    )
  }

  // Success - redirect to return URL or dashboard
  return NextResponse.redirect(`${requestUrl.origin}${safeReturnUrl}`, {
    status: 301,
  })
}

