import type { Metadata } from 'next'
import { PageShell } from '@/components/marketing/page-shell'
import { CheckoutButton } from '@/components/saas/checkout-button'
import { PLANS, FREE_FEATURES } from '@/lib/saas-config'

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Mission 2027 Study OS pricing: the complete roadmap is free forever. Premium adds cloud sync, unlimited trackers, analytics and planners.',
}

export default function PricingPage() {
  return (
    <PageShell
      kicker="Pricing"
      title="Free to study. Premium to go faster."
      lede="Every chapter, formula and printable sheet is free forever. Premium is for aspirants who want their progress everywhere, analysed and planned."
    >
      <div className="grid gap-4 lg:grid-cols-4">
        {/* Free plan */}
        <div className="rounded-lg border border-border bg-card p-6">
          <p className="text-sm font-semibold">Free</p>
          <p className="mt-2 font-serif text-3xl font-bold">
            {'₹'}0<span className="text-sm font-normal text-muted-foreground"> forever</span>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">Everything you need to start.</p>
          <ul className="mt-5 flex flex-col gap-2 text-sm text-foreground/90">
            {FREE_FEATURES.map((f) => (
              <li key={f} className="flex gap-2">
                <span aria-hidden="true" className="text-accent">
                  ✓
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={`flex flex-col rounded-lg border p-6 ${
              p.highlighted ? 'border-accent bg-card shadow-md' : 'border-border bg-card'
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">{p.name}</p>
              {p.highlighted ? (
                <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-foreground">
                  Popular
                </span>
              ) : null}
            </div>
            <p className="mt-2 font-serif text-3xl font-bold">
              {'₹'}
              {p.price}
              <span className="text-sm font-normal text-muted-foreground">{p.period}</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
            <ul className="mt-5 flex flex-1 flex-col gap-2 text-sm text-foreground/90">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span aria-hidden="true" className="text-accent">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <CheckoutButton planId={p.id} planName={p.name} highlighted={p.highlighted} />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-10 rounded-lg border border-border bg-secondary p-6 text-sm leading-relaxed text-secondary-foreground">
        <p className="font-semibold">Payments &amp; refunds</p>
        <p className="mt-1 text-muted-foreground">
          Payments are processed securely by Razorpay (UPI, cards, net banking and wallets).
          Monthly and yearly plans can be cancelled anytime. See our{' '}
          <a href="/refunds" className="text-accent underline underline-offset-2">
            refund policy
          </a>{' '}
          for details.
        </p>
      </div>
    </PageShell>
  )
}
