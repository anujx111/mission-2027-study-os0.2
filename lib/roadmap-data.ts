export type Grade = 'S' | 'A+' | 'A' | 'B' | 'C'
export type Difficulty = 'Easy' | 'Moderate' | 'Difficult' | 'Very Difficult'

export interface Chapter {
  order: number
  name: string
  grade: Grade
  difficulty: Difficulty
  trendQ: string
  days: string
  pyqTarget: number | string
  prerequisites: string
  masteryBar: string
  commonMistake: string
}

export interface SubjectPlan {
  id: string
  code: string
  name: string
  chapterCount: string
  logic: string
  primaryBooks: string
  chapters: Chapter[]
}

export const subjects: SubjectPlan[] = [
  {
    id: 'quant',
    code: 'Q',
    name: 'Quantitative Aptitude',
    chapterCount: '15 chapters',
    logic: 'Arithmetic → Algebra → Geometry → Trigonometry → DI (percentage-first chain)',
    primaryBooks: 'Rakesh Yadav Class Notes (concepts) + Kiran PYQ Maths (practice)',
    chapters: [
      { order: 1, name: 'Simplification & Approximation', grade: 'B', difficulty: 'Easy', trendQ: '1–2 (+ speed on all 25)', days: '3', pyqTarget: 80, prerequisites: 'None (Phase 0)', masteryBar: '25-Q set in under 12 min at 80%+; tables/squares to 30 memorised', commonMistake: 'BODMAS slips; weak tables' },
      { order: 2, name: 'Percentage', grade: 'S', difficulty: 'Easy', trendQ: '1–2 direct, ~8–10 dependent', days: '5', pyqTarget: 120, prerequisites: 'Simplification', masteryBar: '70%+ mixed PYQ set; fraction ↔ % conversions instant (1/8, 1/16…)', commonMistake: 'Base-value errors in successive %' },
      { order: 3, name: 'Ratio & Proportion', grade: 'A', difficulty: 'Easy', trendQ: '1–2 + heavy reuse', days: '4', pyqTarget: 90, prerequisites: 'Percentage', masteryBar: '70%+ PYQs; chain 3-part ratios fluently', commonMistake: 'Combined-ratio mishandling' },
      { order: 4, name: 'Average', grade: 'A', difficulty: 'Easy', trendQ: '1–2', days: '3', pyqTarget: 70, prerequisites: 'Percentage, Ratio', masteryBar: '70%+ PYQs incl. added/removed-value cases', commonMistake: 'Weighted-average confusion' },
      { order: 5, name: 'Profit, Loss & Discount', grade: 'A', difficulty: 'Moderate', trendQ: '1–2', days: '4', pyqTarget: 100, prerequisites: 'Percentage, Ratio', masteryBar: '70%+ PYQs incl. successive discount & marked price', commonMistake: 'CP vs SP base confusion' },
      { order: 6, name: 'Simple & Compound Interest', grade: 'A', difficulty: 'Moderate', trendQ: '1', days: '3', pyqTarget: 80, prerequisites: 'Percentage, P&L', masteryBar: '70%+ PYQs; CI−SI difference for 2/3 yrs derived fast', commonMistake: 'Half-yearly compounding errors' },
      { order: 7, name: 'Time & Work + Pipes', grade: 'A', difficulty: 'Moderate', trendQ: '1–2', days: '4', pyqTarget: 90, prerequisites: 'Ratio', masteryBar: '70%+ PYQs via LCM/efficiency method', commonMistake: 'Efficiency vs days inversion' },
      { order: 8, name: 'Time, Speed & Distance + Boats/Trains', grade: 'A', difficulty: 'Moderate', trendQ: '1–2', days: '4', pyqTarget: 90, prerequisites: 'Ratio, Time-Work · light DI starts here', masteryBar: '70%+ PYQs; relative speed & boats without hesitation', commonMistake: 'km/h ↔ m/s conversion' },
      { order: 9, name: 'Number System', grade: 'B', difficulty: 'Easy', trendQ: '1–2', days: '4', pyqTarget: 80, prerequisites: 'Simplification', masteryBar: '70%+ PYQs; divisibility & unit-digit patterns automatic', commonMistake: 'Remainder theorem errors' },
      { order: 10, name: 'Mixture & Alligation', grade: 'B', difficulty: 'Moderate', trendQ: '0–1', days: '3', pyqTarget: 60, prerequisites: 'Ratio, Average', masteryBar: '70%+ PYQs; alligation cross in under 30 sec', commonMistake: 'Wrong placement in cross' },
      { order: 11, name: 'Algebra (identities → equations)', grade: 'A+', difficulty: 'Moderate', trendQ: '2–3 (rising)', days: '6', pyqTarget: 120, prerequisites: 'Number System basics', masteryBar: '70%+ PYQs; identity family (a³±b³, a+1/a) on sight', commonMistake: 'Identities not memorised' },
      { order: 12, name: 'Geometry', grade: 'S', difficulty: 'Difficult', trendQ: '3–4 (highest in Quant)', days: '10', pyqTarget: 150, prerequisites: 'Algebra basics', masteryBar: '70%+ PYQs on triangles, circles, centres; theorems on sight', commonMistake: 'Not drawing the figure' },
      { order: 13, name: 'Mensuration (2D → 3D)', grade: 'A+', difficulty: 'Difficult', trendQ: '2–3', days: '8', pyqTarget: 120, prerequisites: 'Geometry', masteryBar: '70%+ PYQs; full 2D+3D formula sheet cold', commonMistake: 'CSA vs TSA vs volume mix-up' },
      { order: 14, name: 'Trigonometry + Heights & Distances', grade: 'A+', difficulty: 'Very Difficult', trendQ: '2–3', days: '9', pyqTarget: 120, prerequisites: 'Algebra identities, Geometry', masteryBar: '70%+ PYQs; standard-angle table instant recall', commonMistake: 'H&D diagram mistakes' },
      { order: 15, name: 'DI + Statistics basics', grade: 'A+', difficulty: 'Moderate', trendQ: '2–3 (heavy in Tier-2)', days: '6', pyqTarget: 100, prerequisites: '%, Ratio, Average all at 70%', masteryBar: 'Full DI set in ~6 min at 70%+; mean/median/mode/SD correct', commonMistake: 'Misreading the graph' },
    ],
  },
  {
    id: 'reasoning',
    code: 'R',
    name: 'Reasoning',
    chapterCount: '11 chapters',
    logic: 'Pattern → Logic → Spatial (visualisation topics kept last)',
    primaryBooks: 'Kiran PYQ Reasoning (practice-first subject; no concept book needed)',
    chapters: [
      { order: 1, name: 'Analogy', grade: 'S', difficulty: 'Easy', trendQ: '2–4 (highest)', days: '3', pyqTarget: 100, prerequisites: 'None', masteryBar: '90%+ on analogy PYQs (high-accuracy topic — higher bar)', commonMistake: 'Missing exact relationship type' },
      { order: 2, name: 'Classification', grade: 'A+', difficulty: 'Easy', trendQ: '1–2', days: '2', pyqTarget: 70, prerequisites: 'Analogy', masteryBar: '90%+ PYQs, fast', commonMistake: 'Over-thinking the odd one out' },
      { order: 3, name: 'Series (Number, Alphabet, Figural)', grade: 'A+', difficulty: 'Easy', trendQ: '2–3', days: '3', pyqTarget: 90, prerequisites: 'Analogy, Classification', masteryBar: '85%+ PYQs incl. mixed & figural series', commonMistake: 'Alphabet-position errors' },
      { order: 4, name: 'Coding–Decoding', grade: 'S', difficulty: 'Moderate', trendQ: '2–4 (rank-decider)', days: '4', pyqTarget: 110, prerequisites: 'Series', masteryBar: '90%+ PYQs across all coding types', commonMistake: 'Letter-position miscounting' },
      { order: 5, name: 'Blood Relation', grade: 'A', difficulty: 'Moderate', trendQ: '1–2', days: '2', pyqTarget: 70, prerequisites: 'None specific', masteryBar: '85%+ PYQs using a diagram method', commonMistake: 'Gender assumptions; no family tree' },
      { order: 6, name: 'Direction & Distance', grade: 'A', difficulty: 'Moderate', trendQ: '0–1', days: '2', pyqTarget: 60, prerequisites: 'Blood Relation (diagram skill)', masteryBar: '85%+ PYQs; Pythagoras shortest-distance handled', commonMistake: 'Left/right turn confusion' },
      { order: 7, name: 'Order, Ranking & Seating', grade: 'A', difficulty: 'Moderate', trendQ: '1–2', days: '3', pyqTarget: 80, prerequisites: 'Blood Relation, Direction', masteryBar: '80%+ PYQs; linear & circular arrangements', commonMistake: 'Missing either/or placements' },
      { order: 8, name: 'Syllogism + Venn Diagram', grade: 'A+', difficulty: 'Moderate', trendQ: '1–3', days: '3', pyqTarget: 90, prerequisites: 'Diagram/logic skills', masteryBar: '85%+ PYQs with Venn method every time', commonMistake: 'Assuming beyond the statements' },
      { order: 9, name: 'Mathematical Operations + Matrix', grade: 'A', difficulty: 'Moderate', trendQ: '1–2', days: '2', pyqTarget: 70, prerequisites: 'Simplification (Quant)', masteryBar: '85%+ PYQs', commonMistake: 'Sign-substitution errors' },
      { order: 10, name: 'Paper Folding + Mirror/Water Image', grade: 'B', difficulty: 'Difficult', trendQ: '0–2', days: '2', pyqTarget: 60, prerequisites: 'None (independent)', masteryBar: '75%+ PYQs (visualisation ceiling is lower)', commonMistake: 'Fold-axis mis-visualisation' },
      { order: 11, name: 'Dice, Cubes & Embedded Figures', grade: 'C', difficulty: 'Difficult', trendQ: '0–2 (low ROI)', days: '2', pyqTarget: 50, prerequisites: 'Paper Folding', masteryBar: 'Standard dice rules learned; move on even at 70% — never over-invest', commonMistake: 'Over-investing time here' },
    ],
  },
  {
    id: 'english',
    code: 'E',
    name: 'English Comprehension',
    chapterCount: '8 chapters + daily vocab',
    logic: 'Rules → Application → Comprehension (vocab runs daily in parallel, never as a block)',
    primaryBooks: 'Black Book (Nikhil Gupta) for grammar + vocab · Kiran PYQ English for practice',
    chapters: [
      { order: 1, name: 'Tenses', grade: 'A+', difficulty: 'Easy', trendQ: 'Foundational for ~5–6 grammar Q', days: '3', pyqTarget: 70, prerequisites: 'None', masteryBar: '85%+ on tense-based error PYQs', commonMistake: 'Perfect vs continuous confusion' },
      { order: 2, name: 'Nouns, Pronouns & Articles', grade: 'A', difficulty: 'Easy', trendQ: 'Part of error Q', days: '2', pyqTarget: 60, prerequisites: 'Tenses', masteryBar: '85%+ PYQs', commonMistake: 'Article-omission rules' },
      { order: 3, name: 'SV Agreement + Prepositions', grade: 'A+', difficulty: 'Easy', trendQ: 'Core of error Q', days: '3', pyqTarget: 90, prerequisites: 'Tenses, Nouns', masteryBar: '85%+ PYQs; verb-preposition pairs memorised', commonMistake: 'Collective-noun agreement' },
      { order: 4, name: 'Voice + Narration', grade: 'A', difficulty: 'Moderate', trendQ: '1–2 (more in Tier-2)', days: '3', pyqTarget: 70, prerequisites: 'Tenses', masteryBar: '80%+ PYQs', commonMistake: 'Modal-verb voice errors' },
      { order: 5, name: 'Error Spotting + Sentence Improvement', grade: 'A', difficulty: 'Moderate', trendQ: '4–6 combined', days: '4', pyqTarget: 120, prerequisites: 'All grammar (1–4)', masteryBar: '80%+ PYQs; error category identified instantly', commonMistake: 'Missing the "no error" option' },
      { order: 6, name: 'Fill Blanks + Cloze Test', grade: 'A+', difficulty: 'Moderate', trendQ: '4–5 (highest English topic)', days: '3', pyqTarget: 110, prerequisites: 'Grammar + ongoing vocab', masteryBar: '80%+ PYQs on full cloze passages', commonMistake: 'Ignoring passage context' },
      { order: 7, name: 'Para Jumbles', grade: 'B', difficulty: 'Difficult', trendQ: '1–2', days: '2', pyqTarget: 70, prerequisites: 'Grammar, Cloze', masteryBar: '75%+ PYQs via connector/pronoun-clue method', commonMistake: 'Not finding the opening sentence' },
      { order: 8, name: 'Reading Comprehension', grade: 'A', difficulty: 'Difficult', trendQ: 'Moderate Tier-1, heaviest Tier-2 (A+ there)', days: '5', pyqTarget: 100, prerequisites: 'All grammar + vocab', masteryBar: '80%+ PYQs; passage + questions in ~6–7 min', commonMistake: 'Inferring beyond the text' },
      { order: 9, name: 'Vocabulary (daily, parallel) ★', grade: 'S', difficulty: 'Easy', trendQ: '12–14 (highest English cluster)', days: '15 min daily', pyqTarget: '600+ words', prerequisites: 'None — starts Day 1', masteryBar: 'Never "finished" — 600+ words with spaced revision', commonMistake: 'Bulk cramming then forgetting' },
    ],
  },
  {
    id: 'ga',
    code: 'G',
    name: 'General Awareness',
    chapterCount: '6 areas + daily CA',
    logic: 'Logical/stable subjects → memory-heavy → dynamic (CA daily in parallel)',
    primaryBooks: 'Lucent GK (primary) + Fatman GK (revision) · Kiran PYQ GK · monthly CA compilation',
    chapters: [
      { order: 1, name: 'Polity', grade: 'A+', difficulty: 'Easy', trendQ: '3–4 (repeats heavily)', days: '8', pyqTarget: 150, prerequisites: 'None', masteryBar: '80%+ PYQs; key Articles & amendments reliable', commonMistake: 'Confusing Articles' },
      { order: 2, name: 'History (Ancient → Medieval → Modern)', grade: 'A+', difficulty: 'Easy', trendQ: '3–4', days: '9', pyqTarget: 150, prerequisites: 'None', masteryBar: '80%+ PYQs; Modern India timeline solid', commonMistake: 'Pure rote instead of linked events' },
      { order: 3, name: 'Geography (India → World)', grade: 'A', difficulty: 'Moderate', trendQ: '3–4', days: '8', pyqTarget: 130, prerequisites: 'None', masteryBar: '75%+ PYQs', commonMistake: 'River/tributary confusion' },
      { order: 4, name: 'General Science (Phy → Chem → Bio)', grade: 'S', difficulty: 'Moderate', trendQ: '6–7 (largest GA area)', days: '14', pyqTarget: 200, prerequisites: 'None', masteryBar: '80%+ PYQs; NCERT 6–10 science facts solid', commonMistake: 'Unit/SI errors' },
      { order: 5, name: 'Economics', grade: 'A', difficulty: 'Moderate', trendQ: '2–3', days: '6', pyqTarget: 110, prerequisites: 'Geography basics', masteryBar: '75%+ PYQs; budget/banking basics linked to CA', commonMistake: 'Terms learned in isolation' },
      { order: 6, name: 'Static GK + Govt Schemes', grade: 'B', difficulty: 'Easy', trendQ: '2–3', days: '5', pyqTarget: 100, prerequisites: 'None', masteryBar: '70%+ PYQs; revise via flashcards, never deep-dive', commonMistake: 'Over-investing in low-yield lists' },
      { order: 7, name: 'Current Affairs (daily, parallel) ★', grade: 'A+', difficulty: 'Moderate', trendQ: '3–5', days: '15 min daily', pyqTarget: 'Daily + monthly PDF', prerequisites: 'None — starts Day 1', masteryBar: 'Ongoing; last 12 months revised before exam', commonMistake: 'End-loading months of news' },
    ],
  },
]

export interface Phase {
  number: number
  name: string
  dates: string
  duration: string
  goal: string
  details: string[]
  exitCriteria: string
}

export const phases: Phase[] = [
  {
    number: 0,
    name: 'Foundation Week',
    dates: '15 – 21 Jul 2026',
    duration: '1 week',
    goal: 'Fix absolute basics and install the daily system before real topics begin.',
    details: [
      'Simplification & Approximation: tables, squares, cubes to 30, BODMAS fluency',
      'Set up trackers: error notebook, chapter tracker, revision calendar, mock log',
      'Start the two daily parallels: Vocabulary 15 min + Current Affairs 15 min (never skipped again)',
      'Install the morning routine: day opens with a 15-min no-notes recall of yesterday',
    ],
    exitCriteria: '25-Q simplification set under 12 min at 80%+ · all trackers created · daily habits running',
  },
  {
    number: 1,
    name: 'Concept Building',
    dates: '22 Jul – 30 Nov 2026',
    duration: '~19 weeks',
    goal: 'Build every concept from zero, one topic per week, in strict chain order.',
    details: [
      'Quant: Percentage → Ratio → Average → P&L → SI/CI → Time-Work → Speed-Distance → Number System → Mixture (light DI starts once %, Ratio, Average hit 70% — around Week 8)',
      'Reasoning: Analogy → Classification → Series → Coding — then logic chapters',
      'English: Tenses → Nouns/Articles → SV Agreement + Prepositions → Voice/Narration',
      'GA: Polity → History → Geography (statistics basics added at phase end)',
      'Every topic ends at 70%+ on its PYQ set — never move on early. Revise on the 1/7/30 rhythm from Day 1.',
    ],
    exitCriteria: 'All arithmetic + easy/moderate chapters at 70%+ · error notebook in daily use · zero missed vocab/CA days',
  },
  {
    number: 2,
    name: 'Advanced + Application',
    dates: '2 Dec 2026 – 15 Feb 2027',
    duration: '~11 weeks',
    goal: 'Conquer the toughest clusters and convert concepts into applied marks.',
    details: [
      'Quant: Algebra → Geometry → Mensuration → Trigonometry + H&D → DI capstone',
      'Reasoning: Syllogism+Venn, Ranking/Seating, Maths Ops, then spatial topics (minimal time on Dice/Cubes — grade C)',
      'English: Error Spotting → Cloze → Para Jumbles → Reading Comprehension',
      'GA: General Science (biggest GA block) → Economics → Static GK',
      'Topic-wise tests after every chapter · sectional mocks begin (15-min timer always ON) · light timing practice',
    ],
    exitCriteria: 'Entire 42-chapter syllabus covered once, every chapter at 70%+ · sectional mocks running for 2–3 subjects',
  },
  {
    number: 3,
    name: 'PYQ + Mocks',
    dates: '16 Feb – 31 May 2027',
    duration: '~15 weeks',
    goal: 'Turn knowledge into speed + accuracy. Mocks become the centre of the day.',
    details: [
      'Full mocks begin (from ~Month 8): weekly rhythm — Mon full mock · Tue deep analysis · Wed full/2 sectionals · Thu re-test weak Qs · Fri full mock · Sat heatmap update · Sun weekly revision',
      'Every mock with the 15-minute sectional lock ON — it is the single biggest strategic constraint',
      'Kiran PYQ sets timed, every question tagged, analysed twice, errors logged',
      'Computer Knowledge (Tier-2 qualifying) slotted here — low effort, do not touch it earlier',
      'Metric is analysis depth, NOT mock count. As many mocks as you can fully analyse.',
    ],
    exitCriteria: 'Score variance shrinking week-over-week · attempt order locked · accuracy ≥ 90% in strong sections',
  },
  {
    number: 4,
    name: 'Peak + Final Revision',
    dates: 'Jun 2027 → Exam',
    duration: 'final 4–6 weeks',
    goal: 'No new topics. Only revision, mocks, and consolidation. Enter calm and fast.',
    details: [
      'Final 60 days: full mock every alternate day, deep analysis on off days (~20–25 mocks)',
      'Final 30 days: full mock daily at the actual exam time slot; lighter analysis (30–45 min, new mistakes only)',
      'No new strategies in the last 2 weeks — stability over experiments',
      'Last 7 days: error notebook + formula sheets + Lucent quick passes, not fresh reading',
      'Last 24 hours: light scan of Black Book marked words + CA one-pagers; sleep on time',
    ],
    exitCriteria: 'Peak targets: 165–180+/200 · overall accuracy ≥ 92% · attempt order muscle memory',
  },
]

export const dailyRoutine = [
  { slot: 'Day start · 15 min', activity: 'Active recall — reproduce yesterday\u2019s topic from memory, no notes (testing effect: retrieval beats re-reading)' },
  { slot: 'Main block 1 · 2–3 h', activity: 'Current week\u2019s topic: concept → solved examples → practice set' },
  { slot: 'Vocabulary · 15 min', activity: 'Black Book words with spaced revision of old words — daily from Day 1, never as a block' },
  { slot: 'Current Affairs · 15 min', activity: 'Daily CA + one-page notes — cannot be crammed later, only compounded' },
  { slot: 'Main block 2 · 1–2 h', activity: 'PYQ practice on the current topic (timed once concepts settle)' },
  { slot: 'Day end · 20 min', activity: 'Error notebook entry + tick the 1/7/30/90 revision calendar' },
]

export const revisionSystem = [
  { interval: 'Day 1', action: 'Next-morning active recall of yesterday\u2019s topic (the non-negotiable 15-min slot)' },
  { interval: 'Day 7', action: 'Weekly review: re-solve 15–20 mixed questions from everything learned this week' },
  { interval: 'Day 30', action: 'Monthly consolidation: timed mini-test across the month\u2019s chapters + error-notebook sweep' },
  { interval: 'Day 90', action: 'Quarterly audit: full-syllabus-so-far test; anything under 70% goes back into the study queue' },
]

export const rules = [
  { title: '70% rule', text: 'A topic is done only at 70%+ on its PYQ practice set. Otherwise repeat — nothing stays half-understood. (High-accuracy Reasoning topics carry a 85–90% bar.)' },
  { title: 'Follow the chains', text: 'Never study a hard topic before its prerequisite. No Mensuration before Geometry, no Trigonometry before Algebra identities, no DI before %-Ratio-Average.' },
  { title: 'Weeks are a guide, not a deadline', text: 'Tough topic — take an extra day. Buffer is built into every phase length.' },
  { title: 'Consistency beats intensity', text: 'Steady daily hours across 13 months beats occasional exhausting marathons.' },
  { title: 'Revise on the 1/7/30/90 rhythm', text: 'Spaced retrieval (Ebbinghaus / spacing effect) is the difference between "studied once" and "recalled in the exam hall".' },
  { title: 'One error log, the whole journey', text: 'Every mistake goes in with its cause tag (concept / silly / speed / didn\u2019t know). Revise it before every mock.' },
  { title: 'Vocab + CA daily from Day 1', text: '15 minutes each, every single day. These compound and cannot be crammed later.' },
  { title: 'Sectional timer from the first mock', text: 'The 15-min lock is trained as a reflex, never discovered on exam day. Every mock runs with it ON.' },
  { title: 'Accuracy over blind attempts', text: 'With −0.50 negative marking, guess only when 2+ options are eliminated. Tier-2\u2019s −1.00 makes this discipline pay double later.' },
  { title: 'Analysis depth, not mock count', text: '40 deeply-analysed mocks beat 100 shallow ones. Mock count is a vanity metric; error-correction is the real engine.' },
  { title: 'Respect the grades', text: 'S and A+ chapters get priority time; B gets limited effort; C (Dice/Cubes) gets basics only — then stop.' },
  { title: 'One book per role', text: 'One concept book + one PYQ book per subject. A second book adds confusion, not marks.' },
]

export const mockTargets = [
  { param: 'Target score (of 200)', beginner: '120+', peak: '165–180+' },
  { param: 'Overall accuracy', beginner: '80%+', peak: '92%+' },
  { param: 'Attempts', beginner: '80–85', peak: '92–97' },
  { param: 'Analysis per mock', beginner: '2–3 h deep', peak: '30–45 min (new mistakes only)' },
]

export const sectionTiming = [
  { section: 'Reasoning', strategy: 'Fastest section for most aspirants — bank time mentally, but the lock means every section stands alone. Target 22–25 attempts.' },
  { section: 'General Awareness', strategy: 'Pure recall — no calculation. 8–10 min genuine need; use remaining time to mark-and-verify. Never "work out" a GK answer.' },
  { section: 'Quant', strategy: 'The pressure section. Attempt easy arithmetic first, park Geometry/Trig heavies, return in the final minutes.' },
  { section: 'English', strategy: 'Vocab + grammar first (fast marks), cloze next, RC last. A passage should never eat the section.' },
]

export const bookPlan = [
  { role: 'Maths concepts', book: 'Rakesh Yadav Class Notes (Arithmetic + Advanced)', note: 'The one real purchase — Kiran is PYQ-only and needs a concept companion.' },
  { role: 'All-subject PYQ practice', book: 'Kiran PYQ (Maths, Reasoning, English, GK)', note: 'The core practice engine for every subject.' },
  { role: 'English grammar + vocab', book: 'Black Book (Nikhil Gupta)', note: 'Covers grammar and the daily vocab habit. Skip SP Bakshi / Plinth to Paramount.' },
  { role: 'GA static', book: 'Lucent GK (primary) + Fatman GK (revision)', note: 'Lucent is the SSC standard; Fatman for quick second passes.' },
  { role: 'Current Affairs', book: 'Daily CA source + monthly compilation PDF', note: '15 min daily; monthly PDF for consolidation.' },
  { role: 'Mocks', book: 'Any major test series with sectional timer support', note: 'The platform matters less than the analysis loop.' },
]

export const milestones = [
  { when: 'End Jul 2026', check: 'Foundation done: simplification fast, trackers live, daily habits locked' },
  { when: 'End Sep 2026', check: 'Arithmetic %-chain complete at 70%+ · light DI started · Reasoning pattern chapters at 85%+' },
  { when: 'End Nov 2026', check: 'Phase 1 exit: all concept-building chapters at 70%+ · 100+ vocab-days unbroken' },
  { when: 'Mid Feb 2027', check: 'Full syllabus covered once · Geometry/Trig/Mensuration at 70%+ · sectional mocks running' },
  { when: 'End Mar 2027', check: 'First 10 full mocks analysed · attempt order chosen · score 120+' },
  { when: 'End May 2027', check: 'Score variance small · accuracy 90%+ · error notebook shrinking' },
  { when: 'Exam week', check: 'Peak: 165–180+ in mocks · no new material · exam-day protocol rehearsed' },
]

export const examDay = [
  'Reach the centre 90 min early with admit card, photo ID, and passport photos checked the night before',
  'Attempt order locked from mocks — never experiment in the real exam',
  'Per section: first pass on sure questions, second pass on 30-second candidates, skip the rest without guilt',
  'Guess only with 2+ options eliminated (−0.50 rule); leave true unknowns blank',
  'If panic hits: 10-second reset — eyes closed, one breath, next easy question. One bad question never becomes five.',
  'Section auto-closes at 15 min — when time is short, secure marks on easy questions instead of finishing a hard one',
]
