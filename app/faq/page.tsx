import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/marketing/page-shell'

export const metadata: Metadata = {
  title: 'FAQ & Support',
  description:
    'Frequently asked questions about Mission 2027 Study OS — accounts, premium plans, cloud sync, refunds and the SSC CGL roadmap.',
}

const faqs: { q: string; a: string }[] = [
  {
    q: 'Is the roadmap really free?',
    a: 'Yes. The complete 42-chapter roadmap, all formulas, the revision engine and the printable A4 sheets are free forever. Premium only adds convenience features like cloud sync, unlimited trackers and analytics.',
  },
  {
    q: 'Do I need an account to use the app?',
    a: 'No. Without an account everything is stored locally on your device. Create an account when you want your progress to sync across phone, laptop and tablet.',
  },
  {
    q: 'Which exams does this cover?',
    a: 'The system is built specifically for SSC CGL Tier-1 (2027 cycle), but the syllabus overlaps heavily with CHSL, CPO and MTS — many aspirants use it for those too.',
  },
  {
    q: 'How does cloud sync work?',
    a: 'When you are signed in, every change — chapter progress, trackers, notes, bookmarks — is automatically saved to your account within seconds and appears on any device where you sign in.',
  },
  {
    q: 'What payment methods do you support?',
    a: 'UPI, credit cards, debit cards, net banking and popular wallets, all processed securely by Razorpay. We never see or store your card details.',
  },
  {
    q: 'What is your refund policy?',
    a: 'Monthly plans can be cancelled anytime and stop renewing. Yearly and lifetime plans have a 7-day no-questions refund window from the date of purchase. See the refund policy page for full details.',
  },
  {
    q: 'Is my study data private?',
    a: 'Yes. Your progress, notes and trackers are visible only to you. We do not sell data, show ads, or share your information with third parties. See the privacy policy.',
  },
  {
    q: 'The exam pattern changed — will the roadmap update?',
    a: 'Yes. The roadmap is versioned (see Version History) and updated whenever SSC releases official changes. Premium users are notified automatically.',
  },
  {
    q: 'How do I contact support?',
    a: 'Use the contact page or email us directly. Premium users get priority responses, usually within 24 hours.',
  },
]

export default function FaqPage() {
  return (
    <PageShell
      kicker="FAQ & support"
      title="Questions, answered."
      lede="Everything aspirants usually ask before starting. Something missing? Contact us and we will add it here."
    >
      <div className="flex max-w-3xl flex-col gap-3">
        {faqs.map((f) => (
          <details
            key={f.q}
            className="group rounded-lg border border-border bg-card p-5 open:shadow-sm"
          >
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="flex items-center justify-between gap-4">
                {f.q}
                <span
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Still stuck?{' '}
        <Link href="/contact" className="text-accent underline underline-offset-2">
          Contact us
        </Link>{' '}
        — we reply to every message.
      </p>
    </PageShell>
  )
}
