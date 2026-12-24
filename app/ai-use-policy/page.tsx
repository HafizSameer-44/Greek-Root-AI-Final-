import { PolicyPage } from '@/components/site'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'AI Use Policy',
  'The guardrails governing how Greek Root AI uses models, extraction pipelines and human review in healthcare workflows.',
  '/ai-use-policy',
)

const sections = [
  {
    title: 'Drafting & Extraction, Not Autonomous Sign-Off',
    body: 'AI components assist with summarizing intake packets, mapping payer checklists, and drafting appeal narratives. Final authorization submissions, clinical escalations, and claim dispatches stay behind human-in-the-loop approval.',
  },
  {
    title: 'Confidence & Exception Routing',
    body: 'When source documents are illegible, contradictory, or missing payer attachments, the workflow halts automation and routes the item to a coordinator exception queue rather than guessing.',
  },
  {
    title: 'Grounding & No Fabricated Claims',
    body: 'Outputs must cite only verified packet fields and attached records. Across our documentation and operations, we avoid fabricated testimonials, inflated ROI claims, or unverified citations.',
  },
  {
    title: 'Prompt & Model Governance',
    body: 'System instructions, tool permissions, and output schemas are versioned per workflow so clinic and RCM teams can audit how a packet was assembled.',
  },
]

export default function AiUsePolicyPage() {
  return (
    <PolicyPage
      title="AI Use Policy"
      deck="The operating instructions and guardrails governing how Greek Root AI uses models, extraction pipelines, and human review in healthcare workflows."
      sections={sections}
    />
  )
}
