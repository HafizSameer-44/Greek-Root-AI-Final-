import { IndustryPage } from '@/components/industry-page'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'AI Automation for Clinics',
  'Intake, eligibility, prior authorization and billing automation for primary care, urgent care and outpatient clinics.',
  '/industries/clinics',
)

export default function ClinicsPage() {
  return <IndustryPage slug="clinics" />
}
