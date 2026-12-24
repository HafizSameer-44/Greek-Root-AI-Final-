import { IndustryPage } from '@/components/industry-page'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'AI Automation for Hospitals',
  'Authorization, routing, denial and revenue cycle automation for hospital systems and multi-department facilities.',
  '/industries/hospitals',
)

export default function HospitalsPage() {
  return <IndustryPage slug="hospitals" />
}
