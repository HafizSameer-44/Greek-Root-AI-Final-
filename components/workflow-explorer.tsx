'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'

interface WorkflowStage {
  id: string
  title: string
  owner: string
  timing: string
  summary: string
  inputs: string[]
  gate: string
  output: string
  formOption: string
}

const stages: WorkflowStage[] = [
  {
    id: 'intake',
    title: 'Intake',
    owner: 'Front desk',
    timing: 'Before the visit',
    summary: 'Digital intake forms, demographics and consent records are collected, and missing fields are found before check-in.',
    inputs: ['Patient forms', 'Referral fax or PDF', 'Consent records'],
    gate: 'Incomplete packets pause for front-desk follow-up.',
    output: 'An intake summary ready for the EHR',
    formOption: 'Patient Intake',
  },
  {
    id: 'eligibility',
    title: 'Eligibility and payer rules',
    owner: 'Verification team',
    timing: 'At least a day ahead',
    summary: 'Plan status, copay rules and payer authorization triggers are checked against the order.',
    inputs: ['Subscriber ID', 'Procedure and diagnosis codes', 'Payer checklist'],
    gate: 'Inactive coverage, or a need for authorization, opens an exception.',
    output: 'Coverage status and an authorization flag',
    formOption: 'Eligibility Verification',
  },
  {
    id: 'prior-auth',
    title: 'Prior authorization',
    owner: 'Authorization coordinator',
    timing: 'Before scheduling is final',
    summary: 'Clinical notes, imaging summaries and medical-necessity items are grouped into a single packet for review.',
    inputs: ['Chart excerpts', 'Imaging reports', 'Prior therapy history'],
    gate: 'The coordinator approves the packet before it goes to the payer.',
    output: 'A submitted request with its tracking number',
    formOption: 'Prior Authorization',
  },
  {
    id: 'exceptions',
    title: 'Exceptions and denials',
    owner: 'Clinical or revenue cycle lead',
    timing: 'Sorted on arrival',
    summary: 'Coding mismatches are separated from missing clinical evidence, and structured appeal drafts are prepared.',
    inputs: ['Denial reason code', 'Remittance advice', 'Operative note'],
    gate: 'Appeals need specialist sign-off.',
    output: 'An appeal packet with its audit entry',
    formOption: 'Denial Appeals',
  },
  {
    id: 'claim',
    title: 'Claim readiness',
    owner: 'Billing',
    timing: 'Before submission',
    summary: 'Authorization references and resolved exceptions are confirmed as attached before the claim is sent.',
    inputs: ['Approved authorization number', 'Modifier checks', 'Review log'],
    gate: 'Unresolved holds stop the billing export.',
    output: 'A claim ready to submit, with its history',
    formOption: 'Billing & Claims Sync',
  },
]

export function WorkflowExplorer() {
  const [selected, setSelected] = useState(0)
  const s = stages[selected]

  return (
    <div>
      <div role="tablist" aria-label="Workflow stages" className="grid gap-2 sm:grid-cols-5">
        {stages.map((stage, i) => (
          <button
            key={stage.id}
            id={`tab-${stage.id}`}
            type="button"
            role="tab"
            aria-selected={i === selected}
            aria-controls="stage-panel"
            tabIndex={i === selected ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => {
              const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
              if (!move) return
              e.preventDefault()
              const next = (i + move + stages.length) % stages.length
              setSelected(next)
              document.getElementById(`tab-${stages[next].id}`)?.focus()
            }}
            className={cn(
              'flex min-h-13 items-center gap-3 rounded-2xl px-5 py-3 text-left font-[550] leading-snug transition-colors duration-300 sm:min-h-28 sm:flex-col sm:items-start sm:justify-between sm:py-4',
              i === selected ? 'bg-brand' : 'bg-surface hover:bg-line',
            )}
          >
            <span className={i === selected ? '' : 'text-quiet'}>{i + 1}</span>
            {stage.title}
          </button>
        ))}
      </div>

      <div id="stage-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} className="mt-3 rounded-media bg-surface p-6 sm:p-10 lg:p-12">
        <div key={s.id} className="page-in grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="flex flex-col lg:col-span-7">
            <h2 className="type-section">{s.title}</h2>
            <p className="type-deck mt-5">{s.summary}</p>
            <div className="mt-10 rounded-card bg-ink p-6 text-white sm:p-7 lg:mt-auto">
              <p className="text-sm text-brand">Your team decides</p>
              <p className="type-item mt-2">{s.gate}</p>
            </div>
          </div>
          <div className="lg:col-span-5">
            <dl>
              {[
                ['Owner', [s.owner]],
                ['When', [s.timing]],
                ['What it needs', s.inputs],
                ['What it produces', [s.output]],
              ].map(([k, v]) => (
                <div key={k as string} className="border-b border-ink/12 py-4 first:pt-0">
                  <dt className="text-sm text-quiet">{k}</dt>
                  {(v as string[]).map((x) => (
                    <dd key={x} className="mt-0.5 font-[550]">
                      {x}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
            <Link href={`/request-review?workflow=${encodeURIComponent(s.formOption)}`} className="btn btn-ink mt-7 w-full">
              Review this stage
              <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
