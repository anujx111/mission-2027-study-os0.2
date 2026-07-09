import type { TrackerId } from '@/lib/study-store'

export interface TrackerColumn {
  key: string
  label: string
  type: 'text' | 'number' | 'date' | 'check' | 'select'
  options?: string[]
  width?: string
}

export interface TrackerDef {
  id: TrackerId
  name: string
  description: string
  columns: TrackerColumn[]
}

export const trackerDefs: TrackerDef[] = [
  {
    id: 'daily',
    name: 'Daily Tracker',
    description: 'One row per study day — topic, hours, and the three daily non-negotiables.',
    columns: [
      { key: 'date', label: 'Date', type: 'date', width: 'w-36' },
      { key: 'topic', label: 'Topic studied', type: 'text' },
      { key: 'hours', label: 'Hours', type: 'number', width: 'w-20' },
      { key: 'recall', label: 'Recall 15m', type: 'check', width: 'w-24' },
      { key: 'vocab', label: 'Vocab 15m', type: 'check', width: 'w-24' },
      { key: 'ca', label: 'CA 15m', type: 'check', width: 'w-24' },
      { key: 'notes', label: 'Notes', type: 'text' },
    ],
  },
  {
    id: 'weekly',
    name: 'Weekly Tracker',
    description: 'Weekly review — what was covered and what goes back into the queue.',
    columns: [
      { key: 'week', label: 'Week of', type: 'date', width: 'w-36' },
      { key: 'focus', label: 'Focus topics', type: 'text' },
      { key: 'pyq', label: 'PYQs solved', type: 'number', width: 'w-28' },
      { key: 'accuracy', label: 'Accuracy %', type: 'number', width: 'w-28' },
      { key: 'backlog', label: 'Backlog / repeat', type: 'text' },
      { key: 'review', label: 'Day-7 review done', type: 'check', width: 'w-32' },
    ],
  },
  {
    id: 'monthly',
    name: 'Monthly Tracker',
    description: 'Monthly consolidation — mini-test score and error-notebook sweep.',
    columns: [
      { key: 'month', label: 'Month', type: 'text', width: 'w-32' },
      { key: 'chapters', label: 'Chapters completed', type: 'text' },
      { key: 'minitest', label: 'Mini-test %', type: 'number', width: 'w-28' },
      { key: 'sweep', label: 'Error sweep done', type: 'check', width: 'w-32' },
      { key: 'remarks', label: 'Remarks', type: 'text' },
    ],
  },
  {
    id: 'mock',
    name: 'Mock Tracker',
    description: 'Every full/sectional mock — score, accuracy, weak section, analysis status.',
    columns: [
      { key: 'date', label: 'Date', type: 'date', width: 'w-36' },
      { key: 'name', label: 'Mock name', type: 'text' },
      { key: 'type', label: 'Type', type: 'select', options: ['Full', 'Sectional'], width: 'w-28' },
      { key: 'score', label: 'Score /200', type: 'number', width: 'w-28' },
      { key: 'attempts', label: 'Attempts', type: 'number', width: 'w-24' },
      { key: 'accuracy', label: 'Accuracy %', type: 'number', width: 'w-28' },
      { key: 'weak', label: 'Weakest section', type: 'select', options: ['Quant', 'Reasoning', 'English', 'GA'], width: 'w-32' },
      { key: 'analysed', label: 'Analysed', type: 'check', width: 'w-24' },
    ],
  },
  {
    id: 'pyq',
    name: 'PYQ Tracker',
    description: 'Chapter-wise PYQ sets — the 70% rule lives here.',
    columns: [
      { key: 'date', label: 'Date', type: 'date', width: 'w-36' },
      { key: 'subject', label: 'Subject', type: 'select', options: ['Quant', 'Reasoning', 'English', 'GA'], width: 'w-32' },
      { key: 'chapter', label: 'Chapter', type: 'text' },
      { key: 'questions', label: 'Qs', type: 'number', width: 'w-20' },
      { key: 'correct', label: 'Correct', type: 'number', width: 'w-24' },
      { key: 'accuracy', label: 'Accuracy %', type: 'number', width: 'w-28' },
      { key: 'retest', label: 'Re-test needed', type: 'check', width: 'w-32' },
    ],
  },
  {
    id: 'revision',
    name: 'Revision Tracker',
    description: 'The 1/7/30/90 engine — log each revision cycle and its recall quality.',
    columns: [
      { key: 'date', label: 'Date', type: 'date', width: 'w-36' },
      { key: 'topic', label: 'Topic', type: 'text' },
      { key: 'cycle', label: 'Cycle', type: 'select', options: ['Day 1', 'Day 7', 'Day 30', 'Day 90'], width: 'w-28' },
      { key: 'quality', label: 'Recall quality', type: 'select', options: ['Strong', 'OK', 'Weak'], width: 'w-32' },
      { key: 'next', label: 'Next due', type: 'date', width: 'w-36' },
    ],
  },
]

export function getTrackerDef(id: TrackerId): TrackerDef {
  return trackerDefs.find((t) => t.id === id) ?? trackerDefs[0]
}
