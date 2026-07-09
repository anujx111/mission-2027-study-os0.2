import type { Metadata } from 'next'
import { PageShell, Prose } from '@/components/marketing/page-shell'

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Important disclaimers about Mission 2027 Study OS content and affiliations.',
}

export default function DisclaimerPage() {
  return (
    <PageShell
      kicker="Legal"
      title="Disclaimer"
      lede="Read this before relying on any content in the app."
    >
      <Prose>
        <section>
          <h2>1. Not affiliated with SSC</h2>
          <p className="mt-2">
            Mission 2027 Study OS is an independent study tool. We are not affiliated with,
            endorsed by, or connected to the Staff Selection Commission (SSC) or any government
            body. Always verify exam patterns, dates and eligibility against the official
            notification at ssc.gov.in.
          </p>
        </section>
        <section>
          <h2>2. No outcome guarantee</h2>
          <p className="mt-2">
            The roadmap reflects honest analysis of previous-year questions and proven study
            methods, but selection depends on your effort, the competition and the exam itself. No
            tool can guarantee a result.
          </p>
        </section>
        <section>
          <h2>3. Book recommendations</h2>
          <p className="mt-2">
            Book names (Kiran, Lucent, Rakesh Yadav, Black Book and others) are trademarks of their
            respective publishers, mentioned only as study recommendations. We earn no commission
            and have no partnership with any publisher.
          </p>
        </section>
        <section>
          <h2>4. Content accuracy</h2>
          <p className="mt-2">
            PYQ counts, weightages and grades are based on publicly available analysis of the
            2020–2026 papers and are approximations meant for prioritisation, not official
            statistics.
          </p>
        </section>
      </Prose>
    </PageShell>
  )
}
