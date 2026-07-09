import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase/admin'

export const runtime = 'nodejs'

/** Published announcements, shown as a banner inside the Study OS. */
export async function GET() {
  const db = supabaseAdmin()
  if (!db) return NextResponse.json({ announcements: [] })
  const { data } = await db
    .from('announcements')
    .select('id, title, body, created_at')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(3)
  return NextResponse.json({ announcements: data ?? [] })
}
