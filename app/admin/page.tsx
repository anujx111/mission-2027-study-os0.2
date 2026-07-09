import type { Metadata } from 'next'
import Link from 'next/link'
import { currentUser } from '@clerk/nextjs/server'
import { supabaseAdmin } from '@/lib/supabase/admin'
import { adminEmails, clerkEnabled, supabaseEnabled } from '@/lib/saas-config'
import { createAnnouncement, toggleAnnouncement, updateTicketStatus } from './actions'

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
}

export const dynamic = 'force-dynamic'

function Card({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-serif text-2xl font-semibold">{value}</p>
    </div>
  )
}

function Denied({ reason }: { reason: string }) {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-serif text-2xl font-semibold">Admin panel</h1>
      <p className="text-sm leading-relaxed text-muted-foreground">{reason}</p>
      <Link href="/" className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
        Back to home
      </Link>
    </main>
  )
}

export default async function AdminPage() {
  if (!clerkEnabled()) {
    return (
      <Denied reason="Authentication is not configured yet. Add your Clerk keys (see .env.example and DEPLOYMENT.md), sign in with an email listed in ADMIN_EMAILS, and this panel will unlock." />
    )
  }
  const user = await currentUser()
  const email = user?.primaryEmailAddress?.emailAddress?.toLowerCase()
  if (!email) {
    return <Denied reason="Please sign in first, then reopen /admin." />
  }
  if (!adminEmails().includes(email)) {
    return <Denied reason="This account is not an admin. Add your email to the ADMIN_EMAILS environment variable to get access." />
  }
  if (!supabaseEnabled()) {
    return (
      <Denied reason="Supabase is not configured, so there is no data to manage yet. Add your Supabase keys and run scripts/001_saas_schema.sql." />
    )
  }

  const db = supabaseAdmin()!
  const [users, payments, subs, tickets, announcements] = await Promise.all([
    db.from('user_state').select('user_id, email, name, updated_at').order('updated_at', { ascending: false }).limit(50),
    db.from('payments').select('*').order('created_at', { ascending: false }).limit(50),
    db.from('subscriptions').select('*').order('updated_at', { ascending: false }).limit(50),
    db.from('support_tickets').select('*').order('created_at', { ascending: false }).limit(50),
    db.from('announcements').select('*').order('created_at', { ascending: false }).limit(20),
  ])

  const captured = (payments.data ?? []).filter((p) => p.status === 'captured')
  const revenue = captured.reduce((sum, p) => sum + (p.amount ?? 0), 0) / 100
  const activeSubs = (subs.data ?? []).filter((s) => s.status === 'active').length
  const openTickets = (tickets.data ?? []).filter((t) => t.status !== 'resolved').length

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Admin</p>
          <h1 className="mt-1 font-serif text-3xl font-semibold">Command centre</h1>
          <p className="mt-1 text-sm text-muted-foreground">Signed in as {email}</p>
        </div>
        <Link href="/app" className="rounded-md border border-border px-4 py-2 text-sm font-semibold">
          Open Study OS
        </Link>
      </header>

      {/* analytics */}
      <section aria-label="Analytics" className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Card label="Synced users" value={String(users.data?.length ?? 0)} />
        <Card label="Revenue (INR)" value={`₹${revenue.toLocaleString('en-IN')}`} />
        <Card label="Active plans" value={String(activeSubs)} />
        <Card label="Open tickets" value={String(openTickets)} />
      </section>

      {/* support tickets */}
      <section aria-labelledby="tickets-h" className="mt-10">
        <h2 id="tickets-h" className="font-serif text-xl font-semibold">Support tickets</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-3 py-2 font-semibold">From</th>
                <th className="px-3 py-2 font-semibold">Topic</th>
                <th className="px-3 py-2 font-semibold">Message</th>
                <th className="px-3 py-2 font-semibold">Status</th>
                <th className="px-3 py-2 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {(tickets.data ?? []).length === 0 ? (
                <tr><td colSpan={5} className="px-3 py-6 text-center text-muted-foreground">No tickets yet.</td></tr>
              ) : (
                (tickets.data ?? []).map((t) => (
                  <tr key={t.id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2">
                      <p className="font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.email}</p>
                    </td>
                    <td className="px-3 py-2">{t.topic}</td>
                    <td className="max-w-xs px-3 py-2 text-xs leading-relaxed text-muted-foreground">{t.message}</td>
                    <td className="px-3 py-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${t.status === 'resolved' ? 'bg-secondary text-secondary-foreground' : 'bg-accent text-accent-foreground'}`}>
                        {t.status}
                      </span>
                    </td>
                    <td className="px-3 py-2">
                      <form action={updateTicketStatus} className="flex items-center gap-2">
                        <input type="hidden" name="id" value={t.id} />
                        <select name="status" defaultValue={t.status} className="rounded border border-border bg-background px-2 py-1 text-xs" aria-label={`Status for ticket from ${t.name}`}>
                          <option value="open">open</option>
                          <option value="in_progress">in progress</option>
                          <option value="resolved">resolved</option>
                        </select>
                        <button type="submit" className="rounded bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">Save</button>
                      </form>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* payments + subscriptions */}
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <section aria-labelledby="payments-h">
          <h2 id="payments-h" className="font-serif text-xl font-semibold">Payments</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="border-b border-border bg-muted text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-2 font-semibold">User</th>
                  <th className="px-3 py-2 font-semibold">Plan</th>
                  <th className="px-3 py-2 font-semibold">Amount</th>
                  <th className="px-3 py-2 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {(payments.data ?? []).length === 0 ? (
                  <tr><td colSpan={4} className="px-3 py-6 text-center text-muted-foreground">No payments yet.</td></tr>
                ) : (
                  (payments.data ?? []).map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0">
                      <td className="px-3 py-2 text-xs">{p.email ?? p.user_id}</td>
                      <td className="px-3 py-2">{p.plan}</td>
                      <td className="px-3 py-2">₹{((p.amount ?? 0) / 100).toLocaleString('en-IN')}</td>
                      <td className="px-3 py-2 text-xs">{p.status}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="subs-h">
          <h2 id="subs-h" className="font-serif text-xl font-semibold">Subscriptions</h2>
          <div className="mt-3 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[420px] text-sm">
              <thead>
                <tr className="border-b border-border bg-muted text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-2 font-semibold">User</th>
                  <th className="px-3 py-2 font-semibold">Plan</th>
                  <th className="px-3 py-2 font-semibold">Status</th>
                  <th className="px-3 py-2 font-semibold">Renews</th>
                </tr>
              </thead>
              <tbody>
                {(subs.data ?? []).length === 0 ? (
                  <tr><td colSpan={4} className="px-3 py-6 text-center text-muted-foreground">No subscriptions yet.</td></tr>
                ) : (
                  (subs.data ?? []).map((s) => (
                    <tr key={s.user_id} className="border-b border-border last:border-0">
                      <td className="px-3 py-2 text-xs">{s.user_id}</td>
                      <td className="px-3 py-2">{s.plan}</td>
                      <td className="px-3 py-2 text-xs">{s.status}</td>
                      <td className="px-3 py-2 text-xs">{s.current_period_end ? new Date(s.current_period_end).toLocaleDateString('en-IN') : 'lifetime'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* users */}
      <section aria-labelledby="users-h" className="mt-10">
        <h2 id="users-h" className="font-serif text-xl font-semibold">Recent users</h2>
        <div className="mt-3 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-border bg-muted text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="px-3 py-2 font-semibold">Name</th>
                <th className="px-3 py-2 font-semibold">Email</th>
                <th className="px-3 py-2 font-semibold">Last sync</th>
              </tr>
            </thead>
            <tbody>
              {(users.data ?? []).length === 0 ? (
                <tr><td colSpan={3} className="px-3 py-6 text-center text-muted-foreground">No synced users yet.</td></tr>
              ) : (
                (users.data ?? []).map((u) => (
                  <tr key={u.user_id} className="border-b border-border last:border-0">
                    <td className="px-3 py-2">{u.name ?? '—'}</td>
                    <td className="px-3 py-2 text-xs">{u.email ?? '—'}</td>
                    <td className="px-3 py-2 text-xs">{new Date(u.updated_at).toLocaleString('en-IN')}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* announcements */}
      <section aria-labelledby="ann-h" className="mt-10">
        <h2 id="ann-h" className="font-serif text-xl font-semibold">Announcements</h2>
        <form action={createAnnouncement} className="mt-3 flex flex-col gap-3 rounded-lg border border-border bg-card p-4">
          <label className="flex flex-col gap-1 text-sm font-medium">
            Title
            <input name="title" required maxLength={120} className="rounded-md border border-border bg-background px-3 py-2 text-base outline-none focus:border-accent sm:text-sm" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium">
            Body
            <textarea name="body" required rows={3} maxLength={1000} className="rounded-md border border-border bg-background px-3 py-2 text-base leading-relaxed outline-none focus:border-accent sm:text-sm" />
          </label>
          <button type="submit" className="self-start rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
            Publish announcement
          </button>
        </form>
        <ul className="mt-4 flex flex-col gap-2">
          {(announcements.data ?? []).map((a) => (
            <li key={a.id} className="flex items-start justify-between gap-3 rounded-lg border border-border bg-card p-4">
              <div>
                <p className="font-semibold">{a.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{a.body}</p>
              </div>
              <form action={toggleAnnouncement}>
                <input type="hidden" name="id" value={a.id} />
                <input type="hidden" name="published" value={String(a.published)} />
                <button type="submit" className={`rounded-full px-3 py-1 text-xs font-semibold ${a.published ? 'bg-accent text-accent-foreground' : 'border border-border text-muted-foreground'}`}>
                  {a.published ? 'Published' : 'Hidden'}
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
