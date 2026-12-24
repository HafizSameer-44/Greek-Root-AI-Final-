import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/motion'
import { PageHead, ReviewCta, Wrap } from '@/components/site'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'Resources',
  'Implementation guides, a workflow map, company background and security references for US healthcare organizations.',
  '/resources',
)

const resources = [
  {
    title: 'Implementation Guides',
    href: '/resources/guides',
    description: 'Practical checklists for authorization packets, pre-visit intake, denial appeals and EHR-safe handoffs.',
    points: ['Filter by authorization, intake or revenue cycle', 'Three checks for each workflow', 'A 30-day pilot outline'],
  },
  {
    title: 'Workflow Map',
    href: '/resources/workflows',
    description: 'Queues, owners, approval points and required documents, from intake to a claim that is ready to send.',
    points: ['Five connected stages', 'Where staff sign-off belongs', 'Inputs and outputs for each stage'],
  },
  {
    title: 'Security & FAQ',
    href: '/security-faq',
    description: 'How we approach patient data, system connections and retention, with answers to common questions.',
    points: ['Agreements, access and audit records', 'How connections are scoped', 'Eight frequent questions'],
  },
  {
    title: 'About Greek Root AI',
    href: '/about',
    description: 'How we scope automation around existing teams, and the standards we hold ourselves to.',
    points: ['Founded in 2026', 'Direct contact with engineers', 'Our operating commitments'],
  },
]

export default function ResourcesPage() {
  return (
    <>
      <PageHead
        title="Practical resources for administrative teams."
        deck="Checklists, a workflow map and security references you can use whether or not you work with us."
        image="desk"
        alt="A clinic reception desk with two monitors and the Greek Root AI mark on the wall"
      />
      <Wrap className="pb-24 sm:pb-36">
        <ul className="grid gap-4 md:grid-cols-2">
          {resources.map((r, i) => (
            <Reveal as="li" key={r.href} delay={(i % 2) * 90}>
              <Link href={r.href} className="group flex h-full flex-col rounded-media bg-surface p-7 transition-colors duration-500 hover:bg-brand sm:p-9">
                <span className="flex items-start justify-between gap-6">
                  <span className="type-section !text-[clamp(1.625rem,1.4rem+0.9vw,2.25rem)]">{r.title}</span>
                  <ArrowUpRight aria-hidden className="mt-1.5 size-6 shrink-0 transition-transform duration-500 group-hover:rotate-45" />
                </span>
                <span className="mt-3 max-w-[32em]">{r.description}</span>
                <span className="mt-auto block pt-10 text-[0.9375rem]">
                  {r.points.map((p) => (
                    <span key={p} className="block border-t border-ink/15 py-2.5">
                      {p}
                    </span>
                  ))}
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
        <p className="mt-10 text-quiet">
          Need documentation or agreement details directly? Write to{' '}
          <a href="mailto:contact@greekroot.org" className="link-line font-[550] text-ink">
            contact@greekroot.org
          </a>
          , or{' '}
          <Link href="/industries" className="link-line font-[550] text-ink">
            browse by industry
          </Link>
          .
        </p>
      </Wrap>
      <ReviewCta />
    </>
  )
}
