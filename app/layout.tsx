import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Source_Serif_4 } from 'next/font/google'
import Script from 'next/script'
import { ServiceWorkerRegister } from '@/components/service-worker-register'
import { SaasProviders } from '@/components/saas/providers'
import { getSaasFlags } from '@/lib/saas-config'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist' })
const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  variable: '--font-source-serif',
})

const siteTitle = 'Mission 2027 — SSC CGL Tier-1 Study OS'
const siteDescription =
  'The complete, self-contained SSC CGL Tier-1 preparation system: official exam pattern, 42-chapter graded syllabus, 13-month phase plan, interactive progress tracking, formula sheets, editable trackers, revision engine, mock strategy and printable A4 sheets. Works offline.'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s · Mission 2027',
  },
  description: siteDescription,
  applicationName: 'Mission 2027',
  keywords: [
    'SSC CGL',
    'SSC CGL Tier-1',
    'SSC CGL roadmap',
    'SSC CGL study plan',
    'SSC CGL 2027',
    'SSC CGL syllabus',
    'SSC CGL preparation',
  ],
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Mission 2027',
  },
  openGraph: {
    type: 'website',
    siteName: 'Mission 2027',
    title: siteTitle,
    description: siteDescription,
    locale: 'en_IN',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Mission 2027 — SSC CGL Tier-1 The Perfect Roadmap',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.app',
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f3' },
    { media: '(prefers-color-scheme: dark)', color: '#12161d' },
  ],
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const themeInit = `try{var s=JSON.parse(localStorage.getItem('ssc-study-os-v1')||'{}');if(s.theme==='dark')document.documentElement.classList.add('dark');if(s.highContrast)document.documentElement.classList.add('high-contrast');}catch(e){}`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`bg-background ${geist.variable} ${sourceSerif.variable}`}
    >
      <body className="antialiased font-sans">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInit}
        </Script>
        <SaasProviders flags={getSaasFlags()}>{children}</SaasProviders>
        <ServiceWorkerRegister />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
