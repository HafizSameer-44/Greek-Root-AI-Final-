import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Reveal } from '@/components/motion'
import { ArrowLink, Button, ReviewCta, SectionHead, StepTag, Wrap } from '@/components/site'
import { Visual } from '@/components/visuals'
import { getService, services } from '@/lib/services'
import { pageMeta, site } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug)
  if (!s) return {}
  return pageMeta(s.name, s.summary, `/services/${s.slug}`)
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug)
  if (!s) notFound()
  const review = `/request-review?workflow=${encodeURIComponent(s.formOption)}`
  const wide = s.visual === 'cycle' || s.visual === 'custom'
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    description: s.summary,
    url: `${site.url}/services/${s.slug}`,
    areaServed: 'US',
    provider: { '@type': 'Organization', name: site.name, url: site.url },
  }

  const words = (
    <>
      <p className="font-[550]">{s.name}</p>
      <h1 className="type-title mt-4 !text-[clamp(2.375rem,1.5rem+3.1vw,4rem)]">{s.headline}</h1>
      <p className="type-deck mt-6 max-w-[33em]">{s.deck}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href={review}>Review this workflow</Button>
        <Button href="#workflow" variant="line">
          See how it works
        </Button>
      </div>
    </>
  )

  return (
    <>
      <Wrap className="pt-10 sm:pt-16">
        {wide ? (
          <>
            <div className="max-w-4xl pt-4">{words}</div>
            <Visual name={s.visual} dark={s.visual === 'cycle'} className="mt-12 sm:mt-16 lg:!py-20" />
          </>
        ) : (
          <div className="grid items-center gap-x-14 gap-y-12 lg:grid-cols-2">
            <div>{words}</div>
            <Visual name={s.visual} className="lg:min-h-[38rem]" />
          </div>
        )}
        {!wide && <p className="mt-4 text-sm text-quiet lg:text-right">Interface shown with example data.</p>}
      </Wrap>

      <Wrap className="pt-20 sm:pt-32">
        <Reveal className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <h2 className="type-section lg:col-span-5">Why it matters</h2>
          <div className="lg:col-span-7">
            <p className="type-deck !text-ink">{s.intro[0]}</p>
            <p className="type-body mt-6">{s.intro[1]}</p>
          </div>
        </Reveal>
      </Wrap>

      <section id="workflow" className="scroll-mt-20">
        <Wrap className="pt-24 sm:pt-36">
          <SectionHead title="What runs by itself, and what waits for you." />
          <ol className="mt-10 border-b sm:mt-14">
            {s.steps.map((step, i) => (
              <Reveal as="li" key={step.title} className="grid items-baseline gap-x-8 gap-y-2.5 border-t py-6 sm:grid-cols-[2.5rem_1fr] lg:grid-cols-[2.5rem_1fr_1.5fr_8rem]">
                <span aria-hidden className="hidden text-quiet tabular-nums sm:block">
                  {i + 1}
                </span>
                <h3 className="type-item !text-[1.3125rem]">{step.title}</h3>
                <p className="type-body sm:col-start-2 lg:col-start-3">{step.text}</p>
                <div className="mt-1 sm:col-start-2 lg:col-start-4 lg:mt-0 lg:justify-self-end">
                  <StepTag by={step.by} />
                </div>
              </Reveal>
            ))}
          </ol>
        </Wrap>
      </section>

      <Wrap className="pt-24 sm:pt-36">
        <SectionHead title="Capabilities" text="Each part can be adopted on its own and adjusted to your rules." />
        <dl className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {s.capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 3) * 80} className="rounded-card bg-surface p-7">
              <dt className="type-item">{c.title}</dt>
              <dd className="type-body mt-2.5 !text-base">{c.text}</dd>
            </Reveal>
          ))}
        </dl>
      </Wrap>

      <Wrap className="pt-24 sm:pt-36">
        <Reveal className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="font-[550]">Where the automation stops</h2>
            <p className="type-section mt-4 !text-[clamp(1.625rem,1.3rem+1.2vw,2.375rem)]">{s.boundary}</p>
            <ArrowLink href="/ai-use-policy" className="mt-5">
              Our AI use policy
            </ArrowLink>
          </div>
          <dl className="self-start border-b">
            {s.terms.map((t) => (
              <div key={t.term} className="border-t py-6">
                <dt className="type-item">{t.term}</dt>
                <dd className="type-body mt-1.5 !text-base">{t.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Wrap>

      <Wrap className="py-24 sm:py-36">
        <h2 className="type-section">Works well with</h2>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {s.related.map((slug) => {
            const r = getService(slug)!
            return (
              <Link key={slug} href={`/services/${slug}`} className="group flex min-h-44 flex-col justify-between gap-8 rounded-card bg-surface p-7 transition-colors duration-500 hover:bg-brand">
                <span className="type-item">{r.name}</span>
                <span className="text-quiet transition-colors duration-500 group-hover:text-ink">{r.navNote}</span>
              </Link>
            )
          })}
        </div>
      </Wrap>

      <ReviewCta href={review} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  )
}
