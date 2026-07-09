import { NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { clerkEnabled, razorpayServerEnabled } from '@/lib/saas-config'
import { getEntitlement } from '@/lib/entitlements'

export const runtime = 'nodejs'

/** Simple per-user in-memory rate limit (per server instance). */
const lastWrite = new Map<string, number>()
const MIN_WRITE_INTERVAL_MS = 2000

async function requireUser() {
  if (!clerkEnabled()) return null
  const { userId } = await auth()
  return userId
}

export async function GET() {
  const userId = await requireUser()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Sync not configured' }, { status: 503 })

  const { data, error } = await db
    .from('user_state')
    .select('state, updated_at')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) return NextResponse.json({ error: 'Database error' }, { status: 500 })
  return NextResponse.json({ state: data?.state ?? null, updatedAt: data?.updated_at ?? null })
}

export async function POST(req: Request) {
  const userId = await requireUser()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Sync not configured' }, { status: 503 })

  // cloud sync is a premium feature once payments are live;
  // while payments are unconfigured it stays open for all signed-in users
  if (razorpayServerEnabled()) {
    const { premium } = await getEntitlement()
    if (!premium) {
      return NextResponse.json({ error: 'Premium required for cloud sync' }, { status: 402 })
    }
  }

  const now = Date.now()
  if (now - (lastWrite.get(userId) ?? 0) < MIN_WRITE_INTERVAL_MS) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }
  lastWrite.set(userId, now)

  let body: { state?: unknown }
  try {
    body = (await req.json()) as { state?: unknown }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }
  if (!body.state || typeof body.state !== 'object') {
    return NextResponse.json({ error: 'Missing state' }, { status: 400 })
  }
  // hard cap payload size (~500 KB serialized)
  if (JSON.stringify(body.state).length > 500_000) {
    return NextResponse.json({ error: 'State too large' }, { status: 413 })
  }

  const user = await currentUser()
  const { error } = await db.from('user_state').upsert({
    user_id: userId,
    email: user?.primaryEmailAddress?.emailAddress ?? null,
    name: user?.fullName ?? null,
    state: body.state,
    updated_at: new Date().toISOString(),
  })

  if (error) return NextResponse.json({ error: 'Database error' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
