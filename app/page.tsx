import type { Metadata } from 'next'
import Link from 'next/link'
import { Hero } from '@/components/hero'
import { Reveal } from '@/components/motion'
import { ArrowLink, Button, Faq, Photo, ReviewCta, SectionHead, Wrap } from '@/components/site'
import { Visual } from '@/components/visuals'
import { industries } from '@/lib/industries'
import { services, type Service } from '@/lib/services'
import { faqs, pageMeta, site } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  ...pageMeta('AI Automation for US Healthcare Administration', site.description, '/'),
  title: { absolute: 'Greek Root AI | AI Automation for US Healthcare Administration' },
}

const ruleFacts = [
  { figure: '72 hours', text: 'to answer an urgent prior authorization request' },
  { figure: '7 days', text: 'to answer a standard request, in calendar days' },
  { figure: '2026', text: 'when payers must give a specific reason for a denial' },
  { figure: '2027', text: 'when payer prior authorization APIs begin to fall due' },
]

const challenges = [
  { title: 'The same details, typed again', text: 'A patient’s plan is entered at scheduling, checked at the desk, copied to a portal and typed once more for the claim. Each copy is a chance for an error.' },
  { title: 'Rules that change by payer', text: 'What one plan approves on a form, another wants with notes, imaging and a phone call. Much of that knowledge lives with one experienced coordinator.' },
  { title: 'Evidence buried in documents', text: 'The sentence that would support a request is often in the record already, somewhere in a faxed bundle that nobody has had time to read.' },
  { title: 'Problems found too late', text: 'An expired plan is easy to fix before the visit. Found on a remittance weeks later, it becomes a denial, an appeal and a deadline.' },
]

const method = [
  { title: 'Audit', text: 'We map one workflow with the people who do it: steps, systems, volumes and exceptions.' },
  { title: 'Rules', text: 'Payer checklists, required fields and approval points are written down and agreed.' },
  { title: 'Build', text: 'The automation is built and tested in a staged environment around your existing systems.' },
  { title: 'Pilot', text: 'It runs beside your team in one department, and expands only when the results hold.' },
]

const reasons = [
  { title: 'Healthcare administration only', text: 'We do not build clinical tools or general chatbots. The work between patient and payer is all we do.' },
  { title: 'Approval is part of the design', text: 'Every workflow states which steps are automated and which wait for a person. You set the line.' },
  { title: 'Sources, not summaries', text: 'Extracted values and drafted statements point to the page they came from, so staff can check them in seconds.' },
  { title: 'Plain about what we know', text: 'We are a young company, founded in 2026. We publish no invented results. We would rather prove one workflow with you.' },
]

function Feature({ s, flip }: { s: Service; flip?: boolean }) {
  return (
    <article className="grid items-center gap-x-16 gap-y-8 lg:grid-cols-12">
      <Visual name={s.visual} className={cn('lg:col-span-7 lg:min-h-[33rem]', flip && 'lg:order-2')} />
      <Reveal className="lg:col-span-5">
        <h3 className="type-section !text-[clamp(1.75rem,1.4rem+1.3vw,2.625rem)]">{s.headline}</h3>
        <p className="type-deck mt-5">{s.summary}</p>
        <ArrowLink href={`/services/${s.slug}`} className="mt-5">
          {s.name}
        </ArrowLink>
      </Reveal>
    </article>
  )
}

export default function Home() {
  const [eligibility, prior, denials, rcm, ...rest] = services
  return (
    <>
      <Hero />

      {/* Industry introduction */}
      <section id="healthcare-operations" className="scroll-mt-24">
        <Wrap className="py-24 sm:py-36">
          <Reveal className="max-w-[62rem]">
            <h2 className="type-section">
              Every visit creates administrative work before and after care. <span className="text-quiet">We build software that does the reading, checking and preparing, so skilled people can use their judgment where it counts.</span>
            </h2>
          </Reveal>
        </Wrap>
      </section>

      {/* Featured solutions */}
      <section id="services" className="scroll-mt-24">
        <Wrap className="grid gap-20 sm:gap-28">
          <Feature s={prior} />
          <Feature s={eligibility} flip />
          <Feature s={denials} />
        </Wrap>
      </section>

      {/* Revenue cycle */}
      <Wrap className="pt-24 sm:pt-36">
        <section className="on-ink overflow-hidden rounded-media bg-ink px-6 py-14 text-white sm:px-12 sm:py-20 lg:px-16">
          <SectionHead title={rcm.headline} text={rcm.deck}>
            <ArrowLink href={`/services/${rcm.slug}`} className="mt-3">
              Revenue cycle automation
            </ArrowLink>
          </SectionHead>
          <Visual name="cycle" dark className="mt-8 !rounded-none !p-0 sm:mt-14" />
        </section>
      </Wrap>

      {/* Remaining services */}
      <Wrap className="pt-24 sm:pt-36">
        <SectionHead title="More ways to lighten the load.">
          <ArrowLink href="/services">All eight services</ArrowLink>
        </SectionHead>
        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2">
          {rest.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 90}>
              <Link href={`/services/${s.slug}`} className="group flex h-full min-h-60 flex-col justify-between gap-10 rounded-media bg-surface p-7 transition-colors duration-500 hover:bg-brand sm:p-9">
                <span className="type-story">{s.name}</span>
                <span className="max-w-[32em] text-quiet transition-colors duration-500 group-hover:text-ink">{s.summary}</span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </Wrap>

      {/* Industries */}
      <Wrap className="pt-24 sm:pt-36">
        <SectionHead title="Designed for the way your organization runs." text="Clinics, hospitals and specialty practices share payers and paperwork. Staffing, routing and approval are different in each." />
        <div className="mt-10 grid gap-x-5 gap-y-10 sm:mt-14 md:grid-cols-3">
          {industries.map((it, i) => (
            <Reveal key={it.slug} delay={i * 90}>
              <Link href={`/industries/${it.slug}`} className="block">
                <div className="media aspect-[4/3] md:aspect-[4/5]">
                  <Photo name={it.image} alt={it.alt} sizes="(min-width: 768px) 32vw, 94vw" className={it.image === 'hospital' ? 'object-[46%_50%]' : it.image === 'clinic' ? 'object-[14%_50%]' : 'object-[52%_50%]'} />
                </div>
                <h3 className="type-story mt-5">{it.name}</h3>
                <p className="mt-1 text-quiet">{it.subtitle}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Wrap>

      {/* Challenges */}
      <section id="healthcare-challenges" className="scroll-mt-24">
        <Wrap className="pt-24 sm:pt-36">
          <SectionHead title="Where administrative time goes." />
          <div className="mt-10 grid gap-x-8 gap-y-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
            {challenges.map((c, i) => (
              <Reveal key={c.title} delay={i * 80} className="border-t border-ink pt-5">
                <h3 className="type-item">{c.title}</h3>
                <p className="type-body mt-3 !text-base">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Regulation */}
      <Wrap className="pt-24 sm:pt-36">
        <Reveal as="section" className="rounded-media bg-surface p-7 sm:p-12 lg:p-16">
          <h2 className="type-section max-w-[17em]">Federal deadlines on prior authorization are here.</h2>
          <dl className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
            {ruleFacts.map((f, i) => (
              <div key={f.figure} style={{ '--i': i } as React.CSSProperties} className="seq">
                <dt className="text-[clamp(2.5rem,2rem+1.6vw,3.5rem)] font-[500] leading-none tracking-[-0.05em]">{f.figure}</dt>
                <dd className="mt-3 max-w-[15em] leading-snug text-quiet">{f.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 max-w-[62em] text-sm leading-relaxed text-quiet">
            Source:{' '}
            <a
              className="font-[550] text-ink"
              href="https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="link-line">CMS fact sheet on rule CMS-0057-F</span>
            </a>
            . Applies to Medicare Advantage, Medicaid, CHIP and certain marketplace plans, with exceptions. The decision timeframes exclude marketplace
            plans, and the rule excludes drugs.
          </p>
        </Reveal>
      </Wrap>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24">
        <Wrap className="pt-24 sm:pt-36">
          <SectionHead title="One workflow first. Then the next." text="We begin with a single queue, run beside your team, and extend only what has proved itself.">
            <ArrowLink href="/how-it-works" className="mt-3">
              See the full process
            </ArrowLink>
          </SectionHead>
          <Reveal className="mt-12 sm:mt-16">
            <span aria-hidden className="grow hidden h-0.5 bg-brand lg:block" />
            <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {method.map((m, i) => (
                <li key={m.title} style={{ '--i': i * 1.5 } as React.CSSProperties} className="seq flex flex-col items-start border-t py-7 lg:border-t-0">
                  <h3 className="type-story">
                    {i + 1}. {m.title}
                  </h3>
                  <p className="type-body mt-2 !text-base">{m.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Wrap>
      </section>

      {/* Why */}
      <section id="why-greek-root-ai" className="scroll-mt-24">
        <Wrap className="pt-24 sm:pt-36">
          <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="media drift aspect-square lg:col-span-6">
              <Photo name="mark" alt="The Greek Root AI mark in green relief on a white wall" sizes="(min-width: 1024px) 48vw, 94vw" className="object-[56%_50%]" />
            </div>
            <Reveal className="lg:col-span-6">
              <h2 className="type-section">Technology that knows when to ask.</h2>
              <dl className="mt-9 grid gap-x-9 gap-y-8 sm:grid-cols-2">
                {reasons.map((r) => (
                  <div key={r.title}>
                    <dt className="type-item">{r.title}</dt>
                    <dd className="type-body mt-2 !text-base">{r.text}</dd>
                  </div>
                ))}
              </dl>
              <Button href="/about" variant="line" className="mt-10 w-full sm:w-auto">
                About the company
              </Button>
            </Reveal>
          </div>
        </Wrap>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24">
        <Wrap className="py-24 sm:py-36">
          <div className="grid gap-x-12 gap-y-9 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="type-section max-w-[9em]">Questions teams ask first.</h2>
              <ArrowLink href="/security-faq" className="mt-4">
                Security and all questions
              </ArrowLink>
            </Reveal>
            <Reveal className="lg:col-span-7">
              <Faq items={faqs.filter((f) => f.home)} />
            </Reveal>
          </div>
        </Wrap>
      </section>

      <ReviewCta />
    </>
  )
}
