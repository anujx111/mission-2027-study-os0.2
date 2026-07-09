'use client'

import { useState } from 'react'

const topics = ['Support', 'Bug report', 'Refund request', 'Feedback', 'Other'] as const

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error('failed')
      setStatus('sent')
      form.reset()
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full rounded-md border border-border bg-card px-3 py-2 text-base outline-none transition-colors placeholder:text-muted-foreground focus:border-accent sm:text-sm'

  return (
    <form onSubmit={onSubmit} className="flex max-w-xl flex-col gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Name
          <input name="name" required maxLength={100} className={field} placeholder="Your name" />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Email
          <input
            name="email"
            type="email"
            required
            maxLength={200}
            className={field}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Topic
        <select name="topic" required className={field} defaultValue="Support">
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={6}
          className={`${field} resize-y`}
          placeholder="Tell us what's up — include your payment ID for refund requests."
        />
      </label>
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
        {status === 'sent' ? (
          <p role="status" className="text-sm text-accent">
            Message sent — we&apos;ll get back to you soon.
          </p>
        ) : null}
        {status === 'error' ? (
          <p role="alert" className="text-sm text-destructive">
            Could not send. Please try again in a minute.
          </p>
        ) : null}
      </div>
    </form>
  )
}
