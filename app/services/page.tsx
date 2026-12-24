import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion'
import { Button, PageHead, ReviewCta, SectionHead, Wrap } from '@/components/site'
import { Visual } from '@/components/visuals'
import { services } from '@/lib/services'
import { pageMeta } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata = pageMeta(
  'Healthcare AI Services',
  'Eight AI automation services for US healthcare administration: eligibility verification, prior authorization, denials and appeals, revenue cycle, medical documents, AI agents and custom builds.',
  '/services',
)

const startingPoints = [
  { problem: 'Claims rejected for coverage or registration errors', slug: 'eligibility-verification' },
  { problem: 'Procedures waiting on payer approval', slug: 'prior-authorization' },
  { problem: 'Denials piling up near their deadlines', slug: 'denial-management' },
  { problem: 'A fax queue that nobody can keep up with', slug: 'medical-document-processing' },
  { problem: 'Work lost between departments', slug: 'administrative-automation' },
]

// Paired so the two full-width visuals never leave a gap beside a single card.
const order = ['eligibility', 'authorization', 'cycle', 'denials', 'documents', 'departments', 'agents', 'custom']
const listed = [...services].sort((a, b) => order.indexOf(a.visual) - order.indexOf(b.visual))

export default function ServicesPage() {
  return (
    <>
      <PageHead
        title="AI services for healthcare administration."
        deck="Each service stands alone and begins with a single workflow. Together they share the same records, rules and approval points."
        actions={<Button href="/request-review">Request a review</Button>}
      />
      <Wrap>
        <div className="grid gap-x-5 gap-y-14 lg:grid-cols-2">
          {listed.map((s) => {
            const wide = s.visual === 'cycle' || s.visual === 'custom'
            return (
              <article key={s.slug} className={cn(wide && 'lg:col-span-2')}>
                <Link href={`/services/${s.slug}`} className="group block">
                  <Visual name={s.visual} dark={s.visual === 'cycle'} className={cn(wide ? 'sm:!py-16' : 'lg:h-[31rem]')} />
                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div>
                      <h2 className="type-story">{s.name}</h2>
                      <p className="type-body mt-2 max-w-[36em]">{s.summary}</p>
                    </div>
                    <span aria-hidden className="flex size-11 shrink-0 items-center justify-center rounded-full bg-surface transition-colors duration-300 group-hover:bg-brand">
                      <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
                    </span>
                  </div>
                </Link>
              </article>
            )
          })}
        </div>
      </Wrap>

      <Wrap className="py-24 sm:py-36">
        <SectionHead title="Start from the problem." text="Choose what sounds most like your week." />
        <Reveal as="section" className="mt-10 sm:mt-14">
          <ul className="border-b">
            {startingPoints.map((p) => {
              const s = services.find((x) => x.slug === p.slug)!
              return (
                <li key={p.slug} className="border-t">
                  <Link href={`/services/${s.slug}`} className="group grid gap-1 py-6 sm:grid-cols-[1.5fr_1fr_auto] sm:items-center sm:gap-6">
                    <span className="type-item transition-transform duration-500 ease-[cubic-bezier(.22,.8,.2,1)] sm:group-hover:translate-x-3">{p.problem}</span>
                    <span className="text-quiet">{s.name}</span>
                    <ArrowUpRight aria-hidden className="hidden size-5 transition-transform duration-500 group-hover:rotate-45 sm:block" />
                  </Link>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </Wrap>
      <ReviewCta />
    </>
  )
}
