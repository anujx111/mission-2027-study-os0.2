import 'server-only'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Server-only Supabase client using the service-role key.
 * All database access flows through authenticated API routes —
 * the anon key has no RLS policies and can access nothing.
 */

let cached: SupabaseClient | null = null

export function supabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key || url.includes('REPLACE_ME') || key.includes('REPLACE_ME')) {
    return null
  }
  if (!cached) {
    cached = createClient(url, key, { auth: { persistSession: false } })
  }
  return cached
}
