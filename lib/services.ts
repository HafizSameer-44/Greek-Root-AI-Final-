import type { VisualName } from '@/components/visuals'

/** Who does the step: the system, or a person on your team. */
export type StepBy = 'auto' | 'staff'

export interface Service {
  slug: string
  name: string
  navNote: string
  /** Value preselected in the review form */
  formOption: string
  headline: string
  deck: string
  summary: string
  visual: VisualName
  intro: string[]
  steps: { title: string; text: string; by: StepBy }[]
  capabilities: { title: string; text: string }[]
  terms: { term: string; text: string }[]
  boundary: string
  related: string[]
}

export const services: Service[] = [
  {
    slug: 'eligibility-verification',
    name: 'AI Eligibility Verification',
    navNote: 'Coverage and benefit checks before the visit',
    formOption: 'Eligibility Verification',
    headline: 'Know the coverage before the patient arrives.',
    deck: 'Scheduled visits are checked against the payer ahead of time, so the front desk opens the day with a short list of problems instead of a long list of lookups.',
    summary:
      'Scheduled visits are checked against the payer ahead of time. Staff see only the ones that need a person.',
    visual: 'eligibility',
    intro: [
      'Eligibility looks like a small task. It is one lookup, repeated for every patient, across portals that each behave differently. When it is skipped or done late, the mistake surfaces weeks afterwards as a rejected claim or a surprise bill.',
      'We build the lookup into the schedule itself. Each upcoming visit is checked, the response is read into plain fields, and the result is attached where your team already works. What remains for people are the cases that deserve a person: a name that does not match, a plan that ended, a benefit that needs a phone call.',
    ],
    steps: [
      { title: 'Read the schedule', text: 'Upcoming visits are collected with subscriber, plan and visit type.', by: 'auto' },
      { title: 'Ask the payer', text: 'An eligibility request goes out through your clearinghouse, a payer connection or an approved portal.', by: 'auto' },
      { title: 'Read the response', text: 'Status, copay, deductible, referral and authorization flags are pulled into consistent fields.', by: 'auto' },
      { title: 'Work the exceptions', text: 'Staff resolve mismatches, inactive plans and unclear benefits from one queue.', by: 'staff' },
      { title: 'Record the outcome', text: 'The confirmed result is written to the agreed field or note, with the time and source.', by: 'auto' },
    ],
    capabilities: [
      { title: 'Batch checks on the schedule', text: 'Runs days ahead of the visit, then again close to it for coverage that changes.' },
      { title: 'Benefit details in plain fields', text: 'Copay, deductible, coinsurance and visit limits, in the same layout for every payer.' },
      { title: 'Authorization flags', text: 'Visits that look likely to need prior authorization are passed to that queue early.' },
      { title: 'Demographic mismatch checks', text: 'Differences in name, date of birth or member ID are raised before a claim is built.' },
      { title: 'One exception queue', text: 'Each item states what was found, what was expected and what to do next.' },
      { title: 'Traceable results', text: 'Every check keeps its timestamp and the response it was based on.' },
    ],
    terms: [
      { term: 'X12 270 / 271', text: 'The HIPAA-adopted transaction pair for eligibility and benefit requests and responses.' },
      { term: 'Coordination of benefits', text: 'Deciding which plan pays first when a patient has more than one.' },
    ],
    boundary: 'An eligibility response is not a guarantee of payment. Staff confirm anything unclear with the payer.',
    related: ['prior-authorization', 'administrative-automation', 'revenue-cycle-automation'],
  },
  {
    slug: 'prior-authorization',
    name: 'AI Prior Authorization',
    navNote: 'Packets assembled, tracked and signed off',
    formOption: 'Prior Authorization',
    headline: 'A complete packet, the first time it is sent.',
    deck: 'We assemble the order, the notes and the payer’s own requirements into one packet, show what is missing, and hold it until your coordinator approves.',
    summary:
      'The order, the notes and the payer’s requirements are assembled into one packet. Your coordinator approves before anything is sent.',
    visual: 'authorization',
    intro: [
      'Most of the work in prior authorization is not the decision. It is finding out whether approval is needed, locating the right note, matching it to the payer’s criteria, and chasing the answer. That work is spread across the chart, the portal, the fax line and someone’s memory.',
      'We bring it into one file per request. The system gathers the supporting documents, compares them with the checklist for that payer and service, and marks each requirement as met, missing or uncertain. Your coordinator sees the evidence beside the requirement and makes the call.',
    ],
    steps: [
      { title: 'Check whether approval is needed', text: 'The order is compared with the requirement list kept for that payer and service.', by: 'auto' },
      { title: 'Gather the evidence', text: 'Relevant notes, imaging reports and treatment history are located and attached.', by: 'auto' },
      { title: 'Mark the gaps', text: 'Each criterion is shown as met, missing or uncertain, with the source passage beside it.', by: 'auto' },
      { title: 'Review and approve', text: 'A coordinator or clinician corrects, completes and signs off the packet.', by: 'staff' },
      { title: 'Submit and follow', text: 'The approved request goes out by the payer’s accepted route and its status is tracked.', by: 'auto' },
      { title: 'Answer the payer', text: 'Requests for more information and peer-to-peer calls go to the right person with the file attached.', by: 'staff' },
    ],
    capabilities: [
      { title: 'Payer checklists', text: 'Requirements are stored by payer, plan and service, and maintained with your team.' },
      { title: 'Evidence beside the criterion', text: 'Reviewers see the exact passage being relied on, not a summary to take on trust.' },
      { title: 'Submission by accepted route', text: 'Electronic transaction, portal or fax, depending on what each payer supports.' },
      { title: 'Deadline tracking', text: 'Pending requests are ordered by urgency, visit date and expected decision date.' },
      { title: 'Expiry alerts', text: 'Approvals that end before the visit, or run short on units, are raised early.' },
      { title: 'A full history', text: 'What was sent, when, by whom, and what came back.' },
    ],
    terms: [
      { term: 'X12 278', text: 'The HIPAA-adopted transaction for referral and authorization requests.' },
      { term: 'CMS-0057-F', text: 'A federal rule that sets decision timeframes and requires specific denial reasons from impacted payers, starting in 2026.' },
    ],
    boundary: 'Medical necessity is a clinical judgment. The system prepares evidence for it and never makes it.',
    related: ['eligibility-verification', 'denial-management', 'medical-document-processing'],
  },
  {
    slug: 'denial-management',
    name: 'AI Denial Management & Appeals',
    navNote: 'Denials sorted, explained and answered',
    formOption: 'Denial Appeals',
    headline: 'Understand every denial. Answer the right ones.',
    deck: 'Denied claims are read, grouped by cause and matched with the documents that answer them, so your team appeals the right ones before the deadline.',
    summary:
      'Denials are read, grouped by cause and matched with the documents that answer them, ahead of each deadline.',
    visual: 'denials',
    intro: [
      'A denial code says why the payer did not pay. It does not say what went wrong inside your process. Those are different questions, and working only from the code means fixing the same claim again next month.',
      'We separate the two. Each denial is classified by the payer’s reason and by its likely internal cause: registration, authorization, coding, documentation or timing. Recoverable claims get a drafted appeal with the evidence attached. The pattern goes back to the team that can stop it.',
    ],
    steps: [
      { title: 'Collect the denials', text: 'Remittance files and payer letters are read into one worklist.', by: 'auto' },
      { title: 'Classify the cause', text: 'The payer’s reason code is paired with the likely internal source of the problem.', by: 'auto' },
      { title: 'Rank the work', text: 'Claims are ordered by value, deadline and the evidence available.', by: 'auto' },
      { title: 'Draft the response', text: 'A corrected claim or appeal letter is prepared with its supporting documents.', by: 'auto' },
      { title: 'Review and send', text: 'Billing or clinical staff edit, approve and decide what is worth appealing.', by: 'staff' },
      { title: 'Fix the source', text: 'Repeat causes are reported to the team that can prevent them.', by: 'staff' },
    ],
    capabilities: [
      { title: 'One list for codes and letters', text: 'Electronic remittance and scanned correspondence are handled together.' },
      { title: 'Cause as well as code', text: 'Denials are grouped by where they began, not only by how the payer labeled them.' },
      { title: 'Appeal drafts with sources', text: 'Every statement in a draft points to the document it came from.' },
      { title: 'Deadline control', text: 'Filing limits are tracked by payer and appeal level.' },
      { title: 'Resubmit or appeal', text: 'Simple corrections are separated from true appeals so each takes the right path.' },
      { title: 'Pattern reports', text: 'Recurring causes by payer, service, location and team.' },
    ],
    terms: [
      { term: 'X12 835', text: 'The HIPAA-adopted transaction for claim payment and remittance advice.' },
      { term: 'CARC and RARC', text: 'Claim adjustment reason codes and remittance advice remark codes: the payer’s stated reason.' },
    ],
    boundary: 'No appeal leaves without approval from your staff, and drafts use only documents already in the record.',
    related: ['revenue-cycle-automation', 'prior-authorization', 'medical-document-processing'],
  },
  {
    slug: 'revenue-cycle-automation',
    name: 'Healthcare Revenue Cycle Automation',
    navNote: 'From scheduling to payment, one connected record',
    formOption: 'Billing & Claims Sync',
    headline: 'One connected revenue cycle.',
    deck: 'Eight stages, several systems and many handoffs. We connect the steps so that what is learned at the front desk is still known when the claim is built.',
    summary:
      'Eight stages and many handoffs, connected so that what is learned at the front desk is still known when the claim is built.',
    visual: 'cycle',
    intro: [
      'Problems in the revenue cycle rarely appear where they start. A wrong member ID at registration becomes a rejected claim. An authorization number that never reached billing becomes a denial. Each stage does its work, and the loss happens in between.',
      'We automate the handoffs. Checks run before a claim leaves, information follows the account from stage to stage, and open items have an owner. You can start with a single stage and connect the next once the first is proven.',
    ],
    steps: [
      { title: 'Confirm the front end', text: 'Registration, eligibility and authorization details are checked for completeness.', by: 'auto' },
      { title: 'Check charges against the visit', text: 'Visits without charges, and charges without documentation, are raised.', by: 'auto' },
      { title: 'Confirm the coding', text: 'Certified coders review flagged encounters and make the final selection.', by: 'staff' },
      { title: 'Review the claim before it leaves', text: 'Payer edits, modifiers and authorization references are tested before submission.', by: 'auto' },
      { title: 'Follow the claim', text: 'Status is checked on a schedule and silence is treated as an exception.', by: 'auto' },
      { title: 'Settle the difference', text: 'Underpayments, denials and credit balances are decided by billing staff.', by: 'staff' },
    ],
    capabilities: [
      { title: 'Claim readiness checks', text: 'Missing or conflicting details are caught before the claim is sent.' },
      { title: 'Claim status follow-up', text: 'Routine status requests run on a schedule, with only exceptions sent to staff.' },
      { title: 'Payment posting support', text: 'Remittance lines are matched to claims and mismatches are set aside.' },
      { title: 'Work queues with owners', text: 'Every open item has a next step, a due date and a name.' },
      { title: 'Stage by stage reporting', text: 'See where accounts wait, and for how long, in your own data.' },
      { title: 'Alongside your current systems', text: 'Built around the practice management and billing tools you already use.' },
    ],
    terms: [
      { term: 'X12 837', text: 'The HIPAA-adopted transaction for submitting institutional, professional and dental claims.' },
      { term: 'X12 276 / 277', text: 'The HIPAA-adopted transaction pair for claim status requests and responses.' },
    ],
    boundary: 'Code selection, write-offs and patient balances remain decisions for your qualified staff.',
    related: ['denial-management', 'eligibility-verification', 'custom-solutions'],
  },
  {
    slug: 'medical-document-processing',
    name: 'Medical Document Processing',
    navNote: 'Faxes, scans and forms read into fields',
    formOption: 'Medical Document Processing',
    headline: 'From incoming documents to usable data.',
    deck: 'Referrals, records, letters and forms are identified, read and filed, with every extracted value linked to the place on the page it came from.',
    summary:
      'Referrals, records and letters are identified, read and filed, with every value linked to its place on the page.',
    visual: 'documents',
    intro: [
      'Healthcare still runs on documents. A referral arrives as eleven faxed pages, one of them upside down. The diagnosis is on page three, the insurance card is on page nine, and someone has to read all of it to know where it goes.',
      'We build readers for the documents you actually receive. Pages are separated and identified, the needed values are extracted, and each one is linked to its source. When the system is not sure, it says so and asks. That is what makes the output safe to use.',
    ],
    steps: [
      { title: 'Receive', text: 'Documents are collected from fax, scan, upload and secure inboxes.', by: 'auto' },
      { title: 'Sort', text: 'Bundles are split and each document is identified by type.', by: 'auto' },
      { title: 'Extract', text: 'Named fields are read, with the source location kept for each value.', by: 'auto' },
      { title: 'Confirm', text: 'Low-confidence or conflicting values are checked by staff beside the original page.', by: 'staff' },
      { title: 'File and route', text: 'The document is indexed to the right record and passed to the right queue.', by: 'auto' },
    ],
    capabilities: [
      { title: 'Document identification', text: 'Referrals, orders, results, authorizations, remittance letters and consent forms.' },
      { title: 'Field extraction', text: 'Demographics, member IDs, dates, ordering provider, codes and reference numbers.' },
      { title: 'Source links', text: 'Select any value to see the line on the page it was taken from.' },
      { title: 'Confidence thresholds', text: 'You decide what may pass and what must be reviewed, field by field.' },
      { title: 'Record matching', text: 'Suggested patient matches are shown with the reason. Uncertain ones are never filed automatically.' },
      { title: 'Structured output', text: 'Delivered to your record system, a work queue or a file your systems can import.' },
    ],
    terms: [
      { term: 'OCR', text: 'Optical character recognition: turning the image of a page into text.' },
      { term: 'Minimum necessary', text: 'The HIPAA principle of using only the information a task requires. We design extraction fields around it.' },
    ],
    boundary: 'The system reads documents for administrative use. It does not interpret results or offer clinical conclusions.',
    related: ['prior-authorization', 'administrative-automation', 'ai-agents'],
  },
  {
    slug: 'administrative-automation',
    name: 'Healthcare Administrative Automation',
    navNote: 'Intake, referrals, records and routing',
    formOption: 'Patient Intake',
    headline: 'Every department, working from one record.',
    deck: 'Intake, authorizations, records and billing each hold a piece of the same file. We connect the handoffs, so work moves without someone carrying it.',
    summary:
      'Intake, authorizations, records and billing are connected, so work moves between departments without someone carrying it.',
    visual: 'departments',
    intro: [
      'Ask why a task is late and the answer is usually another department. The form was filled in but not forwarded. The referral arrived but was not assigned. Nobody made a mistake, and the patient still waited.',
      'Administrative automation is mostly about those gaps. We map how a request really travels, agree who owns each step, and then automate the movement: collecting, checking, assigning, reminding and recording. The work arrives complete, at the right desk, with its history attached.',
    ],
    steps: [
      { title: 'Collect once', text: 'Intake forms, consents and insurance details are captured before the visit in one structured set.', by: 'auto' },
      { title: 'Check for gaps', text: 'Missing signatures, expired referrals and incomplete fields are found on arrival.', by: 'auto' },
      { title: 'Assign the work', text: 'Each item is routed by rules your managers set and can change.', by: 'auto' },
      { title: 'Handle the unusual', text: 'Staff take the items that fall outside the rules, with the history in view.', by: 'staff' },
      { title: 'Close the loop', text: 'Completion is recorded and the next department is notified.', by: 'auto' },
    ],
    capabilities: [
      { title: 'Pre-visit intake', text: 'Demographics, consent and insurance details, collected ahead and checked for completeness.' },
      { title: 'Referral handling', text: 'Incoming referrals are read, assigned and tracked until the visit is booked.' },
      { title: 'Department routing', text: 'Clear ownership across front desk, records, authorization and billing teams.' },
      { title: 'Reminders and escalation', text: 'Items that wait too long move up to a named person.' },
      { title: 'Records requests', text: 'Requests are logged, checked for authorization and queued for release by your staff.' },
      { title: 'Operational reporting', text: 'Volume, waiting time and backlog for every queue.' },
    ],
    terms: [
      { term: 'HL7 and FHIR', text: 'Common standards for exchanging data with health record systems. Which one applies depends on your vendor.' },
      { term: 'Work queue', text: 'An ordered list of open items with an owner, a status and a due date.' },
    ],
    boundary: 'Urgent and clinical messages are never triaged by automation. They go straight to your clinical team.',
    related: ['ai-agents', 'medical-document-processing', 'eligibility-verification'],
  },
  {
    slug: 'ai-agents',
    name: 'Hospital & Clinic AI Agents',
    navNote: 'Assistants with a defined job and limits',
    formOption: 'AI Agents',
    headline: 'AI agents with a defined role and clear limits.',
    deck: 'Each agent has one administrative role, a fixed set of tools and a point where it must stop and ask. Your staff stay in control.',
    summary:
      'Each agent has one administrative role, a fixed set of tools, and a point where it must stop and ask.',
    visual: 'agents',
    intro: [
      'An AI agent is software that can take several steps towards a goal: look something up, compare it, prepare a document, send it on. That is useful in administration, and it is also the reason to be strict about what an agent may do.',
      'We define an agent the way you would define a role. What it is responsible for, which systems it may open, what it may change, and which decisions belong to someone else. Every action is recorded. Access can be reduced or withdrawn at any time.',
    ],
    steps: [
      { title: 'Define the role', text: 'We agree the tasks, the permitted systems and the points that need approval.', by: 'staff' },
      { title: 'Take the request', text: 'The agent receives an item from a queue, form, inbox or schedule.', by: 'auto' },
      { title: 'Do the preparation', text: 'It gathers, compares and drafts, using only its permitted tools.', by: 'auto' },
      { title: 'Stop at the gate', text: 'Anything that sends, submits or changes a record waits for approval where you require it.', by: 'staff' },
      { title: 'Log the work', text: 'Inputs, actions, sources and approvals are kept for review.', by: 'auto' },
    ],
    capabilities: [
      { title: 'Eligibility agent', text: 'Works through the schedule and returns only what needs attention.' },
      { title: 'Authorization agent', text: 'Builds packets, watches status and prepares replies.' },
      { title: 'Denials agent', text: 'Reads remittance, groups causes and drafts responses.' },
      { title: 'Document agent', text: 'Sorts the incoming fax queue and files with confirmation.' },
      { title: 'Front desk assistant', text: 'Handles routine administrative questions, scheduling requests and form reminders.' },
      { title: 'Permissions and logs', text: 'Role-based access for every agent, with a complete action history.' },
    ],
    terms: [
      { term: 'Human in the loop', text: 'A design in which a person must approve before a step takes effect.' },
      { term: 'Least privilege', text: 'Giving each agent only the access its role requires.' },
    ],
    boundary: 'Our agents do administrative work. They do not diagnose, triage or give medical advice.',
    related: ['administrative-automation', 'custom-solutions', 'prior-authorization'],
  },
  {
    slug: 'custom-solutions',
    name: 'Custom Healthcare AI Solutions',
    navNote: 'Built on the plan of your own workflow',
    formOption: 'Custom Routing',
    headline: 'Built around the way you already work.',
    deck: 'When the work does not fit a product, we map how it really happens, then build the missing parts around the systems you keep.',
    summary:
      'When the work does not fit a product, we map how it really happens and build the missing parts.',
    visual: 'custom',
    intro: [
      'Every organization has a process that no vendor sells a tool for: a regional payer with its own form, a specialty with unusual documentation, a merger that left two of everything. These are often the tasks that take the most hours.',
      'We start by watching the work, not by presenting a platform. You receive a written plan showing each step, who does it, what could be automated and what should not be. If automation is not the right answer, the plan will say that too.',
    ],
    steps: [
      { title: 'Watch the work', text: 'We sit with the people who do the task and record how it really runs.', by: 'staff' },
      { title: 'Write the plan', text: 'Steps, systems, volumes, exceptions and approval points are set out on one page.', by: 'staff' },
      { title: 'Build one part', text: 'The highest-friction step is built first and tested on de-identified or approved data.', by: 'auto' },
      { title: 'Run side by side', text: 'The new step runs next to the current process while your team compares results.', by: 'staff' },
      { title: 'Extend', text: 'Further parts are added only once the first has earned its place.', by: 'auto' },
    ],
    capabilities: [
      { title: 'Workflow assessment', text: 'A written map of the process with practical recommendations.' },
      { title: 'System integration', text: 'Connections through the interfaces your vendors provide and permit.' },
      { title: 'Internal tools', text: 'Review screens and work queues shaped to your team’s day.' },
      { title: 'Payer-specific logic', text: 'Rules and forms for the payers that matter in your region.' },
      { title: 'Specialty documents', text: 'Extraction designed for the records your specialty produces.' },
      { title: 'Handover and support', text: 'Documentation, staff training and an agreed support arrangement.' },
    ],
    terms: [
      { term: 'Business associate agreement', text: 'The contract HIPAA requires before a vendor handles protected health information for you.' },
      { term: 'Shadow run', text: 'Operating a new process beside the current one, without acting on its output, to compare results.' },
    ],
    boundary: 'Scope, data access, acceptance tests and support are agreed in writing before any build begins.',
    related: ['ai-agents', 'revenue-cycle-automation', 'administrative-automation'],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
