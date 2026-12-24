import type { CSSProperties, ReactNode } from 'react'
import { Check, CornerDownRight, FileText, Minus } from 'lucide-react'
import { Mark } from '@/components/site'
import { Reveal } from '@/components/motion'
import { cn } from '@/lib/utils'

/*
  Interface visuals for each service. They are illustrations, not live data:
  every record is labelled as an example and none refers to a patient.
*/
const seq = (i: number) => ({ '--i': i }) as CSSProperties

type Tone = 'done' | 'staff' | 'wait'
function Status({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[0.8125rem] font-[550] leading-5',
        tone === 'done' && 'bg-brand text-ink',
        tone === 'staff' && 'bg-ink text-white',
        tone === 'wait' && 'bg-surface text-quiet',
      )}
    >
      {children}
    </span>
  )
}

function PanelHead({ title, side }: { title: string; side?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b px-5 py-4">
      <p className="flex items-center gap-2.5 font-[550] leading-snug min-[360px]:whitespace-nowrap tracking-[-0.01em]">
        <Mark className="hidden size-4 text-brand sm:block" />
        {title}
      </p>
      {side && <span className="whitespace-nowrap text-sm text-quiet">{side}</span>}
    </div>
  )
}

const Row = ({ i, children, className }: { i: number; children: ReactNode; className?: string }) => (
  <div style={seq(i)} className={cn('seq flex items-center justify-between gap-3 border-b px-5 py-3.5 last:border-b-0', className)}>
    {children}
  </div>
)

function Eligibility() {
  const rows: [string, string, string, Tone][] = [
    ['8:30', 'Plan A, member ID matched', 'Active', 'done'],
    ['8:45', 'Plan C, copay recorded', 'Active', 'done'],
    ['9:15', 'Plan B, coverage ended', 'Needs staff', 'staff'],
    ['9:30', 'Plan A, referral on file', 'Active', 'done'],
    ['10:00', 'Plan D, request sent', 'Checking', 'wait'],
  ]
  return (
    <div className="panel mx-auto w-full max-w-[30rem]">
      <PanelHead title="Tomorrow’s visits" side="Example" />
      {rows.map(([t, d, s, tone], i) => (
        <Row key={t} i={i}>
          <span className="w-12 shrink-0 text-[0.9375rem] tabular-nums text-quiet">{t}</span>
          <span className="min-w-0 flex-1 text-[0.9375rem] leading-snug">{d}</span>
          <Status tone={tone}>{s}</Status>
        </Row>
      ))}
    </div>
  )
}

function Authorization() {
  const rows: [string, string, boolean][] = [
    ['Order matches the requested service', 'Order, page 1', true],
    ['Imaging report within the time limit', 'Report, page 2', true],
    ['Earlier treatment documented', 'Progress note, page 3', true],
    ['Specialist note attached', 'Not found in the record', false],
  ]
  return (
    <div className="panel mx-auto w-full max-w-[32rem]">
      <PanelHead title="Authorization packet" side="Example" />
      {rows.map(([c, src, ok], i) => (
        <Row key={c} i={i} className="items-start">
          <span className={cn('mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full', ok ? 'bg-brand' : 'bg-ink text-white')}>
            {ok ? <Check className="size-3" strokeWidth={3} /> : <Minus className="size-3" strokeWidth={3} />}
          </span>
          <span className="min-w-0 flex-1 leading-snug">
            <span className="block text-[0.9375rem] font-[550]">{c}</span>
            <span className="mt-0.5 block text-sm text-quiet">{src}</span>
          </span>
        </Row>
      ))}
      <div style={seq(5)} className="seq flex items-center justify-between gap-3 border-t bg-surface/70 px-5 py-4 text-[0.9375rem]">
        <span className="leading-snug">Held for coordinator approval</span>
        <Status tone="staff">3 of 4 met</Status>
      </div>
    </div>
  )
}

function Denials() {
  const causes: [string, number][] = [
    ['Authorization', 86],
    ['Documentation', 64],
    ['Registration', 47],
    ['Timing', 22],
  ]
  return (
    <div className="mx-auto grid w-full max-w-[34rem] gap-3">
      <div className="panel">
        <PanelHead title="Denials by likely cause" side="Example" />
        <div className="grid gap-4 px-5 py-5">
          {causes.map(([c, w], i) => (
            <div key={c} className="grid grid-cols-[7.25rem_1fr] items-center gap-3 text-[0.9375rem]">
              <span>{c}</span>
              <span className="h-2.5 rounded-full bg-surface">
                <span style={{ ...seq(i), width: `${w}%` }} className={cn('grow block h-full rounded-full', i ? 'bg-ink' : 'bg-brand')} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={seq(4)} className="seq panel flex items-start gap-4 p-5 sm:ml-12">
        <FileText className="mt-0.5 size-5 shrink-0" strokeWidth={1.75} />
        <div className="min-w-0 flex-1">
          <p className="font-[550] leading-snug">Appeal draft ready for review</p>
          <p className="mt-1 text-sm leading-snug text-quiet">Two documents attached. Filing deadline tracked.</p>
        </div>
        <Status tone="staff">Review</Status>
      </div>
    </div>
  )
}

export const cycle = ['Scheduling', 'Eligibility', 'Authorization', 'Charge capture', 'Coding', 'Claim', 'Denials', 'Payment']

/** The revenue cycle as a closed track. A signal travels the loop on capable browsers. */
function RevenueCycle() {
  const X = [110, 370, 630, 890]
  const at = (i: number): [number, number] => (i < 4 ? [X[i], 90] : [X[7 - i], 330])
  const path = 'M110 90H890A120 120 0 0 1 890 330H110A120 120 0 0 1 110 90Z'
  return (
    <svg viewBox="-24 18 1048 396" className="mx-auto w-full max-w-[60rem]">
      <path d={path} fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth="2" />
      <path d={path} pathLength={1} fill="none" stroke="var(--brand)" strokeWidth="3" className="draw" />
      {cycle.map((c, i) => {
        const [x, y] = at(i)
        return (
          <g key={c}>
            <circle cx={x} cy={y} r="24" fill="var(--node, #0a0a0a)" stroke="var(--brand)" strokeWidth="2.5" />
            <text x={x} y={y + 7} textAnchor="middle" fontSize="20" fontWeight="550" fill="currentColor">
              {i + 1}
            </text>
            <text x={x} y={i < 4 ? y + 62 : y - 42} textAnchor="middle" fontSize="23" fontWeight="500" letterSpacing="-.4" fill="currentColor">
              {c}
            </text>
          </g>
        )
      })}
      <circle r="8" fill="var(--brand)" className="motion-reduce:hidden">
        <animateMotion dur="14s" repeatCount="indefinite" path={path} />
      </circle>
    </svg>
  )
}

/** Narrow screens get the same cycle as a readable list. */
function RevenueCycleList() {
  return (
    <ol className="relative mx-auto grid w-full max-w-[22rem] gap-5">
      <span className="absolute bottom-4 left-[1.0625rem] top-4 w-0.5 bg-brand" />
      {cycle.map((c, i) => (
        <li key={c} style={seq(i)} className="seq relative flex items-center gap-4 text-lg font-[550] tracking-[-0.015em]">
          <span className="flex size-9 items-center justify-center rounded-full border-2 border-brand bg-[var(--node,#0a0a0a)] text-sm">{i + 1}</span>
          {c}
        </li>
      ))}
    </ol>
  )
}

function Documents() {
  const lines = [92, 78, 0, 64, 88, 0, 71, 84, 58]
  const fields: [string, string, Tone, string][] = [
    ['Document type', 'Referral', 'done', 'Read'],
    ['Ordering provider', 'Page 1, line 3', 'done', 'Read'],
    ['Service requested', 'Page 1, line 6', 'done', 'Read'],
    ['Reference number', 'Unclear on scan', 'staff', 'Confirm'],
  ]
  return (
    <div className="mx-auto grid w-full max-w-[42rem] items-center gap-4 sm:grid-cols-[1fr_1.45fr] sm:gap-0">
      <div className="panel mx-auto aspect-[3/4] w-40 rounded-xl p-5 sm:w-full sm:p-6">
        <div className="mb-5 h-2.5 w-1/2 rounded-full bg-ink" />
        {lines.map((w, i) => (
          <div key={i} className="mb-3 h-2 rounded-full bg-line sm:mb-4" style={{ width: `${w || 96}%`, background: w ? undefined : 'transparent' }}>
            {!w && <span style={seq(i / 2)} className="grow -my-1 block h-4 rounded bg-brand" />}
          </div>
        ))}
      </div>
      <div className="panel sm:-ml-5">
        <PanelHead title="Extracted fields" side="Example" />
        {fields.map(([k, v, tone, s], i) => (
          <Row key={k} i={i}>
            <span className="min-w-0 leading-snug">
              <span className="block text-[0.9375rem] font-[550]">{k}</span>
              <span className="block text-sm text-quiet">{v}</span>
            </span>
            <Status tone={tone}>{s}</Status>
          </Row>
        ))}
      </div>
    </div>
  )
}

function Departments() {
  const lanes: [string, [string, number, number, Tone][]][] = [
    ['Front desk', [['Intake received', 1, 3, 'done']]],
    ['Authorizations', [['Referral checked', 2, 5, 'done']]],
    ['Records', [['Consent on file', 3, 5, 'done'], ['Release', 5, 7, 'staff']]],
    ['Billing', [['Account ready', 5, 7, 'done']]],
  ]
  return (
    <div className="panel mx-auto w-full max-w-[42rem]">
      <PanelHead title="One request, four departments" side={<span className="hidden sm:inline">Example route</span>} />
      {lanes.map(([d, items], r) => (
        <div key={d} className="grid gap-2 border-b px-5 py-4 last:border-b-0 sm:grid-cols-[8.5rem_1fr] sm:items-center">
          <span className="text-[0.9375rem] font-[550]">{d}</span>
          <div className="grid grid-cols-6 gap-1.5">
            {items.map(([t, a, b, tone]) => (
              <span
                key={t}
                style={{ ...seq(r + a / 3), gridColumn: `${a} / ${b}`, gridRow: 1 }}
                className={cn('seq flex items-center rounded-lg px-2.5 py-2 text-[0.8125rem] font-[550] leading-tight', tone === 'done' ? 'bg-brand' : 'bg-ink text-white')}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Agents() {
  const log: [string, string, Tone][] = [
    ['Opened the authorization queue', 'Permitted system', 'done'],
    ['Collected three supporting documents', 'Sources recorded', 'done'],
    ['Prepared the submission', 'Draft only', 'done'],
    ['Stopped before sending', 'Approval is required for this step', 'staff'],
  ]
  return (
    <div className="panel mx-auto w-full max-w-[31rem]">
      <PanelHead title="Authorization agent" side="Activity" />
      <ol className="relative px-5 py-6">
        <span className="absolute bottom-12 left-[1.8125rem] top-10 w-px bg-line" />
        {log.map(([t, d, tone], i) => (
          <li key={t} style={seq(i)} className="seq relative flex gap-4 pb-6 last:pb-0">
            <span className={cn('relative mt-1 flex size-[1.125rem] shrink-0 items-center justify-center rounded-full ring-4 ring-white', tone === 'done' ? 'bg-brand' : 'bg-ink')} />
            <span className="leading-snug">
              <span className="block text-[0.9375rem] font-[550]">{t}</span>
              <span className="mt-0.5 block text-sm text-quiet">{d}</span>
            </span>
          </li>
        ))}
      </ol>
      <div style={seq(5)} className="seq flex flex-wrap items-center justify-end gap-2 border-t px-5 py-4 text-sm font-[550]">
        <span className="rounded-full px-4 py-2 shadow-[inset_0_0_0_1px_#c9cecb]">Edit</span>
        <span className="rounded-full bg-ink px-4 py-2 text-white">Approve</span>
      </div>
    </div>
  )
}

function Custom() {
  const box = (x: number, y: number, t: string, s: string, on = false) => (
    <g key={t}>
      <rect x={x} y={y} width="190" height="84" rx="18" fill={on ? 'var(--brand)' : '#fff'} stroke={on ? 'none' : '#d3d8d5'} />
      <text x={x + 22} y={y + 38} fontSize="19" fontWeight="600" letterSpacing="-.3" fill="#0a0a0a">
        {t}
      </text>
      <text x={x + 22} y={y + 61} fontSize="15.5" fill={on ? '#0a0a0a' : '#555b57'}>
        {s}
      </text>
    </g>
  )
  const lines = ['M200 52H255Q285 52 285 82V148Q285 178 315 178H345', 'M200 178H345', 'M200 304H255Q285 304 285 274V208Q285 178 315 178', 'M440 220V304', 'M535 178H680']
  return (
    <svg viewBox="4 4 872 348" className="mx-auto w-full max-w-[52rem]">
      {lines.map((d, i) => (
        <path key={d} d={d} pathLength={1} style={seq(i)} className="draw" fill="none" stroke="#0a0a0a" strokeWidth="2" />
      ))}
      {box(10, 10, 'Health record', 'You keep it')}
      {box(10, 136, 'Payer portals', 'You keep them')}
      {box(10, 262, 'Fax and email', 'You keep them')}
      {box(345, 136, 'Your rules', 'What we build', true)}
      {box(345, 262, 'Review screen', 'Your team decides', true)}
      {box(680, 136, 'Billing system', 'You keep it')}
    </svg>
  )
}

const CustomList = () => (
  <div className="mx-auto grid w-full max-w-[20rem] gap-2.5">
    {['Your current systems', 'Your rules, built once', 'A review screen for your team'].map((t, i) => (
      <p key={t} style={seq(i)} className={cn('seq flex items-center gap-3 rounded-2xl px-5 py-4 font-[550]', i ? 'bg-brand' : 'bg-white shadow-[inset_0_0_0_1px_#d3d8d5]')}>
        {i > 0 && <CornerDownRight className="size-4 shrink-0" />}
        {t}
      </p>
    ))}
  </div>
)

const visuals = {
  eligibility: { el: <Eligibility />, label: 'Example schedule: most visits show active coverage, one with ended coverage is marked for staff.' },
  authorization: { el: <Authorization />, label: 'Example authorization packet: three requirements met with their source pages, one missing, held for coordinator approval.' },
  denials: { el: <Denials />, label: 'Example denial view: denials grouped by likely cause, with an appeal draft waiting for staff review.' },
  cycle: {
    el: (
      <>
        <div className="hidden sm:block">
          <RevenueCycle />
        </div>
        <div className="sm:hidden">
          <RevenueCycleList />
        </div>
      </>
    ),
    label: `The revenue cycle as one loop of eight stages: ${cycle.join(', ').toLowerCase()}.`,
  },
  documents: { el: <Documents />, label: 'Example document: highlighted lines become named fields, and one unclear value is marked for confirmation.' },
  departments: { el: <Departments />, label: 'Example route: a request passes from front desk to authorizations, records and billing, with one step for staff.' },
  agents: { el: <Agents />, label: 'Example agent activity: three steps completed, then a stop to wait for approval.' },
  custom: {
    el: (
      <>
        <div className="hidden sm:block">
          <Custom />
        </div>
        <div className="sm:hidden">
          <CustomList />
        </div>
      </>
    ),
    label: 'Your existing record, portal, fax and billing systems stay in place. Your rules and a review screen are built between them.',
  },
} satisfies Record<string, { el: ReactNode; label: string }>

export type VisualName = keyof typeof visuals

export function Visual({ name, className, dark }: { name: VisualName; className?: string; dark?: boolean }) {
  const v = visuals[name]
  return (
    <Reveal
      as="figure"
      className={cn('flex min-w-0 items-center rounded-media px-4 py-10 sm:px-10 sm:py-14', dark ? 'bg-ink text-white' : 'bg-surface text-ink', className)}
    >
      <div role="img" aria-label={v.label} className="w-full min-w-0">
        <div aria-hidden>{v.el}</div>
      </div>
    </Reveal>
  )
}
