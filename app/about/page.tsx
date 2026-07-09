import type { Metadata } from 'next'
import { PageShell, Prose } from '@/components/marketing/page-shell'

export const metadata: Metadata = {
  title: 'About',
  description:
    'About Mission 2027 Study OS — its mission, vision and the creator behind the complete SSC CGL Tier-1 preparation system.',
}

export default function AboutPage() {
  return (
    <PageShell
      kicker="About us"
      title="Built by an aspirant, for aspirants."
      lede="Mission 2027 Study OS exists because SSC CGL preparation should not require juggling five PDFs, three spreadsheets and a wall of sticky notes."
    >
      <Prose>
        <section id="mission">
          <h2>Our mission</h2>
          <p className="mt-2">
            To give every SSC CGL aspirant a single, complete, honest preparation
            system — one that grades every chapter by real PYQ data, schedules
            revision scientifically, and tracks progress without friction. No
            fluff, no fifty resources, no confusion about what to do today.
          </p>
        </section>
        <section id="vision">
          <h2>Our vision</h2>
          <p className="mt-2">
            A future where a serious aspirant in any town in India, with any
            device, can prepare at the level of the best coaching institutes —
            using one free roadmap and one focused app. Selection should depend
            on discipline, not on access.
          </p>
        </section>
        <section id="creator">
          <h2>About the creator</h2>
          <p className="mt-2">
            Mission 2027 Study OS is designed and developed by <strong>Anuj</strong>,
            who built it while preparing for SSC CGL 2027. What started as a
            personal roadmap PDF became a full study operating system — first for
            one aspirant, now for everyone on the same journey. Every grade,
            every revision interval and every tracker in this app is something
            Anuj uses in his own preparation.
          </p>
        </section>
        <section>
          <h2>What we believe</h2>
          <ul className="mt-2">
            <li>One book per role. One app for everything else.</li>
            <li>Retention beats coverage — revision is scheduled, not hoped for.</li>
            <li>The core roadmap stays free forever.</li>
            <li>Your data belongs to you — export or delete it anytime.</li>
          </ul>
        </section>
      </Prose>
    </PageShell>
  )
}
