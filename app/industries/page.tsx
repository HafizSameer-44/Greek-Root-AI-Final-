import Link from 'next/link'
import { Reveal } from '@/components/motion'
import { ArrowLink, PageHead, Photo, ReviewCta, Wrap } from '@/components/site'
import { industries } from '@/lib/industries'
import { pageMeta } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata = pageMeta(
  'Industries',
  'Healthcare administrative automation designed for clinics, hospitals and specialty practices in the United States.',
  '/industries',
)

export default function IndustriesPage() {
  return (
    <>
      <PageHead
        title="Automation shaped to where care happens."
        deck="Clinics, hospitals and specialty practices share payers and paperwork. How the work is staffed, routed and approved is different in each."
      />
      <Wrap className="grid gap-20 pb-24 sm:gap-28 sm:pb-36">
        {industries.map((it, i) => (
          <article key={it.slug} className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
            <Link href={`/industries/${it.slug}`} tabIndex={-1} aria-hidden className={cn('lg:col-span-7', i % 2 && 'lg:order-2')}>
              <div className="media drift aspect-[4/3]">
                <Photo name={it.image} alt="" priority={i === 0} sizes="(min-width: 1024px) 58vw, 94vw" />
              </div>
            </Link>
            <Reveal className="lg:col-span-5">
              <h2 className="type-section">{it.name}</h2>
              <p className="mt-2 font-[550]">{it.subtitle}</p>
              <p className="type-body mt-5">{it.description}</p>
              <ul className="mt-6 border-b">
                {it.highlights.map((h) => (
                  <li key={h} className="border-t py-3">
                    {h}
                  </li>
                ))}
              </ul>
              <ArrowLink href={`/industries/${it.slug}`} className="mt-5">
                Automation for {it.name.toLowerCase()}
              </ArrowLink>
            </Reveal>
          </article>
        ))}
      </Wrap>
      <ReviewCta
        title="Not sure where to start?"
        text="Tell us what kind of organization you run and which queue causes the most trouble. We will suggest a first workflow."
      />
    </>
  )
}
