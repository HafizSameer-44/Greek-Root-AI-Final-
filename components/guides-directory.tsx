'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

type GuideCategory = 'All' | 'Prior Auth' | 'Intake & EHR' | 'Revenue Cycle'

interface Guide {
  id: string
  category: Exclude<GuideCategory, 'All'>
  title: string
  summary: string
  checklist: string[]
  template: string
}

const guides: Guide[] = [
  {
    id: 'prior-auth-packets',
    category: 'Prior Auth',
    title: 'Prior authorization packets',
    summary: 'Standardize payer checklists, clinical notes and imaging attachments before submission, so requests do not stall in email or fax threads.',
    checklist: ['Map your ten most frequent procedure codes by payer rule set', 'Validate medical-necessity fields before coordinator sign-off', 'Log submission times, reference IDs and follow-up dates'],
    template: 'Payer readiness checklist',
  },
  {
    id: 'digital-intake-routing',
    category: 'Intake & EHR',
    title: 'Pre-visit intake and eligibility',
    summary: 'Move demographics, consent forms and coverage checks ahead of check-in, so front-desk teams spend less time re-keying.',
    checklist: ['Capture structured intake 24 to 48 hours before the appointment', 'Flag inactive plans, copay gaps and referral expirations early', 'Route incomplete packets to a single exception queue'],
    template: 'Check-in exception queue',
  },
  {
    id: 'denial-appeal-packets',
    category: 'Revenue Cycle',
    title: 'Denial triage and appeal packets',
    summary: 'Group denied claims by code, pair missing evidence with each reason, and prepare structured drafts for billing review.',
    checklist: ['Separate coding mismatches from missing documentation', 'Attach operative notes or lab summaries for review', 'Track appeal deadlines and resubmission outcomes in one log'],
    template: 'Appeal evidence matrix',
  },
  {
    id: 'ehr-safe-handoffs',
    category: 'Intake & EHR',
    title: 'EHR-safe reading and writing',
    summary: 'Connect intake summaries, authorization status and exception notes alongside your existing EHR, without replacing it.',
    checklist: ['Restrict automated writes to agreed staging or note fields', 'Keep clinician sign-off before final record updates', 'Verify role-based access and connection error alerts'],
    template: 'Integration scope specification',
  },
  {
    id: 'phased-clinic-rollout',
    category: 'Prior Auth',
    title: 'A 30-day phased rollout',
    summary: 'Launch one high-friction workflow first, such as imaging authorizations or referral intake, before expanding across departments.',
    checklist: ['Week 1: record current turnaround times and error sources', 'Weeks 2 and 3: run the automation beside coordinator queues', 'Week 4: extend the rules and confirm escalation owners'],
    template: 'Pilot rollout outline',
  },
  {
    id: 'audit-trails-governance',
    category: 'Revenue Cycle',
    title: 'Audit trails, retention and approval',
    summary: 'Keep decision logs, reviewer ownership and data-handling boundaries that hold up in compliance and leadership reviews.',
    checklist: ['Record AI-prepared drafts separately from human approvals', 'Define response times for urgent payer items', 'Align retention and deletion rules with internal policy'],
    template: 'Compliance review sheet',
  },
]

const categories: GuideCategory[] = ['All', 'Prior Auth', 'Intake & EHR', 'Revenue Cycle']

export function GuidesDirectory() {
  const [selected, setSelected] = useState<GuideCategory>('All')
  const visible = selected === 'All' ? guides : guides.filter((g) => g.category === selected)

  return (
    <div>
      <div className="flex flex-wrap gap-2 pb-8" role="group" aria-label="Filter guides by topic">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={selected === c}
            onClick={() => setSelected(c)}
            className={cn('min-h-11 rounded-full px-5 text-[0.9375rem] font-[550] transition-colors duration-300', selected === c ? 'bg-ink text-white' : 'bg-surface hover:bg-line')}
          >
            {c}
          </button>
        ))}
        <p className="sr-only" aria-live="polite">
          {visible.length} guides shown
        </p>
      </div>
      <div className="border-b">
        {visible.map((g) => (
          <article key={g.id} className="page-in grid gap-x-12 gap-y-6 border-t py-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="type-story">{g.title}</h2>
              <p className="type-body mt-3">{g.summary}</p>
            </div>
            <ol className="lg:col-span-4">
              {g.checklist.map((step) => (
                <li key={step} className="flex gap-3 border-t py-3 leading-snug first:border-t-0 first:pt-1">
                  <span aria-hidden className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="lg:col-span-3 lg:pl-4">
              <p className="text-sm text-quiet">Working document</p>
              <p className="mt-0.5 font-[550]">{g.template}</p>
              <Link href="/request-review" className="mt-2 inline-flex min-h-11 items-center font-[550]">
                <span className="link-line">Ask for a walkthrough</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
