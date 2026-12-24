import { PageHead, ReviewCta, Wrap } from '@/components/site'
import { GuidesDirectory } from '@/components/guides-directory'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'Implementation Guides',
  'Checklists for healthcare administrative automation: prior authorization, intake and eligibility, denial appeals, EHR handoffs, rollout and governance.',
  '/resources/guides',
)

export default function ImplementationGuidesPage() {
  return (
    <>
      <PageHead
        title="Six checklists to use before you automate anything."
        deck="Short, practical guides for clinics, hospitals and specialty practices. Each one names what to settle first."
      />
      <Wrap className="pb-24 sm:pb-36">
        <GuidesDirectory />
      </Wrap>
      <ReviewCta
        title="Need these adapted to your EHR and payers?"
        text="Share your current intake, authorization or billing volume and we will outline a phased plan."
      />
    </>
  )
}
