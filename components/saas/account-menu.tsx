'use client'

import Link from 'next/link'
import { UserButton, useUser } from '@clerk/nextjs'
import { useSaasFlags } from '@/components/saas/providers'

/**
 * Auth-aware account area for the app header.
 * - Demo mode: shows a "Local" chip so users know data is device-only.
 * - Auth mode: Clerk user button when signed in, sign-in link otherwise.
 */
export function AccountMenu() {
  const flags = useSaasFlags()

  if (!flags.auth) {
    return (
      <span
        title="Progress is saved on this device only"
        className="hidden rounded-full border border-border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted-foreground sm:inline"
      >
        Local
      </span>
    )
  }

  return <AuthArea />
}

function AuthArea() {
  const { isLoaded, isSignedIn } = useUser()

  // avoid layout shift while Clerk loads
  if (!isLoaded) {
    return <span aria-hidden="true" className="size-[1.9rem] rounded-full bg-muted" />
  }

  if (isSignedIn) {
    return (
      <UserButton
        appearance={{ elements: { avatarBox: { width: '1.9rem', height: '1.9rem' } } }}
      />
    )
  }

  return (
    <Link
      href="/sign-in"
      className="rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
    >
      Sign in
    </Link>
  )
}
