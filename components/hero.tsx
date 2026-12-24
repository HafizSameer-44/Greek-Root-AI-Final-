import { Check } from 'lucide-react'
import { Button, Photo, Wrap } from '@/components/site'
import { Reveal } from '@/components/motion'

const steps = [
  { text: 'Coverage confirmed', done: true },
  { text: 'Records attached', done: true },
  { text: 'Payer checklist complete', done: true },
  { text: 'Waiting for your approval', done: false },
]

export function Hero() {
  return (
    <section>
      <Wrap className="pt-12 sm:pt-20 lg:pt-24">
        <div className="grid items-end gap-x-12 gap-y-7 lg:grid-cols-12">
          <h1 className="type-display lg:col-span-8">Less paperwork between patient and payer.</h1>
          <div className="lg:col-span-4 lg:pb-2">
            <p className="type-deck">
              Greek Root AI automates the administrative side of healthcare: coverage checks, authorizations, denials, claims and documents. Your
              staff approve what matters.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/request-review">Request a review</Button>
              <Button href="/services" variant="line">
                Explore services
              </Button>
            </div>
          </div>
        </div>
      </Wrap>
      <Wrap className="mt-12 sm:mt-16">
        <div className="relative">
          <div className="media settle aspect-[4/5] sm:aspect-[16/9] lg:aspect-[2.05/1]">
            <Photo
              name="atrium"
              priority
              alt="A daylit hospital lobby with a white reception desk, and the Greek Root AI mark on a black wall behind it"
              sizes="(min-width: 1360px) 1264px, 94vw"
              className="object-[42%_50%] sm:object-center"
            />
          </div>
          <Reveal className="relative mx-3 -mt-20 sm:absolute sm:mx-0 sm:mt-0 sm:bottom-6 sm:right-6 sm:w-[21rem] lg:bottom-8 lg:right-8">
            <div className="panel p-5" role="img" aria-label="Example request: three steps completed automatically, one waiting for staff approval">
              <div aria-hidden>
                <p className="flex items-center justify-between font-[550] tracking-[-0.01em]">
                  Prior authorization
                  <span className="text-sm font-normal text-quiet">Example</span>
                </p>
                <ul className="mt-3">
                  {steps.map((s, i) => (
                    <li key={s.text} style={{ '--i': i * 1.6 } as React.CSSProperties} className="seq flex items-center gap-3 border-t py-2.5 text-[0.9375rem] last:pb-0">
                      <span className={s.done ? 'flex size-5 items-center justify-center rounded-full bg-brand' : 'flex size-5 items-center justify-center rounded-full bg-ink'}>
                        {s.done ? <Check className="size-3" strokeWidth={3} /> : <span className="pulse size-1.5 rounded-full bg-brand" />}
                      </span>
                      <span className={s.done ? '' : 'font-[550]'}>{s.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Wrap>
    </section>
  )
}
