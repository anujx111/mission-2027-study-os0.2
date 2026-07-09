import type { Metadata } from 'next'
import { StudyOS } from '@/components/os/study-os'
import { Hero } from '@/components/roadmap/hero'
import { ExamPattern } from '@/components/roadmap/exam-pattern'
import { Syllabus } from '@/components/roadmap/syllabus'
import { Timeline } from '@/components/roadmap/timeline'
import {
  DailySystem,
  RevisionEngine,
  MockStrategy,
  Milestones,
  ExamDayProtocol,
} from '@/components/roadmap/systems'
import { PrintLinks } from '@/components/roadmap/print-links'
import { Rules, Footer } from '@/components/roadmap/rules'

export const metadata: Metadata = {
  title: 'Dashboard',
  description:
    'Your SSC CGL Tier-1 command centre: progress, chapters, trackers, formulas and revision — all in one place.',
}

export default function AppPage() {
  return (
    <StudyOS
      roadmap={
        <>
          <Hero />
          <ExamPattern />
          <Syllabus />
          <Timeline />
          <DailySystem />
          <RevisionEngine />
          <MockStrategy />
          <Milestones />
          <ExamDayProtocol />
          <Rules />
          <PrintLinks />
          <Footer />
        </>
      }
    />
  )
}
