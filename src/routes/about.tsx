import { createFileRoute, Link } from '@tanstack/react-router'
import { FoundersPhoto } from '../components/FoundersPhoto'
import { Container, Eyebrow, Reveal } from '../components/site'
import { seo } from '../lib/seo'
import { CORES } from '../lib/cores'
import { RiseText } from '../components/RiseText'

export const Route = createFileRoute('/about')({
  head: () => ({
    ...seo({
      path: '/about',
      title: 'About · The Founders and the Operating Model · Rothenhall Partners',
      description:
        'Rothenhall Partners is an India-first AI marketing firm, organised around four Cores and run by its four founders: Kunal Achintya Reddy (CEO), Lokesh Yarramallu (COO and CPO), Madan Gopal (CTO) and Nitish Reddy Yatham (CFO).',
    }),
    scripts: PEOPLE.filter((p) => p.schema).map((p) => ({
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: p.name,
        jobTitle: p.role,
        email: p.email,
        url: 'https://www.rothenhall.com/about#team',
        worksFor: { '@id': 'https://www.rothenhall.com/#organization' },
        sameAs: [p.linkedin],
      }),
    })),
  }),
  component: About,
})

const STEPS = [
  {
    n: 'I',
    title: 'Diagnose',
    body: 'A full read of where you stand across the Cores that matter to you, and where growth is leaking between them.',
  },
  {
    n: 'II',
    title: 'Build',
    body: 'Fix the foundations and ship the first work, in the sequence that produces measurable movement fastest.',
  },
  {
    n: 'III',
    title: 'Operate',
    body: 'Run the engine (acquisition, conversion, reporting), iterating against the number, not against a checklist.',
  },
  {
    n: 'IV',
    title: 'Compound',
    body: 'Feed every result back into the playbook, so the next cycle, and the next company, starts further ahead.',
  },
]

const PRINCIPLES = [
  {
    n: '01',
    title: 'One accountable owner',
    body: 'No hand-offs, no diffusion of responsibility. A single operator owns the outcome across every discipline, so there is always one person answerable for the number.',
  },
  {
    n: '02',
    title: 'Own the full stack',
    body: 'Visibility, positioning, plumbing, and the growth engine are one system. We run them together because the value is in how they connect, not in any one part.',
  },
  {
    n: '03',
    title: 'Proof over claims',
    body: 'We market with documented before-and-afters, not adjectives. If we can’t show it, we don’t say it.',
  },
  {
    n: '04',
    title: 'Compound everything',
    body: 'Every engagement feeds the library. The lessons of one company make the next one faster, an advantage that grows with the work.',
  },
]

const FOR = [
  {
    k: 'Consulting, advisory and AI-services firms',
    v: 'Founder-led, 5 to 80 people, winning work by referral, whose buyers now ask an AI who to hire before they call anyone.',
  },
  {
    k: 'B2B software companies, Series A to B',
    v: 'A growth lead who knows SEO and now has to report AI visibility as a rate, with a partner who does the work.',
  },
  {
    k: 'Funds and portfolios',
    v: 'On request, and only with documented before and after results from comparable companies to show you first.',
  },
]

const FOUNDER_LINKS = [
  {
    label: 'Kunal on LinkedIn',
    href: 'https://www.linkedin.com/in/kunalachintyareddy/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.06c.53-1 1.83-2.05 3.76-2.05 4.02 0 4.76 2.65 4.76 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z" />
      </svg>
    ),
  },
  {
    label: 'Kunal on Google Scholar',
    href: 'https://scholar.google.com/citations?user=8ajuQHEAAAAJ&hl=en',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
        <path d="M12 3 1 9l11 6 7-3.82V17h2V9.9L23 9zM5 13.18V17c0 1.66 3.13 3 7 3s7-1.34 7-3v-3.82l-7 3.82z" />
      </svg>
    ),
  },
  {
    label: 'Email Kunal',
    href: 'mailto:kunal@rothenhall.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" width="18" height="18" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3.5 7 8.5 6 8.5-6" />
      </svg>
    ),
  },
]


/* The leadership team. Portraits live in public/brand/team and public/brand. */
type Person = {
  key: string
  name: string
  role: string
  /** The small uppercase line under the name. */
  title: string
  lead: string
  body: string[]
  photo: string
  linkedin: string
  email: string
  /** Icon links. Defaults to LinkedIn and email. */
  links?: typeof FOUNDER_LINKS
  /** Whether to emit Person structured data for this page (Kunal has his own in the root). */
  schema: boolean
}

const PEOPLE: Person[] = [
  {
    key: 'kunal',
    name: 'Kunal Achintya Reddy',
    role: 'Chief Executive Officer',
    title: 'CEO, Rothenhall Partners',
    lead: 'Kunal co-founded Rothenhall to close the gap the AI boom opened: a new front page made of AI answers, and lean teams with no way to appear in it.',
    body: [
      'He is the operating partner behind AEO, GTM, and RevOps for founders and funds, and researches how answer engines decide who gets recommended. The practice is that research turned into a repeatable operating standard.',
      'As CEO he sets the direction of the company, leads the research agenda and the client work, and is accountable for the standard we hold ourselves to.',
    ],
    photo: '/brand/team/kunal.jpg',
    linkedin: 'https://www.linkedin.com/in/kunalachintyareddy/',
    email: 'kunal@rothenhall.com',
    links: FOUNDER_LINKS,
    schema: false,
  },
  {
    key: 'lokesh',
    name: 'Lokesh Yarramallu',
    role: 'Chief Operations and People Officer',
    title: 'COO and CPO, Rothenhall Partners',
    lead: 'Lokesh runs how Rothenhall works day to day, and looks after the people who do the work.',
    body: [
      'He owns the operating rhythm of every engagement: how a client is onboarded, how the work is planned, delivered and reported each week, and how each deliverable is held to its written definition of done.',
      'He also looks after the team itself, from hiring and onboarding to training, workload and culture, so the standard stays the same as Rothenhall grows. He works alongside our CTO on the technical side, which keeps delivery and the platform moving together.',
    ],
    photo: '/brand/team/lokesh.jpg',
    linkedin: 'https://www.linkedin.com/in/lokeshyarramallu/',
    email: 'lokesh@rothenhall.com',
    schema: true,
  },
  {
    key: 'madan',
    name: 'Madan Gopal',
    role: 'Chief Technology Officer',
    title: 'CTO, Rothenhall Partners',
    lead: 'Madan owns the technical side of Rothenhall.',
    body: [
      'He is responsible for our platform, Cailyx and Motion, and for the systems and data behind it. Cailyx is what our measurement and audits run on: how we measure how AI engines describe a company, and how each fix is tested on the live site before it is marked done.',
      'He also owns the security and reliability of everything we build, including this website. Lokesh assists on technical delivery, so engineering and operations stay in step.',
    ],
    photo: '/brand/team/madan.jpg',
    linkedin: 'https://www.linkedin.com/in/madan-gopal-35a9a4250/',
    email: 'madan@rothenhall.com',
    schema: true,
  },
  {
    key: 'nitish',
    name: 'Nitish Reddy Yatham',
    role: 'Chief Financial Officer',
    title: 'CFO, Rothenhall Partners',
    lead: 'Nitish looks after Rothenhall’s finances.',
    body: [
      'He owns how the company is funded, priced and run financially: pricing and margins across regions, budgeting and cost control, invoicing and collections, and tax and compliance, including VAT and GST.',
      'He also owns the financial reporting that keeps us honest about what each engagement costs and returns, and the commercial terms we sign with clients.',
    ],
    photo: '/brand/team/nitish.jpg',
    linkedin: 'https://www.linkedin.com/in/nitish-reddy-yatham/',
    email: 'nitish@rothenhall.com',
    schema: true,
  },
]

const IN_ICON = (
  <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden>
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.06c.53-1 1.83-2.05 3.76-2.05 4.02 0 4.76 2.65 4.76 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.85V21H9z" />
  </svg>
)
const MAIL_ICON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" width="18" height="18" aria-hidden>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 7 8.5 6 8.5-6" />
  </svg>
)

/** One founder, in the same layout for all four: a morphing portrait on one
    side and the words on the other, alternating sides down the page. */
function PersonRow({ p, flip, index }: { p: Person; flip: boolean; index: number }) {
  const first = p.name.split(' ')[0]
  const links =
    p.links ??
    ([
      { label: `${first} on LinkedIn`, href: p.linkedin, icon: IN_ICON },
      { label: `Email ${first}`, href: `mailto:${p.email}`, icon: MAIL_ICON },
    ] as typeof FOUNDER_LINKS)
  return (
    <div id={p.key === 'kunal' ? 'founder' : p.key} className="grid scroll-mt-24 gap-14 md:grid-cols-12 md:items-center">
      <div className={`md:col-span-5 ${flip ? 'md:order-2 md:col-start-8' : ''}`}>
        <Reveal>
          <div
            className="blob-founder group relative mx-auto flex aspect-[4/5] w-full max-w-md items-center justify-center overflow-hidden bg-canvas-2"
            style={{ boxShadow: '0 40px 80px -46px rgba(26, 23, 18, 0.5)', animationDelay: `-${index * 4}s` }}
          >
            <img
              src={p.photo}
              alt={`${p.name}, ${p.role}, Rothenhall Partners`}
              width={800}
              height={1000}
              loading="lazy"
              className="wipe absolute inset-0 h-full w-full object-cover object-center grayscale transition-[filter,transform] duration-700 ease-out group-hover:grayscale-0 motion-safe:group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
        </Reveal>
      </div>
      <div className={`md:col-span-6 ${flip ? 'md:order-1 md:col-start-1' : 'md:col-start-7'}`}>
        <Reveal delay={100}>
          <Eyebrow>{p.role}</Eyebrow>
          <h3 className="text-display-md mt-6">{p.name}</h3>
          <p className="mt-3 font-sans text-caption uppercase tracking-[0.16em] text-cognac-deep">{p.title}</p>
          <p className="mt-7 text-lead text-ink-80">{p.lead}</p>
          {p.body.map((b) => (
            <p key={b} className="mt-5 font-sans text-body leading-relaxed text-ink-60">
              {b}
            </p>
          ))}
          <div className="mt-8 flex items-center gap-3">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                aria-label={l.label}
                title={l.label}
                target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={l.href.startsWith('mailto:') ? undefined : 'me noopener noreferrer'}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-45 transition-colors hover:border-cognac hover:text-cognac-deep"
              >
                {l.icon}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  )
}

function About() {
  return (
    <>
      {/* Header / thesis */}
      <section className="border-b border-line">
        <Container className="pt-20 pb-16 sm:pt-28 sm:pb-24">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <Eyebrow>About &amp; approach</Eyebrow>
                <h1 className="text-display-lg mt-8">
                  <RiseText>A marketing firm built for the AI era.</RiseText>
                </h1>
              </Reveal>
            </div>
            <div className="md:col-span-6 md:col-start-7 flex items-end">
              <Reveal delay={100}>
                <p className="text-lead border-l-2 border-cognac-deep pl-6 text-ink-80 dropcap sm:pl-8">
                  Marketing used to run in sequence: brand, then campaigns, then
                  sales. It now runs on four fronts at once, with AI under all of
                  them, and most founders are left to coordinate them alone. Rothenhall exists to take that work on
                  as one firm, with one partner accountable for the whole.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* The four founders, in one frame. Placed straight after the thesis so
          the reader meets the people before the model. */}
      <section aria-labelledby="founders-photo" className="bg-night text-canvas">
        <Container width="wide" className="py-14 sm:py-20">
          <Reveal>
            <figure>
              <FoundersPhoto />
              <figcaption className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p id="founders-photo" className="eyebrow eyebrow-light">The founders</p>
                  <p className="mt-3 font-display text-canvas" style={{ fontSize: 'var(--text-subhead)', lineHeight: 1.15 }}>
                    Four founders, each accountable for a part of the company.
                  </p>
                </div>
                <nav aria-label="Jump to a founder" className="flex flex-wrap gap-x-5 gap-y-2 font-sans text-caption text-canvas/70">
                  {PEOPLE.map((person) => (
                    <a key={person.key} href={`#${person.key === 'kunal' ? 'founder' : person.key}`} className="link-line hover:text-canvas">
                      {person.name.split(' ')[0]}
                    </a>
                  ))}
                </nav>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      {/* The model: four disciplines */}
      <section>
        <Container className="pt-24 sm:pt-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>The model</Eyebrow>
              <h2 className="text-display-md mt-6">
                <RiseText>Four Cores. One accountable partner.</RiseText>
              </h2>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                Most companies assemble these one hire and one outside firm at a
                time, and hope they add up. Rothenhall runs them as one firm,
                because each Core is stronger when the others are moving with it.
              </p>
            </Reveal>
          </div>
        </Container>
        <Container className="pb-8 sm:pb-12">
          <div className="grid gap-3 pb-20 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {CORES.map((core) => (
              <Reveal key={core.id}>
                <Link
                  to="/cores"
                  hash={core.id}
                  aria-label={`Explore the ${core.name}`}
                  className="group flex h-full min-h-48 flex-col justify-between border border-line bg-paper p-6 transition-[border-color,background-color,transform] duration-300 ease-out motion-safe:hover:-translate-y-1 hover:border-brass hover:bg-canvas-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass motion-reduce:transform-none"
                >
                  <div>
                    <span className="font-display text-2xl text-cognac-deep">{core.n}</span>
                    <h3 className="mt-7 font-display text-title text-ink">{core.name}</h3>
                  </div>
                  <p className="mt-5 font-sans text-label leading-relaxed text-ink-60">{core.scope}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* How an engagement runs */}
      <section className="border-t border-line bg-canvas-2">
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>How a mandate runs</Eyebrow>
              <h2 className="text-display-lg mt-6">
                <RiseText>Diagnose, build, operate, compound.</RiseText>
              </h2>
            </Reveal>
          </div>
          <div className="relative mt-16 grid gap-8 md:grid-cols-4 md:gap-6">
            <span aria-hidden className="absolute left-0 right-0 top-4 hidden h-px bg-line-strong md:block" />
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 70}>
                <div className="relative h-full border-l border-line-strong pl-6 pt-1 md:border-l-0 md:pl-0 md:pt-11">
                  <span aria-hidden className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-brass ring-4 ring-canvas-2 md:left-0 md:top-[12px]" />
                  <span className="font-display text-label tracking-[0.16em] text-brass-deep">{s.n}</span>
                  <h3 className="mt-4 font-display" style={{ fontSize: 'var(--text-title)' }}>
                    {s.title}
                  </h3>
                  <p className="mt-3 pr-2 font-sans text-body leading-relaxed text-ink-60">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Where Rothenhall fits */}
      <section className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-5">
              <Reveal>
                <Eyebrow>Where Rothenhall fits</Eyebrow>
                <h2 className="text-display-md mt-6">
                  <RiseText>The specialists do one thing. We own how they add up.</RiseText>
                </h2>
                <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                  There are excellent point solutions in the market. What none of
                  them do is combine AI-visibility work with RevOps and GTM
                  execution under a single owner accountable for the result.
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <Reveal delay={100}>
                <div className="divide-y divide-line border-y border-line border-l border-dashed border-l-line-strong pl-6 sm:pl-8">
                  {[
                    {
                      k: 'GEO / AEO specialists',
                      v: 'Move your citations, then hand the pipeline to someone else.',
                    },
                    {
                      k: 'RevOps & fractional GTM firms',
                      v: 'Fix the plumbing, without owning whether AI ever names you.',
                    },
                    {
                      k: 'Fractional CMO firms',
                      v: 'Bring senior marketing leadership, rarely the AI-citation and RevOps depth.',
                    },
                    {
                      k: 'Legacy SEO & generalists',
                      v: 'Optimize for a search era that answer engines are replacing.',
                    },
                  ].map((r) => (
                    <div key={r.k} className="relative py-6 before:absolute before:-left-[29px] before:top-9 before:h-1.5 before:w-1.5 before:rounded-full before:bg-brass sm:before:-left-[37px]">
                      <p className="text-lead font-display text-ink">{r.k}</p>
                      <p className="mt-2 font-sans text-body leading-relaxed text-ink-60">
                        {r.v}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-8 border-l-2 border-cognac-deep bg-canvas-2 px-6 py-5 font-sans text-body leading-relaxed text-ink-80 sm:px-8">
                  Rothenhall is the one seat that holds all of it, so there is no
                  gap between being found, being measured, and being sold.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Operating principles */}
      <section className="border-t border-line bg-canvas-2">
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Operating principles</Eyebrow>
              <h2 className="text-display-lg mt-6"><RiseText>How Rothenhall works.</RiseText></h2>
            </Reveal>
          </div>
          <div className="mt-14 divide-y divide-line border-y border-line">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 70}>
                <div className="grid gap-4 py-8 sm:grid-cols-12 sm:gap-6 sm:py-10">
                  <span className="font-display text-2xl text-brass sm:col-span-1">{p.n}</span>
                  <h3 className="font-display sm:col-span-4" style={{ fontSize: 'var(--text-subhead)' }}>
                    {p.title}
                  </h3>
                  <p className="font-sans text-body leading-relaxed text-ink-60 sm:col-span-6 sm:col-start-7">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Who it's for */}
      <section className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <Reveal>
                <Eyebrow>Who it’s for</Eyebrow>
                <h2 className="text-display-md mt-6">
                  <RiseText>Lean teams that still have to win.</RiseText>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <div className="divide-y divide-line border-y border-line">
                {FOR.map((f, i) => (
                  <Reveal key={f.k} delay={i * 80}>
                    <div className="grid gap-3 py-7 sm:grid-cols-[3rem_1fr] sm:gap-5">
                      <span className="font-display text-xl text-brass">0{i + 1}</span>
                      <div>
                        <p className="text-lead font-display text-ink">{f.k}</p>
                        <p className="mt-2 font-sans text-body leading-relaxed text-ink-60">
                          {f.v}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership team */}
      <section id="team" className="scroll-mt-24 border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>The team</Eyebrow>
              <h2 className="text-display-md mt-6"><RiseText>Four founders, one standard.</RiseText></h2>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                Rothenhall is run by its four founders. Each owns a part of the
                company, so there is always one person accountable for it, and
                you can write to any of them directly.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 space-y-24 sm:space-y-32">
            {PEOPLE.map((p, i) => (
              <PersonRow key={p.key} p={p} flip={i % 2 === 1} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* The compounding library / moat */}
      <section className="bg-night text-canvas">
        <Container className="py-24 sm:py-32">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <Reveal>
                <Eyebrow className="eyebrow-light">The compounding library</Eyebrow>
                <h2 className="text-display-md mt-6 text-canvas">
                  <RiseText>The closest thing to intellectual property this work can have.</RiseText>
                </h2>
                <svg aria-hidden viewBox="0 0 320 170" className="mt-10 w-full max-w-sm text-brass-soft/80">
                  <path d="M34 86C34 45 69 20 111 20h100c42 0 75 24 75 63s-33 63-75 63h-96c-41 0-72-21-78-54" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <path d="m36 76-2 16 14-8" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="73" cy="20" r="3" fill="currentColor" />
                  <circle cx="211" cy="20" r="3" fill="currentColor" />
                  <circle cx="286" cy="83" r="3" fill="currentColor" />
                  <circle cx="111" cy="146" r="3" fill="currentColor" />
                  <path d="M73 20v24M211 20v24M286 83h-24M111 122v24" stroke="currentColor" strokeWidth="1" opacity=".45" />
                </svg>
              </Reveal>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <Reveal delay={100}>
                <p className="text-lead text-canvas/70">
                  Full-stack ownership does something a set of point solutions
                  never can: it accumulates. Every engagement adds to a
                  proprietary library: citation-tracking data on how answer
                  engines actually behave, RevOps diagnostics from real revenue
                  systems, and portfolio playbooks refined against outcomes.
                </p>
                <p className="mt-6 font-sans text-body leading-relaxed text-canvas/60">
                  It is not patentable. It functions like it is. You cannot
                  reproduce it by reading a blog post or hiring a single
                  specialist, and it is why the second engagement is sharper than
                  the first, and the tenth sharper still.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-t border-line">
        <Container width="narrow" className="py-24 sm:py-32 text-center">
          <Reveal>
            <h2 className="text-display-md"><RiseText>If the gap is yours, let’s close it.</RiseText></h2>
            <p className="mx-auto mt-6 max-w-xl font-sans text-body leading-relaxed text-ink-60">
              See where you stand across the stack. We run the diagnostic and hand
              you the number, the reasons, and the sequence to move it.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn btn-primary">
                Request a diagnostic
              </Link>
              <Link to="/ai-visibility-score" className="btn btn-ghost">
                See the AI Visibility Score
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
