import type { Metadata } from 'next'
import { PageShell, Prose } from '@/components/marketing/page-shell'

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How Mission 2027 Study OS uses cookies and local storage.',
}

export default function CookiesPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Cookie Policy"
      lede="Last updated: January 2026. We use the minimum storage necessary — no advertising or cross-site tracking cookies, ever."
    >
      <Prose>
        <section>
          <h2>1. What we store</h2>
          <ul className="mt-2">
            <li>
              <strong>Local storage (essential)</strong> — your study progress, trackers, notes and
              theme preference are kept in your browser&apos;s local storage so the app works
              offline and without an account.
            </li>
            <li>
              <strong>Authentication cookies (essential)</strong> — when you sign in, Clerk sets
              secure, httpOnly session cookies to keep you logged in safely.
            </li>
            <li>
              <strong>Payment session (essential)</strong> — Razorpay may set cookies during
              checkout to process your payment securely.
            </li>
            <li>
              <strong>Analytics (anonymous)</strong> — Vercel Analytics collects aggregate,
              cookie-free usage metrics that cannot identify you.
            </li>
          </ul>
        </section>
        <section>
          <h2>2. What we do not use</h2>
          <ul className="mt-2">
            <li>No advertising cookies.</li>
            <li>No cross-site tracking pixels.</li>
            <li>No selling of browsing data.</li>
          </ul>
        </section>
        <section>
          <h2>3. Managing storage</h2>
          <p className="mt-2">
            You can clear local storage from your browser settings (this erases local study data —
            sign in first if you want it preserved in the cloud). Blocking essential cookies will
            prevent sign-in and payments from working.
          </p>
        </section>
      </Prose>
    </PageShell>
  )
}
