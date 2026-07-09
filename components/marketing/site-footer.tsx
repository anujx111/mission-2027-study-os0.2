import Link from 'next/link'

const columns: { heading: string; links: { href: string; label: string }[] }[] = [
  {
    heading: 'Product',
    links: [
      { href: '/app', label: 'Dashboard' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/print/roadmap', label: 'Printable roadmap' },
      { href: '/print/books', label: 'Book list' },
      { href: '/versions', label: 'Version history' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { href: '/about', label: 'About us' },
      { href: '/about#creator', label: 'About the creator' },
      { href: '/about#mission', label: 'Mission & vision' },
      { href: '/contact', label: 'Contact us' },
      { href: '/faq', label: 'FAQ & support' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms & conditions' },
      { href: '/cookies', label: 'Cookie policy' },
      { href: '/refunds', label: 'Refund policy' },
      { href: '/disclaimer', label: 'Disclaimer' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-lg font-bold">Mission 2027 Study OS</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
            The complete SSC CGL Tier-1 preparation system — roadmap, trackers,
            formulas and revision engine in one place.
          </p>
        </div>
        {columns.map((col) => (
          <nav key={col.heading} aria-label={col.heading}>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {col.heading}
            </p>
            <ul className="mt-3 flex flex-col gap-2">
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link
                    href={l.href}
                    className="text-sm text-foreground/80 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Mission 2027 Study OS. All rights reserved.</p>
          <p>Designed &amp; developed by Anuj.</p>
        </div>
      </div>
    </footer>
  )
}
