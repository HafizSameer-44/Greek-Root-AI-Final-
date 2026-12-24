import type { ImageName } from '@/lib/images'

export interface Industry {
  slug: string
  name: string
  subtitle: string
  headline: string
  deck: string
  cta: string
  image: ImageName
  alt: string
  description: string
  highlights: string[]
  workflowsTitle: string
  workflows: { title: string; text: string; service: string }[]
  fitTitle: string
  fitText: string
  outcomes: string[]
}

export const industries: Industry[] = [
  {
    slug: 'clinics',
    name: 'Clinics',
    subtitle: 'Primary care, urgent care and outpatient teams',
    headline: 'Clinic operations, without the backlog.',
    deck: 'Automation for primary care, urgent care and multi-provider outpatient clinics, where the same few people handle intake, authorizations and billing.',
    cta: 'Request a clinic review',
    image: 'clinic',
    alt: 'A modern single-story clinic with a glazed entrance, seen from the forecourt',
    description:
      'Front-desk intake, eligibility checks, prior authorizations and billing handoffs, organized without adding another portal to watch.',
    highlights: ['Pre-visit intake and consent', 'Eligibility and copay flags', 'Authorization packets and tracking'],
    workflowsTitle: 'Where clinic hours go every week',
    workflows: [
      { title: 'Patient intake and pre-visit forms', text: 'Clipboard packets become structured intake, with demographics, consent and insurance details ready for front-desk review.', service: 'administrative-automation' },
      { title: 'Prior authorization packets', text: 'Payer checklists, notes and attachments are assembled before submission, so referrals and imaging orders do not stall.', service: 'prior-authorization' },
      { title: 'Eligibility and coverage', text: 'Inactive policies, copay rules and deductible gaps are raised ahead of the appointment instead of at checkout.', service: 'eligibility-verification' },
      { title: 'Recall and open slots', text: 'Confirmations, reschedule requests and follow-up reminders are routed into clear staff queues.', service: 'ai-agents' },
      { title: 'Referral and document handoffs', text: 'Incoming faxes, lab summaries and specialist replies are tracked in one place, not buried in a shared inbox.', service: 'medical-document-processing' },
      { title: 'Claims and denial follow-up', text: 'Missing modifiers and documentation gaps are caught before billing, and appeal packets are organized when payers push back.', service: 'denial-management' },
    ],
    fitTitle: 'Designed for how clinic staff actually work.',
    fitText: 'Most clinics do not need another portal. They need fewer unworked queues, cleaner handoffs before the patient arrives, and exceptions that can be traced.',
    outcomes: [
      'Built to ease front-desk pressure during busy check-in hours',
      'Clear handoffs between medical assistants, billing and providers',
      'Staff sign-off on exceptions, authorizations and appeals',
      'Works beside your existing EHR and scheduling tools',
    ],
  },
  {
    slug: 'hospitals',
    name: 'Hospitals',
    subtitle: 'Multi-department and inpatient facilities',
    headline: 'Hospital operations, connected.',
    deck: 'Custom automation for hospital systems and multi-department facilities, where the same request may pass through five teams before it is finished.',
    cta: 'Request a hospital review',
    image: 'hospital',
    alt: 'A modern hospital with two white towers above a glazed ground floor',
    description:
      'High-volume authorizations, referral routing, denial follow-up and discharge handoffs, handled the same way in every department and recorded throughout.',
    highlights: ['Surgical and inpatient authorization queues', 'Referral and admission routing', 'Denial and appeal records ready for audit'],
    workflowsTitle: 'Built for work that crosses departments',
    workflows: [
      { title: 'High-volume prior authorization', text: 'Payer packets for surgery, imaging and inpatient admissions follow one standard, so care teams are not waiting on scattered emails and faxes.', service: 'prior-authorization' },
      { title: 'Multi-department intake', text: 'Referrals, pre-admission packets and transfer documents go directly to the right queue, with an owner and a status.', service: 'administrative-automation' },
      { title: 'Eligibility before admission', text: 'Coverage, policy limits and authorization rules are checked ahead of scheduled procedures.', service: 'eligibility-verification' },
      { title: 'Denials and appeal packets', text: 'Payer denials are grouped by reason, matched with documentation and drafted for billing review.', service: 'denial-management' },
      { title: 'Discharge paperwork', text: 'Discharge summaries, home-health orders and follow-up referrals are organized so the administrative handoff is complete.', service: 'medical-document-processing' },
      { title: 'Revenue cycle handoffs', text: 'Authorization status, claim exceptions and audit logs stay aligned between the EHR and revenue cycle systems.', service: 'revenue-cycle-automation' },
    ],
    fitTitle: 'One department at a time, without disruption.',
    fitText: 'Hospitals cannot afford downtime or decisions nobody can explain. Each workflow runs beside existing systems, with a clear record and staff sign-off.',
    outcomes: [
      'Consistent workflows across inpatient, outpatient and specialty units',
      'Clear escalation queues with staff review of every exception',
      'A record for each authorization, status change and appeal draft',
      'A phased rollout that starts with one department',
    ],
  },
  {
    slug: 'specialty-practices',
    name: 'Specialty Practices',
    subtitle: 'Orthopedics, cardiology, oncology and surgery',
    headline: 'Specialty care, without the authorization wait.',
    deck: 'Revenue cycle and document automation for orthopedics, cardiology, oncology, imaging and surgical practices with demanding payer requirements.',
    cta: 'Request a practice review',
    image: 'imaging',
    alt: 'A bright imaging suite with a scanner and patient table',
    description:
      'Medical necessity documentation, result routing and procedure approvals, prepared before the schedule is affected.',
    highlights: ['Procedure-specific authorization checklists', 'Fax and referral packet sorting', 'Appeals tied to clinical notes'],
    workflowsTitle: 'Built for high-documentation procedures',
    workflows: [
      { title: 'Complex procedure authorizations', text: 'Imaging reports, conservative-therapy history and payer criteria are compiled for each procedure.', service: 'prior-authorization' },
      { title: 'Referral packet intake', text: 'Diagnoses, referring notes and insurance details are read from faxed or digital referrals, so schedulers can book sooner.', service: 'medical-document-processing' },
      { title: 'Specialty benefit checks', text: 'Buy-and-bill rules, facility coverage and authorization thresholds are confirmed before high-cost services are scheduled.', service: 'eligibility-verification' },
      { title: 'Diagnostic result routing', text: 'Incoming pathology, imaging and lab documents are matched to open orders and passed to your clinical team for review.', service: 'administrative-automation' },
      { title: 'Treatment plan tracking', text: 'Authorizations for multi-visit plans and recurring infusions are followed without spreadsheets, including units and end dates.', service: 'ai-agents' },
      { title: 'Appeals and missing documents', text: 'Denial codes are traced to missing operative notes or records, and appeal packets are assembled for billing staff.', service: 'denial-management' },
    ],
    fitTitle: 'Protect the procedure schedule and the payment for it.',
    fitText: 'One missing clinical note can move a surgical date. Our workflows collect payer requirements early while your coordinators stay in control.',
    outcomes: [
      'Shaped around specialties with strict documentation rules',
      'Missing imaging and attachments found before the request is sent',
      'Staff sign-off before any authorization or appeal goes out',
      'Works beside specialty EHRs without changing how physicians chart',
    ],
  },
]

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug)!
