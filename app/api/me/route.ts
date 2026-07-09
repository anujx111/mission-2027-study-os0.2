import { NextResponse } from 'next/server'
import { getEntitlement } from '@/lib/entitlements'
import { razorpayServerEnabled } from '@/lib/saas-config'

export const runtime = 'nodejs'

/** Current user's entitlement, used by the client for premium UI states. */
export async function GET() {
  const entitlement = await getEntitlement()
  return NextResponse.json({
    ...entitlement,
    // when payments are not configured, premium features are open for everyone
    premium: entitlement.premium || !razorpayServerEnabled(),
  })
}
