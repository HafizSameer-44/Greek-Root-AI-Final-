import { Reveal } from '@/components/motion'
import { Button, PageHead, ReviewCta, SectionHead, StepTag, Wrap } from '@/components/site'
import type { StepBy } from '@/lib/services'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'How It Works',
  'How Greek Root AI moves a healthcare workflow from audit to supervised pilot to wider rollout, with staff approval at each gate.',
  '/how-it-works',
)

const stages: { title: string; text: string; result: string; by: StepBy }[] = [
  {
    title: 'Workflow and bottleneck audit',
    text: 'We map intake packets, authorization queues and billing handoffs across your front desk and revenue teams, with the people who do the work.',
    result: 'A one-page map with volumes, systems and exceptions',
    by: 'staff',
  },
  {
    title: 'Rule and document mapping',
    text: 'Payer checklists, eligibility fields and supporting attachments are structured before anything enters a review queue.',
    result: 'Agreed rules, required fields and approval points',
    by: 'staff',
  },
  {
    title: 'Automated routing',
    text: 'Intake forms, status tracking and EHR-ready summaries are connected without asking staff to rebuild daily habits.',
    result: 'A working build in a staged environment',
    by: 'auto',
  },
  {
    title: 'Exceptions go to people',
    text: 'Edge cases, missing documents and appeal items go directly to a specialist who owns them.',
    result: 'A named owner for every exception',
    by: 'staff',
  },
  {
    title: 'Follow-up tracking',
    text: 'Pending authorizations, resubmissions and claim notes stay visible in one record that can be audited.',
    result: 'A dated history for each item',
    by: 'auto',
  },
  {
    title: 'Phased rollout',
    text: 'Accuracy is confirmed in one department first, then the workflow extends to other clinics, specialties or units.',
    result: 'A decision, made by you, to expand or adjust',
    by: 'staff',
  },
]

const plan = [
  { when: 'Week 1', what: 'Audit', text: 'Watch the current process. Record turnaround times and error sources as a baseline.' },
  { when: 'Weeks 2 to 4', what: 'Build and shadow', text: 'Build in a staged environment. Run beside coordinators without acting on the output.' },
  { when: 'Weeks 5 and 6', what: 'Supervised pilot', text: 'Go live in one department with approval on every item. Review the results together.' },
]

export default function HowItWorksPage() {
  return (
    <>
      <PageHead
        title="A careful start, then steady progress."
        deck="We spend the first week watching the work. It is the best way to find out what should be automated, and what should be left alone."
        image="sheets"
        alt="A row of upright white panels in soft daylight, with one panel in green"
        actions={<Button href="/request-review">Request a review</Button>}
      />
      <Wrap>
        <SectionHead title="Six stages, from first look to wider use." text="Every stage has a clear result, and a named person who approves it." />
        <ol className="mt-10 border-b sm:mt-14">
          {stages.map((s, i) => (
            <Reveal as="li" key={s.title} className="grid gap-x-12 gap-y-5 border-t py-8 lg:grid-cols-[1fr_1.35fr_1fr]">
              <h3 className="type-story">
                {i + 1}. {s.title}
              </h3>
              <p className="type-body">{s.text}</p>
              <div>
                <StepTag by={s.by} />
                <p className="mt-3.5 text-sm text-quiet">You receive</p>
                <p className="mt-0.5 font-[550] leading-snug">{s.result}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Wrap>
      <Wrap className="py-24 sm:py-36">
        <SectionHead title="A first project takes about three to six weeks." text="This is a planning estimate for one workflow. System access, security review and volume can shorten or lengthen it." />
        <Reveal className="mt-10 grid gap-4 sm:mt-14 md:grid-cols-[1fr_1.7fr_1.3fr]">
          {plan.map((p, i) => (
            <div key={p.when} className={i === 2 ? 'rounded-card bg-brand p-7' : 'rounded-card bg-surface p-7'}>
              <p className={i === 2 ? '' : 'text-quiet'}>{p.when}</p>
              <h3 className="type-story mt-8">{p.what}</h3>
              <p className={i === 2 ? 'mt-2.5' : 'mt-2.5 text-quiet'}>{p.text}</p>
            </div>
          ))}
        </Reveal>
      </Wrap>
      <ReviewCta />
    </>
  )
}
