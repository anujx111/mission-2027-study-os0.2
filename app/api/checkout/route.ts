import { NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import Razorpay from 'razorpay'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { clerkEnabled, razorpayServerEnabled, PLANS } from '@/lib/saas-config'

export const runtime = 'nodejs'

export async function POST(req: Request) {
  if (!razorpayServerEnabled()) {
    return NextResponse.json({ error: 'Payments are not configured yet' }, { status: 503 })
  }
  if (!clerkEnabled()) {
    return NextResponse.json({ error: 'Sign-in is required for checkout' }, { status: 503 })
  }
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.json({ error: 'Please sign in to continue' }, { status: 401 })
  }

  let body: { planId?: string }
  try {
    body = (await req.json()) as { planId?: string }
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const plan = PLANS.find((p) => p.id === body.planId)
  if (!plan) return NextResponse.json({ error: 'Unknown plan' }, { status: 400 })

  const rzp = new Razorpay({
    key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
  })

  const amountPaise = plan.price * 100
  const order = await rzp.orders.create({
    amount: amountPaise,
    currency: 'INR',
    receipt: `m2027_${plan.id}_${Date.now()}`,
    notes: { userId, plan: plan.id },
  })

  const user = await currentUser()
  const email = user?.primaryEmailAddress?.emailAddress ?? null

  // record the attempt in the ledger (best effort; checkout continues if DB is down)
  const db = supabaseAdmin()
  if (db) {
    await db.from('payments').insert({
      user_id: userId,
      email,
      plan: plan.id,
      order_id: order.id,
      amount: amountPaise,
      status: 'created',
    })
  }

  return NextResponse.json({
    orderId: order.id,
    amount: amountPaise,
    currency: 'INR',
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    user: { name: user?.fullName ?? '', email: email ?? '' },
  })
}
