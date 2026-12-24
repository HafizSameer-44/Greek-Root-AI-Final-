import { PageHead, Wrap } from '@/components/site'
import { ReviewForm } from '@/components/review-form'
import { services } from '@/lib/services'
import { industriesNav, pageMeta, site } from '@/lib/site'

export const metadata = pageMeta(
  'Request a Review',
  'Tell Greek Root AI about one administrative workflow. We will reply with what could be automated and how a first pilot might run.',
  '/request-review',
)

const next = [
  'We read your notes and look at the queues and systems involved.',
  'We mark the points where a person needs to approve.',
  'We outline a phased pilot that keeps your current systems.',
]

type Props = { searchParams: Promise<{ workflow?: string | string[]; segment?: string | string[] }> }

export default async function RequestReviewPage({ searchParams }: Props) {
  const q = await searchParams
  // Only accept values the form actually offers.
  const workflow = services.find((s) => s.formOption === q.workflow)?.formOption
  const segment = industriesNav.find((i) => i.label === q.segment)?.label
  return (
    <>
      <PageHead title="Tell us about one workflow." deck="Choose the task that takes the most time. A few sentences are enough for a useful first reply." />
      <Wrap className="grid items-start gap-x-14 gap-y-14 pb-24 sm:pb-36 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <ReviewForm key={`${workflow}-${segment}`} initialWorkflow={workflow} initialSegment={segment} />
        </div>
        <aside className="rounded-media bg-surface p-7 sm:p-8 lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="type-item !text-[1.3125rem]">What happens next</h2>
          <ol className="mt-5">
            {next.map((n, i) => (
              <li key={n} className="flex gap-4 border-t border-ink/12 py-4">
                <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-[550]">
                  {i + 1}
                </span>
                <span className="leading-snug">{n}</span>
              </li>
            ))}
          </ol>
          <div className="border-t border-ink/12 pt-6">
            <h2 className="font-[550]">Prefer email?</h2>
            <p className="mt-1 text-quiet">Write to us directly. Please leave out patient information.</p>
            <a href={`mailto:${site.email}`} className="mt-1 inline-flex min-h-11 items-center font-[550]">
              <span className="link-line">{site.email}</span>
            </a>
          </div>
        </aside>
      </Wrap>
    </>
  )
}
