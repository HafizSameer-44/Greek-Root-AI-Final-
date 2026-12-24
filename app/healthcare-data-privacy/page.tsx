import { PolicyPage } from '@/components/site'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'Healthcare Data & Privacy',
  'How Greek Root AI structures boundaries, audit trails and review gates around clinical, authorization and revenue cycle records.',
  '/healthcare-data-privacy',
)

const sections = [
  {
    title: 'Minimum Necessary Processing',
    body: 'Workflows ingest only the fields, referral excerpts, and payer checklists required for a specific intake, eligibility, authorization, or appeal task.',
  },
  {
    title: 'BAA & Environment Boundaries',
    body: 'Production handling of regulated health data requires an executed Business Associate Agreement (where applicable) and environment-scoped configuration before live cutover.',
  },
  {
    title: 'No Unconsented Model Training',
    body: 'Client clinical packets, authorization drafts, and exception logs are isolated to the customer’s deployment boundary and are not used as general public training data.',
  },
]

const safeguards = [
  'Role-based access controls and least-privilege credentials for EHR and portal queues',
  'Encryption in transit and at rest across scoped staging and audit repositories',
  'Human-in-the-loop approval gates before prior authorizations, appeals, or EHR writes finalize',
  'Traceable logs capturing timestamps, actor IDs, source attachments, and exception reasons',
]

export default function HealthcareDataPolicyPage() {
  return (
    <PolicyPage
      title="Healthcare Data Policy"
      deck="How Greek Root AI structures boundaries, audit trails, and review gates around clinical, authorization, and revenue cycle records."
      sections={sections}
    >
      <section className="grid gap-x-12 gap-y-4 border-t py-9 lg:grid-cols-12">
        <h2 className="type-story lg:col-span-5">Baseline Controls</h2>
        <ul className="type-body lg:col-span-7">
          {safeguards.map((s) => (
            <li key={s} className="flex gap-4 border-t py-3 first:border-t-0 first:pt-0">
              <span aria-hidden className="mt-2 size-2.5 shrink-0 rounded-full bg-brand" />
              {s}
            </li>
          ))}
        </ul>
      </section>
    </PolicyPage>
  )
}
