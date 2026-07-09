import 'server-only'

import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { clerkEnabled } from '@/lib/saas-config'

export interface Entitlement {
  premium: boolean
  plan: 'monthly' | 'yearly' | 'lifetime' | null
  periodEnd: string | null
}

const NONE: Entitlement = { premium: false, plan: null, periodEnd: null }

/**
 * Server-side premium check for the signed-in user.
 * Demo mode (no Clerk/Supabase) => everyone is treated as free tier.
 */
export async function getEntitlement(): Promise<Entitlement> {
  if (!clerkEnabled()) return NONE
  const { userId } = await auth()
  if (!userId) return NONE
  const db = supabaseAdmin()
  if (!db) return NONE

  const { data } = await db
    .from('subscriptions')
    .select('plan, status, current_period_end')
    .eq('user_id', userId)
    .maybeSingle()

  if (!data || data.status !== 'active') return NONE
  // lifetime has no period end; time-boxed plans must not be expired
  if (data.current_period_end && new Date(data.current_period_end) < new Date()) {
    return NONE
  }
  return {
    premium: true,
    plan: data.plan as Entitlement['plan'],
    periodEnd: data.current_period_end,
  }
}
