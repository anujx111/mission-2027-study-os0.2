import { SiteHeader } from '@/components/marketing/site-header'
import { SiteFooter } from '@/components/marketing/site-footer'

export function PageShell({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string
  title: string
  lede?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <div className="border-b border-border bg-card">
          <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{kicker}</p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-balance md:text-5xl">{title}</h1>
            {lede ? (
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground text-pretty">
                {lede}
              </p>
            ) : null}
          </div>
        </div>
        <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">{children}</div>
      </main>
      <SiteFooter />
    </div>
  )
}

/** Simple prose block for legal pages. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex max-w-3xl flex-col gap-6 text-sm leading-relaxed text-foreground/90 [&_h2]:font-serif [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5">
      {children}
    </div>
  )
}
