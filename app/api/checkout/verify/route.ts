import { NextResponse } from 'next/server'
import { createHmac, timingSafeEqual } from 'crypto'
import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { razorpayServerEnabled, PLANS } from '@/lib/saas-config'

export const runtime = 'nodejs'

function periodEnd(planId: string): string | null {
  const now = new Date()
  if (planId === 'monthly') {
    now.setMonth(now.getMonth() + 1)
    return now.toISOString()
  }
  if (planId === 'yearly') {
    now.setFullYear(now.getFullYear() + 1)
    return now.toISOString()
  }
  return null // lifetime
}

export async function POST(req: Request) {
  if (!razorpayServerEnabled()) {
    return NextResponse.json({ error: 'Payments not configured' }, { status: 503 })
  }
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let body: {
    razorpay_order_id?: string
    razorpay_payment_id?: string
    razorpay_signature?: string
    planId?: string
  }
  try {
    body = (await req.json()) as typeof body
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planId } = body
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !planId) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }
  const plan = PLANS.find((p) => p.id === planId)
  if (!plan) return NextResponse.json({ error: 'Unknown plan' }, { status: 400 })

  // verify HMAC signature exactly as Razorpay documents it
  const expected = createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex')
  const a = Buffer.from(expected, 'hex')
  const b = Buffer.from(razorpay_signature, 'hex')
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ error: 'Database not configured' }, { status: 503 })

  // the order must belong to this user (created in /api/checkout)
  const { data: ledger } = await db
    .from('payments')
    .select('user_id, plan')
    .eq('order_id', razorpay_order_id)
    .maybeSingle()
  if (!ledger || ledger.user_id !== userId || ledger.plan !== planId) {
    return NextResponse.json({ error: 'Order does not match user' }, { status: 403 })
  }

  await db
    .from('payments')
    .update({ payment_id: razorpay_payment_id, status: 'captured' })
    .eq('order_id', razorpay_order_id)

  const { error } = await db.from('subscriptions').upsert({
    user_id: userId,
    plan: plan.id,
    status: 'active',
    current_period_end: periodEnd(plan.id),
    updated_at: new Date().toISOString(),
  })
  if (error) return NextResponse.json({ error: 'Could not activate plan' }, { status: 500 })

  return NextResponse.json({ ok: true, plan: plan.id })
}
