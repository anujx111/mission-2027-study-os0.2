import { clerkMiddleware } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const clerkConfigured = Boolean(
  process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY &&
    !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY.includes('REPLACE_ME') &&
    process.env.CLERK_SECRET_KEY &&
    !process.env.CLERK_SECRET_KEY.includes('REPLACE_ME'),
)

/**
 * When Clerk keys are present, clerkMiddleware attaches auth context to
 * every matched request (route protection happens in the pages/APIs via
 * auth()). Without keys the app runs in demo mode and requests pass
 * straight through.
 */
export default clerkConfigured
  ? clerkMiddleware()
  : function proxy(_req: NextRequest) {
      return NextResponse.next()
    }

export const config = {
  matcher: [
    // Skip static files and Next internals
    '/((?!_next|sw\\.js|manifest\\.webmanifest|.*\\.(?:png|jpg|jpeg|svg|gif|webp|ico|css|js|woff2?)).*)',
    '/(api|trpc)(.*)',
  ],
}
