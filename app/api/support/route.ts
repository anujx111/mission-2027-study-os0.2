import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { clerkEnabled } from '@/lib/saas-config'

export const runtime = 'nodejs'

const TOPICS = new Set(['Support', 'Bug report', 'Refund request', 'Feedback', 'Other'])

/** naive per-IP rate limit (per server instance) */
const lastPost = new Map<string, number>()

export async function POST(req: Request) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const now = Date.now()
  if (now - (lastPost.get(ip) ?? 0) < 15_000) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }
  lastPost.set(ip, now)

  let body: Record<string, unknown>
  try {
    body = (await req.json()) as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const topic = String(body.topic ?? '').trim()
  const message = String(body.message ?? '').trim()

  if (
    !name ||
    name.length > 100 ||
    !email ||
    email.length > 200 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !TOPICS.has(topic) ||
    message.length < 10 ||
    message.length > 4000
  ) {
    return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
  }

  const db = supabaseAdmin()
  if (!db) {
    // Demo mode: accept the message so the form works, but nothing is stored.
    return NextResponse.json({ ok: true, demo: true })
  }

  let userId: string | null = null
  if (clerkEnabled()) {
    const session = await auth()
    userId = session.userId
  }

  const { error } = await db.from('support_tickets').insert({
    user_id: userId,
    name,
    email,
    topic,
    message,
  })

  if (error) return NextResponse.json({ error: 'Database error' }, { status: 500 })
  return NextResponse.json({ ok: true })
}
