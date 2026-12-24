import { PolicyPage } from '@/components/site'
import { pageMeta } from '@/lib/site'

export const metadata = pageMeta('Privacy Policy', 'How Greek Root AI collects, uses and retains the information submitted through this website.', '/privacy-policy')

const sections = [
  {
    title: 'Information We Collect',
    body: 'When you request a review or contact Greek Root AI, we collect business contact details such as your name, work email, organization name, healthcare segment, EHR environment, and workflow notes. We do not ask for public website visitors to submit live patient medical records or protected health information (PHI) through general marketing forms.',
  },
  {
    title: 'How We Use Submitted Data',
    body: 'Submitted details are routed to contact@greekroot.org to scope automation workflows, respond to inquiries, coordinate technical pilots, and maintain security and abuse-prevention logs.',
  },
  {
    title: 'Subprocessors & Delivery',
    body: 'We rely on infrastructure and form/email delivery providers solely to transmit and store operational messages. We do not sell, rent, or trade contact lists or client workflow descriptions to third-party data brokers.',
  },
  {
    title: 'Retention, Access & Deletion',
    body: 'Inquiry records are retained only as long as necessary for scoping, active engagements, or legal compliance. You may request access, correction, or deletion of your inquiry details by emailing contact@greekroot.org.',
  },
]

export default function PrivacyPolicyPage() {
  return <PolicyPage title="Privacy Policy" deck="Effective date: December 2026" sections={sections} />
}
