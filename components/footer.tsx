import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { LinkedInIcon } from '@/components/brand-icons'
import { Mark, Wrap } from '@/components/site'
import { services } from '@/lib/services'
import { companyNav, industriesNav, legalNav, resourcesNav, site } from '@/lib/site'

const columns = [
  { title: 'Services', links: services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })) },
  { title: 'Industries', links: industriesNav },
  {
    title: 'Company',
    links: [...companyNav, { href: '/how-it-works', label: 'How It Works' }, ...resourcesNav, { href: '/request-review', label: 'Contact' }],
  },
  { title: 'Policies', links: legalNav },
]

export default function Footer() {
  return (
    <footer className="bg-white">
      <Wrap className="pb-8 pt-14 sm:pt-20">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-[1.5fr_1.45fr_0.95fr_1.05fr_1.1fr]">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Greek Root AI, home">
              <Mark className="size-10 text-brand" />
              <span className="text-2xl font-semibold tracking-[-0.035em]">Greek Root AI</span>
            </Link>
            <p className="mt-5 max-w-[19em] leading-relaxed text-quiet">AI automation for healthcare administration in the United States. Founded in 2026.</p>
            <a href={`mailto:${site.email}`} className="mt-5 inline-flex min-h-11 items-center font-[550]">
              <span className="link-line">{site.email}</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Greek Root AI on LinkedIn"
              className="mt-3 flex size-11 items-center justify-center rounded-full bg-surface transition-colors duration-300 hover:bg-brand"
            >
              <LinkedInIcon className="size-[1.125rem]" />
            </a>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-[550]">{c.title}</h2>
              <ul className="mt-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-10 items-center py-1.5 text-[0.9375rem] leading-snug text-quiet transition-colors duration-200 hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-2 border-t pt-6 text-sm text-quiet sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Greek Root AI. All rights reserved.</p>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2 font-[550] text-ink">
            Back to top <ArrowUp aria-hidden className="size-4" />
          </a>
        </div>
      </Wrap>
    </footer>
  )
}
