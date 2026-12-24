import { Reveal } from '@/components/motion'
import { ArrowLink, Faq, PageHead, ReviewCta, SectionHead, Wrap } from '@/components/site'
import { faqs, pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'Security & FAQ',
  'How Greek Root AI approaches protected health information, system connections, retention and staff oversight, with answers to common questions.',
  '/security-faq',
)

const safeguards = [
  {
    title: 'An agreement comes first',
    text: 'HIPAA requires a business associate agreement before a vendor handles protected health information on your behalf. We sign one before any live data is used.',
  },
  {
    title: 'Only what the task needs',
    text: 'Workflows take in the fields and documents required for one administrative task, in line with the minimum necessary standard.',
  },
  {
    title: 'Protected in transit and at rest',
    text: 'Data is encrypted while moving and while stored. Access is given by role and limited to the people and services that need it.',
  },
  {
    title: 'Careful with your record system',
    text: 'Connections use the interfaces your vendor provides. Automated writes are limited to agreed fields, with sign-off where you require it.',
  },
  {
    title: 'Retention you choose',
    text: 'We agree how long information is kept. Where the workflow allows, it can be removed as soon as the handoff is confirmed.',
  },
  {
    title: 'A record of every action',
    text: 'Logs show what was read, prepared, approved and sent, with the time and the person or service responsible.',
  },
]

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
}

export default function SecurityFAQPage() {
  return (
    <>
      <PageHead title="Security, privacy and oversight." deck="How we approach patient information, system access and human review, stated plainly enough to check." />
      <Wrap>
        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {safeguards.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 80} className="rounded-card bg-surface p-7">
              <dt className="type-item !text-[1.3125rem]">{s.title}</dt>
              <dd className="type-body mt-3 !text-base">{s.text}</dd>
            </Reveal>
          ))}
        </dl>
        <ArrowLink href="/healthcare-data-privacy" className="mt-7">
          Read the healthcare data policy
        </ArrowLink>
      </Wrap>
      <Wrap className="py-24 sm:py-36">
        <SectionHead title="Frequently asked questions" />
        <Reveal className="mt-10">
          <Faq items={faqs} />
        </Reveal>
      </Wrap>
      <ReviewCta
        title="Bring us your security questionnaire."
        text="We will go through technical specifications, agreements and connection requirements with your IT and compliance teams."
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </>
  )
}
