import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import { Reveal } from '@/components/motion'
import { MARK_PATH } from '@/lib/brand-mark'
import { images, type ImageName } from '@/lib/images'
import type { StepBy } from '@/lib/services'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-hidden>
      <path d={MARK_PATH} />
    </svg>
  )
}

export function Wrap({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12', className)}>{children}</div>
}

/** Responsive brand photograph. Files are generated at several widths by scripts/render/publish.mjs. */
export function Photo({
  name,
  alt,
  className,
  sizes = '100vw',
  priority,
}: {
  name: ImageName
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
}) {
  const i = images[name]
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${i.src}-${i.widths[1]}.webp`}
      srcSet={i.widths.map((w) => `${i.src}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={i.width}
      height={i.height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={cn('block h-full w-full object-cover', className)}
    />
  )
}

function Arrow() {
  return (
    <span aria-hidden className="arrow">
      <ArrowRight className="size-4" />
      <ArrowRight className="size-4" />
    </span>
  )
}

export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn('inline-flex min-h-11 items-center gap-2 font-[550]', className)}>
      <span className="link-line">{children}</span>
      <Arrow />
    </Link>
  )
}

export function Button({
  href,
  children,
  variant = 'ink',
  className,
}: {
  href: string
  children: ReactNode
  variant?: 'ink' | 'line' | 'brand'
  className?: string
}) {
  return (
    <Link href={href} className={cn('btn', `btn-${variant}`, className)}>
      {children}
      {variant !== 'line' && <Arrow />}
    </Link>
  )
}

/** Shows who performs a step. Used the same way on every page. */
export function StepTag({ by }: { by: StepBy }) {
  return (
    <span
      className={cn(
        'inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 text-sm font-[550]',
        by === 'auto' ? 'bg-brand text-ink' : 'text-current shadow-[inset_0_0_0_1px_currentColor]',
      )}
    >
      {by === 'auto' ? 'Automated' : 'Your team'}
    </span>
  )
}

export function SectionHead({ title, text, children, className }: { title: string; text?: string; children?: ReactNode; className?: string }) {
  return (
    <Reveal className={cn('grid items-end gap-x-12 gap-y-5 lg:grid-cols-12', className)}>
      <h2 className="type-section lg:col-span-7">{title}</h2>
      {(text || children) && (
        <div className="lg:col-span-5">
          {text && <p className="type-deck max-w-[32em]">{text}</p>}
          {children}
        </div>
      )}
    </Reveal>
  )
}

/** Inner-page opening. With an image, the photograph sits full width beneath the words. */
export function PageHead({
  title,
  deck,
  image,
  alt = '',
  actions,
  position,
}: {
  title: string
  deck: string
  image?: ImageName
  alt?: string
  actions?: ReactNode
  position?: string
}) {
  return (
    <Wrap className={cn('pt-14 sm:pt-20 lg:pt-24', image ? 'pb-20 sm:pb-28' : 'pb-14 sm:pb-20')}>
      <div className="grid items-end gap-x-12 gap-y-7 lg:grid-cols-12">
        <h1 className="type-title lg:col-span-8">{title}</h1>
        <div className="lg:col-span-4">
          <p className="type-deck">{deck}</p>
          {actions && <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
        </div>
      </div>
      {image && (
        <div className="media settle mt-12 aspect-[4/3] sm:mt-16 sm:aspect-[2/1] lg:aspect-[2.2/1]">
          <Photo name={image} alt={alt} priority sizes="(min-width: 1360px) 1264px, 94vw" className={position} />
        </div>
      )}
    </Wrap>
  )
}

/** Closing call to action used across the site. */
export function ReviewCta({
  title = 'Start with the queue that never empties.',
  text = 'Describe one workflow that takes too much of your team’s day. We will reply with what could be automated, what should stay with staff, and how a first pilot might run.',
  href = '/request-review',
  label = 'Request a review',
}: {
  title?: string
  text?: string
  href?: string
  label?: string
}) {
  return (
    <Wrap className="pb-5 sm:pb-8">
      <section className="on-ink relative isolate overflow-hidden rounded-media bg-ink text-white">
        <div className="drift absolute inset-0 -z-10 hidden lg:block">
          <Photo name="night" alt="" sizes="1264px" className="object-right" />
        </div>
        <Reveal className="max-w-2xl px-6 py-14 sm:px-12 sm:py-20 lg:px-16 lg:py-28">
          <Mark className="mb-8 size-12 text-brand lg:hidden" />
          <h2 className="type-section">{title}</h2>
          <p className="type-deck mt-5 max-w-[33em]">{text}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
            <Button href={href} variant="brand">
              {label}
            </Button>
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center self-center font-[550]">
              <span className="link-line">{site.email}</span>
            </a>
          </div>
        </Reveal>
      </section>
    </Wrap>
  )
}

/** Native disclosure list: works without JavaScript and with a keyboard. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-b">
      {items.map((f, i) => (
        <details key={f.q} className="group border-t" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6">
            <span className="type-item">{f.q}</span>
            <span aria-hidden className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface transition-colors duration-300 group-open:bg-brand group-hover:bg-brand">
              <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" />
            </span>
          </summary>
          <p className="type-body max-w-[42em] pb-7 pr-12">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Shared layout for the four policy pages. */
export function PolicyPage({
  title,
  deck,
  sections,
  children,
}: {
  title: string
  deck: string
  sections: { title: string; body: string }[]
  children?: ReactNode
}) {
  return (
    <>
      <PageHead title={title} deck={deck} />
      <Wrap className="pb-20 sm:pb-28">
        {sections.map((s) => (
          <section key={s.title} className="grid gap-x-12 gap-y-3 border-t py-9 lg:grid-cols-12">
            <h2 className="type-story lg:col-span-5">{s.title}</h2>
            <p className="type-body lg:col-span-7">{s.body}</p>
          </section>
        ))}
        {children}
        <div className="mt-4 flex flex-col items-start justify-between gap-6 rounded-card bg-surface p-7 sm:flex-row sm:items-center sm:p-9">
          <p>
            Questions about this policy? Write to{' '}
            <a href={`mailto:${site.email}`} className="link-line font-[550]">
              {site.email}
            </a>
          </p>
          <Button href="/request-review">Request a review</Button>
        </div>
      </Wrap>
    </>
  )
}
