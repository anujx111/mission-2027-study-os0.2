import { NextResponse } from 'next/server'
import { createHmac, timingSafeEqual } from 'crypto'
import { supabaseAdmin } from '@/lib/supabase/admin'

export const runtime = 'nodejs'

/**
 * Razorpay webhook — safety net in case the browser closes before
 * /api/checkout/verify runs. Configure in the Razorpay dashboard:
 * URL:   https://YOUR-DOMAIN/api/webhooks/razorpay
 * Event: payment.captured, payment.failed
 * Secret: RAZORPAY_WEBHOOK_SECRET
 */
export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET
  if (!secret || secret.includes('REPLACE_ME')) {
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 })
  }

  const raw = await req.text()
  const signature = req.headers.get('x-razorpay-signature') ?? ''
  const expected = createHmac('sha256', secret).update(raw).digest('hex')
  const a = Buffer.from(expected)
  const b = Buffer.from(signature)
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  let event: {
    event?: string
    payload?: { payment?: { entity?: { id?: string; order_id?: string; notes?: { userId?: string; plan?: string } } } }
  }
  try {
    event = JSON.parse(raw) as typeof event
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ ok: true }) // nothing to record

  const payment = event.payload?.payment?.entity
  if (!payment?.order_id) return NextResponse.json({ ok: true })

  if (event.event === 'payment.captured') {
    await db
      .from('payments')
      .update({ payment_id: payment.id ?? null, status: 'captured' })
      .eq('order_id', payment.order_id)

    // activate the subscription from the order notes (idempotent upsert)
    const userId = payment.notes?.userId
    const plan = payment.notes?.plan
    if (userId && plan && ['monthly', 'yearly', 'lifetime'].includes(plan)) {
      const end = new Date()
      let periodEnd: string | null = null
      if (plan === 'monthly') {
        end.setMonth(end.getMonth() + 1)
        periodEnd = end.toISOString()
      } else if (plan === 'yearly') {
        end.setFullYear(end.getFullYear() + 1)
        periodEnd = end.toISOString()
      }
      await db.from('subscriptions').upsert({
        user_id: userId,
        plan,
        status: 'active',
        current_period_end: periodEnd,
        updated_at: new Date().toISOString(),
      })
    }
  } else if (event.event === 'payment.failed') {
    await db.from('payments').update({ status: 'failed' }).eq('order_id', payment.order_id)
  }

  return NextResponse.json({ ok: true })
}
