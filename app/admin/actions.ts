'use server'

import { revalidatePath } from 'next/cache'
import { currentUser } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { adminEmails, clerkEnabled } from '@/lib/saas-config'

/** Throws unless the signed-in Clerk user is listed in ADMIN_EMAILS. */
export async function requireAdmin(): Promise<string> {
  if (!clerkEnabled()) throw new Error('Auth not configured')
  const user = await currentUser()
  const email = user?.primaryEmailAddress?.emailAddress?.toLowerCase()
  if (!email || !adminEmails().includes(email)) throw new Error('Not authorized')
  return email
}

export async function createAnnouncement(formData: FormData) {
  await requireAdmin()
  const db = supabaseAdmin()
  if (!db) throw new Error('Database not configured')
  const title = String(formData.get('title') ?? '').trim()
  const body = String(formData.get('body') ?? '').trim()
  if (!title || !body) throw new Error('Title and body are required')
  await db.from('announcements').insert({ title, body, published: true })
  revalidatePath('/admin')
}

export async function toggleAnnouncement(formData: FormData) {
  await requireAdmin()
  const db = supabaseAdmin()
  if (!db) throw new Error('Database not configured')
  const id = String(formData.get('id') ?? '')
  const published = String(formData.get('published') ?? '') === 'true'
  await db.from('announcements').update({ published: !published }).eq('id', id)
  revalidatePath('/admin')
}

export async function updateTicketStatus(formData: FormData) {
  await requireAdmin()
  const db = supabaseAdmin()
  if (!db) throw new Error('Database not configured')
  const id = String(formData.get('id') ?? '')
  const status = String(formData.get('status') ?? '')
  if (!['open', 'in_progress', 'resolved'].includes(status)) throw new Error('Bad status')
  await db.from('support_tickets').update({ status }).eq('id', id)
  revalidatePath('/admin')
}
