import type { Metadata } from 'next'
import { bookPlan, subjects } from '@/lib/roadmap-data'
import {
  PrintToolbar,
  Sheet,
  SheetHeader,
  SheetFooter,
  MiniHeading,
} from '@/components/print/print-shell'

export const metadata: Metadata = {
  title: 'Book List A4 Sheet · Mission SSC CGL 2027',
  description: 'Printable A4 book list sheet for SSC CGL Tier-1 2027 preparation.',
}

const avoidList = [
  { book: 'SP Bakshi / Plinth to Paramount (English)', reason: 'Black Book alone covers the role — a second grammar book adds confusion, not marks.' },
  { book: 'RS Aggarwal (Maths)', reason: 'Not SSC-pattern focused; Rakesh Yadav + Kiran cover concept and practice completely.' },
  { book: 'Multiple GK compilations', reason: 'Lucent (primary) + Fatman (revision) is the complete static-GK stack. More books = shallower passes.' },
  { book: 'Coaching modules on top of books', reason: 'Duplicate role. If you have the six resources below, modules are extra weight.' },
  { book: 'A second test series', reason: 'One series, fully analysed, beats two series half-analysed. Analysis depth is the metric.' },
]

const usage = [
  { book: 'Rakesh Yadav Class Notes', how: 'Read the concept + solved examples for the current chapter first, then immediately move to the same chapter in Kiran PYQ. Never read ahead of your chain position.' },
  { book: 'Kiran PYQ (all 4 subjects)', how: 'The daily practice engine. Untimed while learning; timed sets once the concept settles. Every chapter must hit its 70%+ mastery bar here before you move on.' },
  { book: 'Black Book (Nikhil Gupta)', how: '15 min vocab daily from Day 1 with spaced revision of old words. Grammar chapters follow the English chain order (Tenses first).' },
  { book: 'Lucent GK', how: 'Primary static-GK read in the GA chain order (Polity → History → Geography → Science → Economics). Mark high-yield lines on the first pass.' },
  { book: 'Fatman GK', how: 'Revision-only tool for quick second and third passes over marked material — never a first read.' },
  { book: 'CA source + monthly PDF', how: '15 min daily + monthly consolidation. Before the exam, revise the last 12 months from the monthly PDFs only.' },
]

export default function PrintBooksPage() {
  return (
    <main>
      <PrintToolbar
        title="Book list · A4 printable sheet (1 page)"
        otherHref="/print/roadmap"
        otherLabel="Roadmap sheets"
      />
      <div className="a4-stage">
        <Sheet>
          <SheetHeader doc="The Complete Book List — One Book Per Role" page={1} totalPages={1} />

          <MiniHeading>The only 6 resources you need</MiniHeading>
          <table className="mb-3 w-full border-collapse text-[9px] leading-snug">
            <thead>
              <tr className="bg-[#1d2531] text-left text-white">
                <th className="border border-[#1d2531] px-1.5 py-1 font-semibold">Role</th>
                <th className="border border-[#1d2531] px-1.5 py-1 font-semibold">Book / resource</th>
                <th className="border border-[#1d2531] px-1.5 py-1 font-semibold">Why this one</th>
              </tr>
            </thead>
            <tbody>
              {bookPlan.map((r) => (
                <tr key={r.role} className="odd:bg-[#f7f4ec]">
                  <td className="border border-[#ddd6c7] px-1.5 py-1 font-bold align-top whitespace-nowrap">{r.role}</td>
                  <td className="border border-[#ddd6c7] px-1.5 py-1 font-semibold align-top">{r.book}</td>
                  <td className="border border-[#ddd6c7] px-1.5 py-1 align-top">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <MiniHeading>Subject → book mapping</MiniHeading>
          <table className="mb-3 w-full border-collapse text-[9px] leading-snug">
            <thead>
              <tr className="bg-[#1d2531] text-left text-white">
                <th className="border border-[#1d2531] px-1.5 py-1 font-semibold">Subject</th>
                <th className="border border-[#1d2531] px-1.5 py-1 font-semibold">Books used</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((s) => (
                <tr key={s.id} className="odd:bg-[#f7f4ec]">
                  <td className="border border-[#ddd6c7] px-1.5 py-1 font-bold align-top whitespace-nowrap">{s.name}</td>
                  <td className="border border-[#ddd6c7] px-1.5 py-1 align-top">{s.primaryBooks}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <MiniHeading>How to use each resource</MiniHeading>
          <table className="mb-3 w-full border-collapse text-[8.5px] leading-snug">
            <tbody>
              {usage.map((r) => (
                <tr key={r.book} className="odd:bg-[#f7f4ec]">
                  <td className="border border-[#ddd6c7] px-1.5 py-1 font-bold align-top whitespace-nowrap">{r.book}</td>
                  <td className="border border-[#ddd6c7] px-1.5 py-1 align-top">{r.how}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <MiniHeading>Do NOT buy (role already filled)</MiniHeading>
          <table className="w-full border-collapse text-[8.5px] leading-snug">
            <tbody>
              {avoidList.map((r) => (
                <tr key={r.book} className="odd:bg-[#f7f4ec]">
                  <td className="border border-[#ddd6c7] px-1.5 py-1 font-bold align-top">{r.book}</td>
                  <td className="border border-[#ddd6c7] px-1.5 py-1 align-top">{r.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-3 rounded border border-[#b45309]/40 bg-[#fdf6ec] px-2 py-1.5 text-[9px] leading-snug">
            <span className="font-bold text-[#b45309]">The one rule: </span>
            one concept book + one PYQ book per subject. If a new purchase fills a role already on this sheet, do not buy it — a second book for the same role adds confusion, not marks.
          </p>

          <SheetFooter />
        </Sheet>
      </div>
    </main>
  )
}
