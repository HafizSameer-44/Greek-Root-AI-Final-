import Image from 'next/image'
import { LinkedInIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/motion'
import { PageHead, ReviewCta, Wrap } from '@/components/site'
import { pageMeta, site } from '@/lib/site'

export const metadata = pageMeta('Team', 'Meet the founders of Greek Root AI, a healthcare AI and automation company founded in 2026.', '/team')

const teamMembers = [
  {
    name: 'Hafiz Sameer',
    role: 'Founder & CEO',
    image: '/hafiz-sameer.jpg',
    size: 200,
    bio: 'AI systems architect focused on building scalable AI workflows, agents and full-stack solutions.',
    linkedin: 'https://www.linkedin.com/in/hafiz-sameer-848949430/',
  },
  {
    name: 'Kashan Khalid',
    role: 'Co-Founder',
    image: '/assets/team/kashan-khalid.webp',
    size: 720,
    bio: 'Technology strategist and entrepreneur using AI tools and engineering to automate complex business operations.',
    linkedin: 'https://www.linkedin.com/in/kashankhalid123/',
  },
]

const beliefs = [
  { title: 'Mission', text: 'To make dependable AI automation available to healthcare teams of every size, not only the largest systems.' },
  { title: 'Vision', text: 'Administrative staff who spend their day on judgment and on patients, not on repeated manual tasks.' },
  { title: 'Approach', text: 'We listen first and build second. Every system is shaped around the organization that will use it.' },
]

export default function TeamPage() {
  return (
    <>
      <PageHead
        title="The people behind Greek Root AI."
        deck="We founded the company in 2026 on a simple belief: good automation should not require an enterprise budget or a six-month consulting engagement."
      />
      <Wrap>
        <div className="grid gap-5 lg:grid-cols-2">
          {teamMembers.map((m, i) => (
            <Reveal as="article" key={m.name} delay={i * 90} className="grid gap-x-8 gap-y-6 rounded-media bg-surface p-5 sm:grid-cols-[13rem_1fr] sm:p-6">
              <div className="media aspect-square w-52 !rounded-card">
                <Image src={m.image} alt={`Portrait of ${m.name}`} width={m.size} height={m.size} sizes="208px" className="h-full w-full object-cover" />
              </div>
              <div className="flex flex-col px-1 pb-2 sm:px-0 sm:py-1">
                <h2 className="type-story !text-[1.75rem]">{m.name}</h2>
                <p className="mt-1 text-quiet">{m.role}</p>
                <p className="mt-5 leading-relaxed">{m.bio}</p>
                <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 w-fit items-center gap-2.5 pt-5 font-[550]">
                  <LinkedInIcon className="size-[1.125rem]" />
                  <span className="link-line">LinkedIn profile</span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Wrap>
      <Wrap className="py-24 sm:py-36">
        <Reveal className="grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="type-section">AI moved quickly. Healthcare paperwork did not.</h2>
            <p className="type-deck mt-6">
              We saw organizations spend too much time on manual processes that could be automated, while AI advanced faster than most teams could
              follow. We exist to close that gap, beginning where the administrative load is heaviest.
            </p>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-line mt-8 w-full sm:w-auto">
              <LinkedInIcon className="size-[1.125rem]" />
              Follow Greek Root AI
            </a>
          </div>
          <dl className="self-start border-b">
            {beliefs.map((b) => (
              <div key={b.title} className="grid gap-x-8 gap-y-2 border-t py-6 sm:grid-cols-[8rem_1fr]">
                <dt className="type-item">{b.title}</dt>
                <dd className="type-body">{b.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Wrap>
      <ReviewCta />
    </>
  )
}
