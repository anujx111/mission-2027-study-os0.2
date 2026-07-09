import type { Metadata } from 'next'
import {
  subjects,
  phases,
  dailyRoutine,
  revisionSystem,
  rules,
  mockTargets,
  sectionTiming,
  milestones,
  examDay,
} from '@/lib/roadmap-data'
import {
  PrintToolbar,
  Sheet,
  SheetHeader,
  SheetFooter,
  MiniHeading,
} from '@/components/print/print-shell'

export const metadata: Metadata = {
  title: 'Roadmap A4 Sheets · Mission SSC CGL 2027',
  description: 'Printable A4 roadmap sheets for SSC CGL Tier-1 2027 preparation.',
}

const TOTAL = 4

const gradeColor: Record<string, string> = {
  S: '#b45309',
  'A+': '#1d2531',
  A: '#40506a',
  B: '#79818f',
  C: '#a6adb8',
}

function ChapterTable({ subjectId }: { subjectId: string }) {
  const subject = subjects.find((s) => s.id === subjectId)
  if (!subject) return null
  return (
    <div className="mb-3">
      <MiniHeading>
        {subject.name} — {subject.chapterCount}
      </MiniHeading>
      <p className="mb-1 text-[8.5px] italic text-[#5d6470]">
        Order logic: {subject.logic}
      </p>
      <table className="w-full border-collapse text-[8.5px] leading-snug">
        <thead>
          <tr className="bg-[#1d2531] text-left text-white">
            <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">#</th>
            <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Chapter</th>
            <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Grade</th>
            <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Q-trend</th>
            <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Days</th>
            <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">PYQ target</th>
            <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Mastery bar (done when…)</th>
          </tr>
        </thead>
        <tbody>
          {subject.chapters.map((ch) => (
            <tr key={ch.name} className="odd:bg-[#f7f4ec]">
              <td className="border border-[#ddd6c7] px-1 py-0.5 text-center">{ch.order}</td>
              <td className="border border-[#ddd6c7] px-1 py-0.5 font-semibold">{ch.name}</td>
              <td
                className="border border-[#ddd6c7] px-1 py-0.5 text-center font-bold"
                style={{ color: gradeColor[ch.grade] }}
              >
                {ch.grade}
              </td>
              <td className="border border-[#ddd6c7] px-1 py-0.5">{ch.trendQ}</td>
              <td className="border border-[#ddd6c7] px-1 py-0.5 text-center">{ch.days}</td>
              <td className="border border-[#ddd6c7] px-1 py-0.5 text-center">{ch.pyqTarget}</td>
              <td className="border border-[#ddd6c7] px-1 py-0.5">{ch.masteryBar}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function PrintRoadmapPage() {
  return (
    <main>
      <PrintToolbar
        title="Roadmap · A4 printable sheets (4 pages)"
        otherHref="/print/books"
        otherLabel="Book list sheet"
      />
      <div className="a4-stage">
        {/* ---- Sheet 1: Pattern + Phases + Daily system ---- */}
        <Sheet>
          <SheetHeader doc="The 13-Month Roadmap — Overview" page={1} totalPages={TOTAL} />

          <MiniHeading>Tier-1 exam pattern (official)</MiniHeading>
          <table className="mb-3 w-full border-collapse text-[9px]">
            <thead>
              <tr className="bg-[#1d2531] text-left text-white">
                <th className="border border-[#1d2531] px-1.5 py-0.5 font-semibold">Section</th>
                <th className="border border-[#1d2531] px-1.5 py-0.5 font-semibold">Questions</th>
                <th className="border border-[#1d2531] px-1.5 py-0.5 font-semibold">Marks</th>
                <th className="border border-[#1d2531] px-1.5 py-0.5 font-semibold">Time (locked)</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Reasoning (GI)', '25', '50', '15 min'],
                ['General Awareness', '25', '50', '15 min'],
                ['Quantitative Aptitude', '25', '50', '15 min'],
                ['English Comprehension', '25', '50', '15 min'],
                ['Total', '100', '200', '60 min · −0.50 per wrong answer'],
              ].map((row, i) => (
                <tr key={row[0]} className={i === 4 ? 'bg-[#efeae0] font-bold' : 'odd:bg-[#f7f4ec]'}>
                  {row.map((cell, j) => (
                    <td key={j} className="border border-[#ddd6c7] px-1.5 py-0.5">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <MiniHeading>The 5 phases (15 Jul 2026 → exam)</MiniHeading>
          <table className="mb-3 w-full border-collapse text-[8.5px] leading-snug">
            <thead>
              <tr className="bg-[#1d2531] text-left text-white">
                <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Phase</th>
                <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Dates</th>
                <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Goal</th>
                <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Exit criteria (phase done only when…)</th>
              </tr>
            </thead>
            <tbody>
              {phases.map((p) => (
                <tr key={p.number} className="odd:bg-[#f7f4ec]">
                  <td className="border border-[#ddd6c7] px-1 py-0.5 font-bold whitespace-nowrap">
                    {p.number}. {p.name}
                  </td>
                  <td className="border border-[#ddd6c7] px-1 py-0.5 whitespace-nowrap">{p.dates}</td>
                  <td className="border border-[#ddd6c7] px-1 py-0.5">{p.goal}</td>
                  <td className="border border-[#ddd6c7] px-1 py-0.5">{p.exitCriteria}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <MiniHeading>Standard study day</MiniHeading>
              <table className="w-full border-collapse text-[8.5px] leading-snug">
                <tbody>
                  {dailyRoutine.map((r) => (
                    <tr key={r.slot} className="odd:bg-[#f7f4ec]">
                      <td className="border border-[#ddd6c7] px-1 py-0.5 font-bold whitespace-nowrap align-top">{r.slot}</td>
                      <td className="border border-[#ddd6c7] px-1 py-0.5">{r.activity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div>
              <MiniHeading>1/7/30/90 revision engine</MiniHeading>
              <table className="w-full border-collapse text-[8.5px] leading-snug">
                <tbody>
                  {revisionSystem.map((r) => (
                    <tr key={r.interval} className="odd:bg-[#f7f4ec]">
                      <td className="border border-[#ddd6c7] px-1 py-0.5 font-bold whitespace-nowrap align-top">{r.interval}</td>
                      <td className="border border-[#ddd6c7] px-1 py-0.5">{r.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-1.5 rounded border border-[#b45309]/40 bg-[#fdf6ec] px-1.5 py-1 text-[8px] leading-snug">
                <span className="font-bold text-[#b45309]">70% rule: </span>
                a chapter is done only at 70%+ on its PYQ set (85–90% for high-accuracy Reasoning topics). Otherwise repeat.
              </p>
            </div>
          </div>
          <SheetFooter />
        </Sheet>

        {/* ---- Sheet 2: Quant + Reasoning ---- */}
        <Sheet>
          <SheetHeader doc="Chapter Plan — Quant & Reasoning" page={2} totalPages={TOTAL} />
          <ChapterTable subjectId="quant" />
          <ChapterTable subjectId="reasoning" />
          <p className="text-[8px] text-[#5d6470]">
            Grades: S = highest weight/priority · A+ high · A solid · B limited effort · C basics only, never over-invest.
          </p>
          <SheetFooter />
        </Sheet>

        {/* ---- Sheet 3: English + GA ---- */}
        <Sheet>
          <SheetHeader doc="Chapter Plan — English & General Awareness" page={3} totalPages={TOTAL} />
          <ChapterTable subjectId="english" />
          <ChapterTable subjectId="ga" />
          <p className="text-[8px] text-[#5d6470]">
            ★ Vocabulary and Current Affairs run 15 min daily from Day 1 — they compound and can never be crammed at the end.
          </p>
          <SheetFooter />
        </Sheet>

        {/* ---- Sheet 4: Mocks + Milestones + Rules + Exam day ---- */}
        <Sheet>
          <SheetHeader doc="Mocks, Milestones, Rules & Exam Day" page={4} totalPages={TOTAL} />

          <div className="mb-3 grid grid-cols-2 gap-3">
            <div>
              <MiniHeading>Mock targets</MiniHeading>
              <table className="w-full border-collapse text-[8.5px] leading-snug">
                <thead>
                  <tr className="bg-[#1d2531] text-left text-white">
                    <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Parameter</th>
                    <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Beginner</th>
                    <th className="border border-[#1d2531] px-1 py-0.5 font-semibold">Peak</th>
                  </tr>
                </thead>
                <tbody>
                  {mockTargets.map((r) => (
                    <tr key={r.param} className="odd:bg-[#f7f4ec]">
                      <td className="border border-[#ddd6c7] px-1 py-0.5 font-semibold">{r.param}</td>
                      <td className="border border-[#ddd6c7] px-1 py-0.5">{r.beginner}</td>
                      <td className="border border-[#ddd6c7] px-1 py-0.5 font-bold text-[#b45309]">{r.peak}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-1.5 text-[8px] leading-snug text-[#5d6470]">
                Sectionals from ~Month 5 · full mocks from ~Month 8 · every mock with the 15-min sectional lock ON · analysis depth over mock count.
              </p>
            </div>
            <div>
              <MiniHeading>Per-section timing strategy</MiniHeading>
              <table className="w-full border-collapse text-[8.5px] leading-snug">
                <tbody>
                  {sectionTiming.map((r) => (
                    <tr key={r.section} className="odd:bg-[#f7f4ec]">
                      <td className="border border-[#ddd6c7] px-1 py-0.5 font-bold whitespace-nowrap align-top">{r.section}</td>
                      <td className="border border-[#ddd6c7] px-1 py-0.5">{r.strategy}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <MiniHeading>Milestone checkpoints</MiniHeading>
          <table className="mb-3 w-full border-collapse text-[8.5px] leading-snug">
            <tbody>
              {milestones.map((m) => (
                <tr key={m.when} className="odd:bg-[#f7f4ec]">
                  <td className="border border-[#ddd6c7] px-1 py-0.5 font-bold whitespace-nowrap align-top">{m.when}</td>
                  <td className="border border-[#ddd6c7] px-1 py-0.5">{m.check}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <MiniHeading>The 12 non-negotiable rules</MiniHeading>
              <ol className="flex flex-col gap-0.5 text-[8px] leading-snug">
                {rules.map((r, i) => (
                  <li key={r.title} className="flex gap-1">
                    <span className="font-bold text-[#b45309]">{i + 1}.</span>
                    <span>
                      <span className="font-bold">{r.title}: </span>
                      {r.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <MiniHeading>Exam-day protocol</MiniHeading>
              <ul className="flex flex-col gap-0.5 text-[8px] leading-snug">
                {examDay.map((item) => (
                  <li key={item} className="flex gap-1">
                    <span className="font-bold text-[#b45309]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <SheetFooter />
        </Sheet>
      </div>
    </main>
  )
}
