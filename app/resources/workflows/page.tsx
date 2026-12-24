import { PageHead, ReviewCta, Wrap } from '@/components/site'
import { WorkflowExplorer } from '@/components/workflow-explorer'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'Workflow Map',
  'An interactive map of five healthcare administrative stages: intake, eligibility, prior authorization, exceptions and claim readiness.',
  '/resources/workflows',
)

export default function WorkflowPage() {
  return (
    <>
      <PageHead
        title="Five stages from intake to claim."
        deck="Choose a stage to see who owns it, what it needs, what it hands on, and the point where a person decides."
      />
      <Wrap className="pb-24 sm:pb-36">
        <WorkflowExplorer />
      </Wrap>
      <ReviewCta title="Ready to map these stages to your own systems?" text="Share your current intake, authorization or denial volume for a scoped review." />
    </>
  )
}
