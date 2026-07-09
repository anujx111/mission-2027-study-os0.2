/**
 * Central feature detection for optional SaaS integrations.
 * The app runs fully in "demo mode" (local-only storage, no auth)
 * when keys are missing, and activates each integration when its
 * environment variables are present.
 */

function isReal(value: string | undefined): boolean {
  return Boolean(value && value.length > 8 && !value.includes('REPLACE_ME'))
}

/** Clerk auth — safe to call on server and client (NEXT_PUBLIC var). */
export function clerkEnabled(): boolean {
  return isReal(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY)
}

/** Supabase cloud sync — safe on server and client. */
export function supabaseEnabled(): boolean {
  return (
    isReal(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    isReal(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  )
}

/** Razorpay payments — publishable side. */
export function razorpayEnabled(): boolean {
  return isReal(process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID)
}

/** Server-only: full Razorpay credentials present. */
export function razorpayServerEnabled(): boolean {
  return razorpayEnabled() && isReal(process.env.RAZORPAY_KEY_SECRET)
}

/** Server-only: list of admin emails. */
export function adminEmails(): string[] {
  return (process.env.ADMIN_EMAILS ?? '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
}

export interface SaasFlags {
  auth: boolean
  sync: boolean
  payments: boolean
}

export function getSaasFlags(): SaasFlags {
  return {
    auth: clerkEnabled(),
    sync: supabaseEnabled(),
    payments: razorpayEnabled(),
  }
}

/* ---------- Pricing plans (single source of truth) ---------- */

export interface Plan {
  id: 'monthly' | 'yearly' | 'lifetime'
  name: string
  price: number // INR
  period: string
  tagline: string
  features: string[]
  highlighted?: boolean
}

export const PLANS: Plan[] = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: 99,
    period: '/month',
    tagline: 'Try everything, cancel anytime.',
    features: [
      'Cloud sync across all devices',
      'Unlimited trackers and notes',
      'Advanced analytics dashboard',
      'PDF export of every view',
      'Priority email support',
    ],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: 799,
    period: '/year',
    tagline: 'Best value — 2 months free.',
    highlighted: true,
    features: [
      'Everything in Monthly',
      'Study and revision planner',
      'Priority matrix for weak areas',
      'Early access to AI features',
      'Locked-in price for renewals',
    ],
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: 1999,
    period: ' one-time',
    tagline: 'Pay once, own it till selection.',
    features: [
      'Everything in Yearly',
      'All future premium features',
      'Lifetime cloud storage',
      'Founding member badge',
      'Direct line to the creator',
    ],
  },
]

export const FREE_FEATURES = [
  'Complete 42-chapter roadmap',
  'All formulas and study content',
  'Local progress tracking',
  'Printable A4 sheets',
  'Dark mode and search',
]
