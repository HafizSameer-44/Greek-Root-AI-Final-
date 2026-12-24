import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Hanken_Grotesk } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/navbar'
import Footer from '@/components/footer'
import { site } from '@/lib/site'

const hanken = Hanken_Grotesk({
  variable: '--font-hanken',
  subsets: ['latin'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Greek Root AI | AI Automation for US Healthcare Administration',
    template: '%s | Greek Root AI',
  },
  description: site.description,
  icons: {
    icon: '/icon.png',
  },
  verification: {
    google: 'google-site-verification=CfldhLg8HSl4f6E1Cvk2IBB4aUdWS_-3D6LFECb2Ag4',
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
}

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: site.name,
  url: site.url,
  logo: `${site.url}/assets/brand/mark-green.svg`,
  description: site.description,
  email: site.email,
  foundingDate: '2026',
  sameAs: [site.linkedin],
  areaServed: 'US',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={hanken.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#content" className="btn btn-ink fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">
          Skip to content
        </a>
        <Navbar />
        <main id="content" className="min-h-[60vh] overflow-x-clip bg-white">
          {children}
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
