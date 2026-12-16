import { createFileRoute, Link } from '@tanstack/react-router'
import { Container, Eyebrow, Reveal } from '../components/site'
import { seo } from '../lib/seo'
import { CORES } from '../lib/cores'
import { RiseText } from '../components/RiseText'

export const Route = createFileRoute('/about')({
  head: () => ({
    ...seo({
      path: '/about',
      title: 'About Rothenhall Partners · AI Marketing Firm, Bengaluru and Edinburgh',
      description:
        'Rothenhall Partners is an India-first AI marketing firm, organised around four Cores, Growth, Visibility, Creative and AI, and run as one accountable partnership. A venture by DayOne Venture Partners.',
    }),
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
