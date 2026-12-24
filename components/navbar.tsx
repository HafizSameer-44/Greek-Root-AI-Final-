'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'
import { Mark } from '@/components/site'
import { services } from '@/lib/services'
import { companyNav, industriesNav, resourcesNav, site } from '@/lib/site'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  note?: string
}
interface NavGroup extends NavItem {
  items?: NavItem[]
  /** Extra paths that belong to this group */
  also?: string[]
}

const groups: NavGroup[] = [
  { href: '/services', label: 'Services', items: services.map((s) => ({ href: `/services/${s.slug}`, label: s.name, note: s.navNote })) },
  { href: '/industries', label: 'Industries', items: industriesNav },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/resources', label: 'Resources', items: resourcesNav, also: ['/security-faq'] },
  { href: '/about', label: 'Company', items: companyNav, also: ['/team'] },
]

export function Navbar() {
  const pathname = usePathname()
  const [menu, setMenu] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setOpen(false)
    setMenu(null)
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setMenu(null)
      setOpen((was) => {
        if (was) toggleRef.current?.focus()
        return false
      })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Hold the page still behind the mobile menu, and close it if the window grows.
  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    const mq = window.matchMedia('(min-width: 1024px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => {
      document.documentElement.style.overflow = ''
      mq.removeEventListener('change', close)
    }
  }, [open])

  const active = (g: NavGroup) => [g.href, ...(g.also ?? [])].some((h) => pathname === h || pathname.startsWith(`${h}/`))

  return (
    <header
      id="top"
      className={cn(
        'sticky top-0 z-50 border-b transition-[border-color,background-color] duration-300',
        open ? 'bg-white' : 'bg-white/95 backdrop-blur-md',
        scrolled || open ? 'border-line' : 'border-transparent',
      )}
    >
      <div className="mx-auto flex h-[4.5rem] w-full max-w-[1360px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Greek Root AI, home">
          <Mark className="size-9 text-brand transition-transform duration-700 ease-[cubic-bezier(.22,.8,.2,1)] group-hover:rotate-[51.4deg]" />
          <span className="whitespace-nowrap text-[1.3125rem] font-semibold leading-none tracking-[-0.035em]">Greek Root AI</span>
        </Link>

        <nav aria-label="Primary" className="hidden h-full items-stretch lg:flex">
          {groups.map((g) => (
            <div
              key={g.href}
              className="relative flex items-center"
              onMouseEnter={() => setMenu(g.items ? g.href : null)}
              onMouseLeave={() => setMenu(null)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setMenu(null)
              }}
            >
              <div className={cn('flex h-10 items-center rounded-full transition-colors duration-300', menu === g.href ? 'bg-surface' : 'hover:bg-surface')}>
                <Link
                  href={g.href}
                  aria-current={pathname === g.href ? 'page' : undefined}
                  onClick={() => setMenu(null)}
                  className={cn('flex h-full items-center gap-2 whitespace-nowrap rounded-full pl-3.5 text-[0.9375rem] font-[500]', !g.items && 'pr-3.5')}
                >
                  {g.label}
                </Link>
                {g.items && (
                  <button
                    type="button"
                    aria-label={`${g.label} menu`}
                    aria-expanded={menu === g.href}
                    onClick={() => setMenu(menu === g.href ? null : g.href)}
                    className="flex h-full items-center rounded-full pl-1 pr-2.5"
                  >
                    <ChevronDown aria-hidden className={cn('size-4 transition-transform duration-300', menu === g.href && 'rotate-180')} />
                  </button>
                )}
              </div>
              {g.items && menu === g.href && (
                <div className={cn('absolute top-full z-10', g.items.length > 4 ? '-left-24 w-[41rem]' : 'left-0 w-80')}>
                  <div className={cn('menu-in panel p-2', g.items.length > 4 && 'grid grid-cols-2')}>
                    {g.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMenu(null)}
                        aria-current={pathname === item.href ? 'page' : undefined}
                        className="block rounded-[0.875rem] px-4 py-3.5 transition-colors duration-200 hover:bg-surface focus-visible:bg-surface"
                      >
                        <span className="block font-[550] leading-tight tracking-[-0.012em]">{item.label}</span>
                        <span className="mt-1 block text-sm leading-snug text-quiet">{item.note}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <Link href="/request-review" className="btn btn-ink !hidden !min-h-11 whitespace-nowrap !px-5 !py-2 !text-[0.9375rem] lg:!inline-flex">
          Request a review
        </Link>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="-mr-2.5 flex size-12 shrink-0 items-center justify-center rounded-full lg:hidden"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="menu-in absolute inset-x-0 top-full flex h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto overscroll-contain bg-white px-5 pb-8 pt-2 sm:px-8 lg:hidden"
        >
          {groups.map((g) =>
            g.items ? (
              <details key={g.href} className="group border-b" open={active(g)}>
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between">
                  <span className="text-2xl font-[500] tracking-[-0.03em]">{g.label}</span>
                  <ChevronDown aria-hidden className="size-5 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <ul className="pb-4">
                  {[{ href: g.href, label: g.href === '/services' ? 'All services' : g.href === '/about' ? '' : `All ${g.label.toLowerCase()}` }, ...g.items]
                    .filter((i) => i.label)
                    .map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={pathname === item.href ? 'page' : undefined}
                          className={cn('flex min-h-12 items-center rounded-xl px-3', pathname === item.href ? 'bg-surface font-[550]' : 'text-quiet')}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </details>
            ) : (
              <Link key={g.href} href={g.href} onClick={() => setOpen(false)} className="flex min-h-16 items-center border-b text-2xl font-[500] tracking-[-0.03em]">
                {g.label}
              </Link>
            ),
          )}
          <div className="mt-auto pt-8">
            <Link href="/request-review" onClick={() => setOpen(false)} className="btn btn-ink w-full">
              Request a review
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a href={`mailto:${site.email}`} className="mt-3 flex min-h-12 items-center justify-center font-[550]">
              {site.email}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
