'use client'

import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { AlertCircle, ArrowRight, Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export const workflowOptions = [
  'Prior Authorization',
  'Patient Intake',
  'Eligibility Verification',
  'Denial Appeals',
  'Billing & Claims Sync',
  'Medical Document Processing',
  'AI Agents',
  'Custom Routing',
]

export const segmentOptions = ['Clinics', 'Hospitals', 'Specialty Practices']

type FieldName = 'fullName' | 'email' | 'organization' | 'notes'
type Errors = Partial<Record<FieldName, string>>

const labelClass = 'block font-[550]'
const chip = 'inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[0.9375rem] font-[550] transition-colors duration-300'

export function ReviewForm({ initialWorkflow, initialSegment }: { initialWorkflow?: string; initialSegment?: string }) {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [segment, setSegment] = useState(initialSegment ?? 'Clinics')
  const [ehrSystem, setEhrSystem] = useState('')
  const [workflows, setWorkflows] = useState<string[]>([initialWorkflow ?? 'Prior Authorization'])
  const [notes, setNotes] = useState('')
  const [companyWebsite, setCompanyWebsite] = useState('') // honeypot
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const formRef = useRef<HTMLFormElement>(null)

  const toggleWorkflow = (item: string) => {
    setWorkflows((prev) => (prev.includes(item) ? prev.filter((w) => w !== item) : [...prev, item]))
  }

  const clear = (field: FieldName) => setErrors((e) => (e[field] ? { ...e, [field]: undefined } : e))

  const validate = (): Errors => {
    const e: Errors = {}
    if (!fullName.trim()) e.fullName = 'Enter your name.'
    if (!email.trim()) e.email = 'Enter your work email.'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) e.email = 'Enter a full email address, such as name@clinic.org.'
    if (!organization.trim()) e.organization = 'Enter your clinic, hospital or practice.'
    if (!notes.trim()) e.notes = 'Describe the workflow you would like us to review.'
    return e
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'submitting') return
    const found = validate()
    setErrors(found)
    const first = (['fullName', 'email', 'organization', 'notes'] as const).find((f) => found[f])
    if (first) {
      setStatus('idle')
      formRef.current?.querySelector<HTMLElement>(`#${first}`)?.focus()
      return
    }
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch('/api/request-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          organization,
          segment,
          ehrSystem,
          workflows,
          notes,
          companyWebsite,
        }),
      })

      const data = (await response.json()) as { error?: string }

      if (!response.ok) {
        setStatus('error')
        setErrorMessage(data.error ?? 'Submission failed. Please try again.')
        return
      }

      setStatus('success')
      setFullName('')
      setEmail('')
      setOrganization('')
      setEhrSystem('')
      setNotes('')
    } catch {
      setStatus('error')
      setErrorMessage('Your request could not be sent. Check your connection and try again, or email contact@greekroot.org.')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="page-in overflow-hidden rounded-media bg-surface">
        <div className="flex items-center gap-4 bg-brand px-6 py-5 sm:px-8">
          <Check aria-hidden className="size-7 shrink-0" />
          <h2 className="type-story">Review request sent</h2>
        </div>
        <div className="p-6 sm:p-8">
          <p className="type-body">
            Your workflow details are on their way to <strong className="font-[550] text-ink">contact@greekroot.org</strong>. We will follow up with next steps
            and any questions about scope.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => setStatus('idle')} className="btn btn-ink">
              Send another request
            </button>
            <Link href="/resources/workflows" className="btn btn-line">
              See the workflow map
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const fieldProps = (name: FieldName) => ({
    id: name,
    name,
    required: true,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: 'field',
  })

  const errorFor = (name: FieldName) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 flex items-center gap-2 text-sm font-[550]">
        <AlertCircle aria-hidden className="size-4 shrink-0" />
        {errors[name]}
      </p>
    )

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-8" noValidate>
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Website</label>
        <input id="companyWebsite" name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" value={companyWebsite} onChange={(e) => setCompanyWebsite(e.target.value)} />
      </div>

      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full name
          </label>
          <input
            {...fieldProps('fullName')}
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value)
              clear('fullName')
            }}
          />
          {errorFor('fullName')}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Work email
          </label>
          <input
            {...fieldProps('email')}
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            placeholder="name@clinic.org"
            onChange={(e) => {
              setEmail(e.target.value)
              clear('email')
            }}
          />
          {errorFor('email')}
        </div>
        <div>
          <label htmlFor="organization" className={labelClass}>
            Clinic, hospital or practice
          </label>
          <input
            {...fieldProps('organization')}
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => {
              setOrganization(e.target.value)
              clear('organization')
            }}
          />
          {errorFor('organization')}
        </div>
        <div>
          <label htmlFor="ehrSystem" className={labelClass}>
            EHR or practice system <span className="font-normal">(optional)</span>
          </label>
          <input id="ehrSystem" name="ehrSystem" type="text" value={ehrSystem} onChange={(e) => setEhrSystem(e.target.value)} className="field" />
        </div>
      </div>

      <fieldset>
        <legend className={labelClass}>Type of organization</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {segmentOptions.map((option) => (
            <button key={option} type="button" aria-pressed={segment === option} onClick={() => setSegment(option)} className={cn(chip, segment === option ? 'bg-ink text-white' : 'bg-surface hover:bg-line')}>
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={labelClass}>Workflows to review</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {workflowOptions.map((item) => {
            const selected = workflows.includes(item)
            return (
              <button key={item} type="button" aria-pressed={selected} onClick={() => toggleWorkflow(item)} className={cn(chip, selected ? 'bg-brand' : 'bg-surface hover:bg-line')}>
                {selected && <Check aria-hidden className="size-4" />}
                {item}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor="notes" className={labelClass}>
          What slows this work down today?
        </label>
        <p id="notes-help" className="mt-1 text-sm text-quiet">
          Weekly volume, payers and handoffs are useful. Please do not include patient information.
        </p>
        <textarea
          {...fieldProps('notes')}
          aria-describedby={errors.notes ? 'notes-help notes-error' : 'notes-help'}
          rows={6}
          value={notes}
          onChange={(e) => {
            setNotes(e.target.value)
            clear('notes')
          }}
        />
        {errorFor('notes')}
      </div>

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-2xl bg-ink p-5 font-[550] text-white">
          <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="flex flex-col items-start justify-between gap-5 border-t pt-7 sm:flex-row sm:items-center">
        <p className="max-w-[30em] text-sm leading-relaxed text-quiet">
          Sent to contact@greekroot.org, with replies going to your work email. See our{' '}
          <Link href="/privacy-policy" className="link-line font-[550]">
            privacy policy
          </Link>
          .
        </p>
        <button type="submit" disabled={status === 'submitting'} className="btn btn-ink w-full sm:w-auto">
          {status === 'submitting' ? 'Sending…' : 'Send request'}
          <ArrowRight aria-hidden className="size-4" />
        </button>
      </div>
    </form>
  )
}
