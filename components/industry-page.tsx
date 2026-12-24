import { Check } from 'lucide-react'
import { Reveal } from '@/components/motion'
import { ArrowLink, Button, PageHead, ReviewCta, SectionHead, Wrap } from '@/components/site'
import { getIndustry } from '@/lib/industries'
import { getService } from '@/lib/services'

export function IndustryPage({ slug }: { slug: string }) {
  const it = getIndustry(slug)
  const review = `/request-review?segment=${encodeURIComponent(it.name)}`
  return (
    <>
      <PageHead
        title={it.headline}
        deck={it.deck}
        image={it.image}
        alt={it.alt}
        position={it.image === 'hospital' ? 'object-[50%_6%]' : it.image === 'clinic' ? 'object-[40%_62%]' : undefined}
        actions={
          <>
            <Button href={review}>{it.cta}</Button>
            <Button href="/services" variant="line">
              All services
            </Button>
          </>
        }
      />
      <Wrap>
        <SectionHead title={it.workflowsTitle} />
        <ul className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-2 lg:grid-cols-3">
          {it.workflows.map((w, i) => {
            const s = getService(w.service)!
            return (
              <Reveal as="li" key={w.title} delay={(i % 3) * 80} className="flex flex-col rounded-card bg-surface p-7">
                <h3 className="type-item !text-[1.3125rem]">{w.title}</h3>
                <p className="type-body mb-6 mt-3 !text-base">{w.text}</p>
                <ArrowLink href={`/services/${s.slug}`} className="mt-auto text-[0.9375rem]">
                  {s.name}
                </ArrowLink>
              </Reveal>
            )
          })}
        </ul>
      </Wrap>
      <Wrap className="py-24 sm:py-36">
        <Reveal className="grid gap-x-16 gap-y-9 lg:grid-cols-2">
          <div>
            <h2 className="type-section">{it.fitTitle}</h2>
            <p className="type-deck mt-6">{it.fitText}</p>
          </div>
          <ul className="border-b">
            {it.outcomes.map((o) => (
              <li key={o} className="flex gap-4 border-t py-5">
                <span aria-hidden className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-brand">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                <span className="type-item">{o}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Wrap>
      <ReviewCta href={review} />
    </>
  )
}
