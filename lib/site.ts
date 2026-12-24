import type { Metadata } from 'next'

export const site = {
  name: 'Greek Root AI',
  url: 'https://www.greekroot.org',
  email: 'contact@greekroot.org',
  linkedin: 'https://www.linkedin.com/company/greekroot-ai',
  description:
    'Greek Root AI designs AI automation for US healthcare administration: eligibility verification, prior authorization, denials and appeals, revenue cycle and medical documents, with staff approval built in.',
}

export const industriesNav = [
  { href: '/industries/clinics', label: 'Clinics', note: 'Primary care, urgent care and outpatient' },
  { href: '/industries/hospitals', label: 'Hospitals', note: 'Multi-department and inpatient facilities' },
  { href: '/industries/specialty-practices', label: 'Specialty Practices', note: 'High-documentation procedures' },
]

export const resourcesNav = [
  { href: '/resources/guides', label: 'Implementation Guides', note: 'Checklists for each workflow' },
  { href: '/resources/workflows', label: 'Workflow Map', note: 'Five stages, from intake to claim' },
  { href: '/security-faq', label: 'Security & FAQ', note: 'Data handling and common questions' },
]

export const companyNav = [
  { href: '/about', label: 'About', note: 'How we work and what we avoid' },
  { href: '/team', label: 'Team', note: 'The people behind the company' },
]

export const legalNav = [
  { href: '/terms-of-service', label: 'Terms of Service' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/ai-use-policy', label: 'AI Use Policy' },
  { href: '/healthcare-data-privacy', label: 'Healthcare Data & Privacy' },
]

/** Page metadata with canonical URL and social tags. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: 'website',
      locale: 'en_US',
      images: [{ url: '/assets/brand/og-image.png', width: 1200, height: 630, alt: site.name }],
    },
    twitter: { card: 'summary_large_image', title: `${title} | ${site.name}`, description, images: ['/assets/brand/og-image.png'] },
  }
}

export const faqs = [
  {
    q: 'What does Greek Root AI do?',
    a: 'We design and build AI automation for healthcare administration in the United States: eligibility checks, prior authorization, denials and appeals, revenue cycle work, document processing and custom workflows. We do not build clinical or diagnostic tools.',
    home: true,
  },
  {
    q: 'Does the AI make decisions about patients?',
    a: 'No. AI handles reading, checking and drafting. Submissions, appeals, medical necessity and anything uncertain are routed to your staff, who keep final oversight and sign-off.',
    home: true,
  },
  {
    q: 'How do you handle protected health information?',
    a: 'A business associate agreement is signed before we handle any protected health information. Workflows are designed to use the minimum information a task needs, with role-based access, encryption in transit and at rest, audit logs, and retention rules agreed with you. Where a workflow allows it, information can be removed once the handoff is confirmed.',
    home: true,
  },
  {
    q: 'Which EHR and billing systems can you work with?',
    a: 'It depends on the interfaces your vendor provides and your agreement with them. We scope connections using common standards such as FHIR, HL7 and X12, approved APIs, or file exchange. Tell us which systems you use and we will explain what is realistic before you commit.',
    home: true,
  },
  {
    q: 'Can you handle requirements that differ by payer?',
    a: 'Yes. Requirements are kept as checklists by payer, plan and service. We build the first set with your team, then update it as payer rules change and as your own outcomes show what is missing.',
    home: false,
  },
  {
    q: 'How long does a first project take?',
    a: 'We plan for about three to six weeks for a first workflow, depending on its size and on system access. That covers a workflow audit, a build in a staged environment, and a supervised pilot before anything is expanded.',
    home: true,
  },
  {
    q: 'What happens when a claim or authorization is denied?',
    a: 'The denial is flagged, the payer’s stated reason is read, and the related documents are gathered. A draft response is prepared for your team to review, edit and send. Nothing is appealed without approval.',
    home: false,
  },
  {
    q: 'Do we have to replace our current systems?',
    a: 'No. We build around the systems and habits your team already has, beginning with one workflow. If a process would be better fixed without AI, we will tell you.',
    home: true,
  },
]
