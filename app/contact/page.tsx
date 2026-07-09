import type { Metadata } from 'next'
import { PageShell } from '@/components/marketing/page-shell'
import { ContactForm } from '@/components/saas/contact-form'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact the Mission 2027 Study OS team — support, feedback, refunds and partnership queries.',
}

export default function ContactPage() {
  return (
    <PageShell
      kicker="Contact us"
      title="We reply to every message."
      lede="Support questions, bug reports, refund requests, feedback or just a doubt about the roadmap — send it across."
    >
      <div className="grid gap-10 md:grid-cols-[1fr_280px]">
        <ContactForm />
        <aside className="flex flex-col gap-6 text-sm">
          <div>
            <p className="font-semibold">Support</p>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              Free users: within 2–3 days.
              <br />
              Premium users: priority, usually within 24 hours.
            </p>
          </div>
          <div>
            <p className="font-semibold">Refunds</p>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              Mention your payment ID and registered email. See the refund policy for eligibility.
            </p>
          </div>
          <div>
            <p className="font-semibold">Creator</p>
            <p className="mt-1 leading-relaxed text-muted-foreground">
              Mission 2027 Study OS is designed and developed by Anuj.
            </p>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}
