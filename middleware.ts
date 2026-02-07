import { updateSession } from '@/lib/supabase/middleware'
import { type NextRequest, NextResponse } from 'next/server'

export async function middleware(request: NextRequest) {
  // Skip Supabase auth middleware entirely for dashboard and static routes
  // Client-side auth in UserProvider handles these
  if (request.nextUrl.pathname.startsWith('/dashboard') || 
      request.nextUrl.pathname.startsWith('/role-selection') ||
      request.nextUrl.pathname.startsWith('/_next') ||
      request.nextUrl.pathname.match(/\.(png|jpg|jpeg|gif|webp|svg|ico|css|js)$/)) {
    return NextResponse.next()
  }
  
  return await updateSession(request)
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
