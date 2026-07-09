import type { Metadata } from 'next'
import { PageShell, Prose } from '@/components/marketing/page-shell'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Mission 2027 Study OS collects, uses and protects your data.',
}

export default function PrivacyPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Privacy Policy"
      lede="Last updated: January 2026. The short version: your study data is yours, we collect the minimum needed to run the service, and we never sell it."
    >
      <Prose>
        <section>
          <h2>1. What we collect</h2>
          <ul className="mt-2">
            <li>
              <strong>Account data</strong> — name, email and profile photo, provided via your
              sign-in method (Google, Apple or email), managed by our authentication provider Clerk.
            </li>
            <li>
              <strong>Study data</strong> — chapter progress, trackers, notes, bookmarks and streaks,
              stored so we can sync it across your devices.
            </li>
            <li>
              <strong>Payment data</strong> — plan, amount and payment status from Razorpay. We never
              see or store your card number, UPI PIN or banking credentials.
            </li>
            <li>
              <strong>Technical data</strong> — anonymous usage analytics (page views, performance)
              to improve the product.
            </li>
          </ul>
        </section>
        <section>
          <h2>2. How we use it</h2>
          <ul className="mt-2">
            <li>To provide and sync your study workspace across devices.</li>
            <li>To process subscriptions and send payment receipts.</li>
            <li>To respond to support requests.</li>
            <li>To fix bugs and improve performance.</li>
          </ul>
        </section>
        <section>
          <h2>3. What we never do</h2>
          <ul className="mt-2">
            <li>We never sell your personal data.</li>
            <li>We never show third-party ads.</li>
            <li>We never share your study data with anyone.</li>
          </ul>
        </section>
        <section>
          <h2>4. Where data lives</h2>
          <p className="mt-2">
            Without an account, all data stays in your browser&apos;s local storage and never leaves
            your device. With an account, study data is stored in our Supabase database and
            authentication data with Clerk, both protected by industry-standard encryption.
          </p>
        </section>
        <section>
          <h2>5. Your rights</h2>
          <p className="mt-2">
            You can export your data, correct it, or delete your account and all associated data at
            any time from Settings, or by contacting us. Deletion is permanent and completed within
            30 days.
          </p>
        </section>
        <section>
          <h2>6. Contact</h2>
          <p className="mt-2">
            Questions about privacy? Reach us via the contact page. Data controller: Mission 2027
            Study OS (Anuj).
          </p>
        </section>
      </Prose>
    </PageShell>
  )
}
