import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error) {
    return NextResponse.redirect(new URL('/fitness?error=oauth_failed', request.url))
  }

  if (!code) {
    return NextResponse.redirect(new URL('/fitness?error=no_code', request.url))
  }

  // TODO: Exchange code for access token
  // For now, store the code and redirect to fitness page
  const cookieStore = await cookies()
  cookieStore.set('google_auth_code', code, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 5, // 5 minutes
  })

  return NextResponse.redirect(new URL('/fitness?connected=true', request.url))
}
