import { IndustryPage } from '@/components/industry-page'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta(
  'AI Automation for Specialty Practices',
  'Prior authorization, referral and appeal automation for orthopedics, cardiology, oncology, imaging and surgical practices.',
  '/industries/specialty-practices',
)

export default function SpecialtyPracticesPage() {
  return <IndustryPage slug="specialty-practices" />
}
