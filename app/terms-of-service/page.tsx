import { PolicyPage } from '@/components/site'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta('Terms of Service', 'The terms that apply to the Greek Root AI website and services.', '/terms-of-service')

const sections = [
  {
    title: 'Scope of Services',
    body: 'Greek Root AI provides custom workflow automation, intake structuring, eligibility verification support, prior authorization packet preparation, and revenue cycle tooling for clinics, hospitals, and specialty practices. Specific deliverables, SLAs, and acceptance criteria are governed by a written statement of work or master agreement.',
  },
  {
    title: 'No Medical or Legal Advice',
    body: 'Content, guides, and automated outputs provided by Greek Root AI do not constitute medical diagnosis, clinical treatment advice, coding certification, or legal counsel. Licensed clinicians, coders, and compliance officers remain responsible for final decisions.',
  },
  {
    title: 'Customer Responsibilities & Acceptable Use',
    body: 'Customers must ensure they have lawful authority to connect EHR systems, payer portals, or datasets, and must not use our services for unlawful scraping, unauthorized access, or automated submission without required internal approvals.',
  },
  {
    title: 'Intellectual Property & Changes',
    body: 'Each party retains ownership of its pre-existing intellectual property and underlying records. We may update these terms periodically; continued use after publication reflects acceptance of the revised terms.',
  },
]

export default function TermsOfServicePage() {
  return <PolicyPage title="Terms of Service" deck="Effective date: December 2026" sections={sections} />
}
