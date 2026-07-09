import type { Metadata } from 'next'
import { PageShell, Prose } from '@/components/marketing/page-shell'

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Refund and cancellation policy for Mission 2027 Study OS premium plans.',
}

export default function RefundsPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Refund Policy"
      lede="Last updated: January 2026. Fair and simple: a 7-day no-questions window on yearly and lifetime plans, cancel-anytime on monthly."
    >
      <Prose>
        <section>
          <h2>1. Monthly plan</h2>
          <p className="mt-2">
            Cancel anytime from Settings — your plan will not renew and premium access continues
            until the end of the paid month. Because the commitment is small, monthly payments are
            not refunded once charged, except where required by law or for duplicate charges.
          </p>
        </section>
        <section>
          <h2>2. Yearly and lifetime plans</h2>
          <p className="mt-2">
            Full refund within <strong>7 days</strong> of purchase, no questions asked. After 7
            days, yearly plans may be refunded pro-rata at our discretion for genuine hardship
            cases; lifetime plans are non-refundable after the window.
          </p>
        </section>
        <section>
          <h2>3. Duplicate or failed payments</h2>
          <p className="mt-2">
            Duplicate charges are refunded in full automatically. If money was deducted but premium
            was not activated, contact us with the Razorpay payment ID — we will refund or activate
            within 3 working days.
          </p>
        </section>
        <section>
          <h2>4. How to request</h2>
          <ul className="mt-2">
            <li>Use the contact page with topic &quot;Refund request&quot;.</li>
            <li>Include your registered email and Razorpay payment ID.</li>
            <li>Refunds are processed to the original payment method within 5–7 working days.</li>
          </ul>
        </section>
      </Prose>
    </PageShell>
  )
}
