import { Check } from 'lucide-react'
import { Reveal } from '@/components/motion'
import { ArrowLink, Button, PageHead, Photo, ReviewCta, SectionHead, Wrap } from '@/components/site'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'About',
  'Greek Root AI, founded in 2026, builds workflow automation for the administrative side of US healthcare.',
  '/about',
)

const principles = [
  {
    title: 'Built around existing workflows',
    text: 'We do not ask clinics or hospitals to replace everything. We automate intake packets, authorization checklists and routing around the way teams already operate.',
  },
  {
    title: 'People stay accountable',
    text: 'AI prepares structured data and raises exceptions. Clinical, billing and authorization specialists keep the sign-off, with a clear record.',
  },
  {
    title: 'You speak to the engineers',
    text: 'We work directly with healthcare operators to scope real bottlenecks, deliver in stages and keep ownership clear.',
  },
]

const commitments = [
  'No invented case studies, inflated metrics or borrowed endorsements',
  'Clear escalation for payer exceptions, missing records and appeals',
  'One high-friction queue first, before any wider adoption',
  'Direct technical contact throughout the project',
]

export default function AboutPage() {
  return (
    <>
      <PageHead
        title="A technology company for the operations behind care."
        deck="Founded in 2026, we build custom workflow automation for clinics, hospitals and specialty practices in the United States."
        image="corridor"
        alt="A bright hospital corridor with a green handrail leading past a row of doors"
        actions={
          <>
            <Button href="/request-review">Request a review</Button>
            <Button href="/how-it-works" variant="line">
              How we work
            </Button>
          </>
        }
      />
      <Wrap>
        <SectionHead title="What we believe" text="Skilled people should not spend their day re-entering what is already known." />
        <div className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 80} className="rounded-card bg-surface p-7 sm:p-8">
              <h3 className="type-story">{p.title}</h3>
              <p className="type-body mt-4 !text-base">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Wrap>
      <Wrap className="py-24 sm:py-36">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className="media drift aspect-square lg:col-span-6">
            <Photo name="mark" alt="The Greek Root AI mark in green relief on a white wall" sizes="(min-width: 1024px) 48vw, 94vw" className="object-[56%_50%]" />
          </div>
          <Reveal className="lg:col-span-6">
            <h2 className="type-section">Clear ownership. No inflated claims.</h2>
            <p className="type-deck mt-5">Every engagement starts with your real queues, payer rules and staff handoffs. These are the standards we hold ourselves to.</p>
            <ul className="mt-8 border-b">
              {commitments.map((c) => (
                <li key={c} className="flex gap-4 border-t py-4">
                  <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="font-[550] leading-snug">{c}</span>
                </li>
              ))}
            </ul>
            <ArrowLink href="/team" className="mt-6">
              Meet the team
            </ArrowLink>
          </Reveal>
        </div>
      </Wrap>
      <ReviewCta />
    </>
  )
}
