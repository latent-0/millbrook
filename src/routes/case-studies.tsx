import { createFileRoute, Link } from '@tanstack/react-router'
import { Container, Eyebrow, Reveal } from '../components/site'
import { seo } from '../lib/seo'
import { RiseText } from '../components/RiseText'
import { CaseStudyMark } from '../components/CaseStudyMark'
import { CORES } from '../lib/cores'
import { ENGAGEMENTS } from '../lib/engagements'

export const Route = createFileRoute('/case-studies')({
  head: () =>
    seo({
      path: '/case-studies',
      title: 'Case Studies · Operating Engagements · Rothenhall Partners',
      description:
        'Operating engagements with Heapvue, Palm Regal Resort, Faydo, Shrey IVF, DayOne Technologies and Napkin, with results and diagnostic evidence.',
    }),
  component: CaseStudies,
})

const ANATOMY = [
  {
    n: '01',
    title: 'Baseline',
    body: 'Where you start: AI citation share, pipeline, conversion, and the state of the RevOps data, captured before a single change is made.',
  },
  {
    n: '02',
    title: 'Intervention',
    body: 'Exactly what we did, in what order, and why: the visibility work, the GTM shifts, the RevOps fixes, and the growth experiments that shipped.',
  },
  {
    n: '03',
    title: 'Outcome',
    body: 'The after, measured against the baseline, not against a story. What moved, by how much, over what window.',
  },
  {
    n: '04',
    title: 'Attribution',
    body: 'The line from work to revenue, including AI-driven discovery, traced through the CRM so the result is defensible to a founder or a fund.',
  },
]

const METRICS = [
  { v: 'AI citation share', d: 'Presence across ChatGPT, Perplexity, Google AI Overviews, Google AI Mode and Gemini for the queries that matter.' },
  { v: 'Qualified pipeline', d: 'Sourced and influenced pipeline, attributable to the engine we build.' },
  { v: 'Conversion rate', d: 'Movement through a funnel that is finally measured end to end.' },
  { v: 'Reporting integrity', d: 'A single source of truth a fund can read and trust.' },
]

const CASE_STUDIES = [
  {
    slug: 'betterwaves',
    client: 'BetterWaves',
    tag: 'AI wellbeing app',
    no: '01',
    engagement: 'Diagnostic',
    metric: '14 / 100',
    metricLabel: 'AI Visibility Score',
    result: 'A real app with almost no web footprint to be found by.',
    body: 'A new app the assistants could not surface: no marketing site, a colliding name, and absent from every best-app guide. The diagnostic mapped the exact first moves to go from invisible to found.',
    report: '/reports/betterwaves',
  },
]

// Unsolicited competitive scan. These are NOT clients; scores measured from
// public pages on 14 Sep 2026. Framed honestly as a market sample, not engagements.
const AGENCY_SCAN = [
  { slug: 'connelly-partners', name: 'Connelly Partners', tag: 'Global · Boston, Dublin', score: 76, band: 'Present', line: 'Strong globally, absent from the Dublin shortlist.' },
  { slug: 'headcase', name: 'Headcase', tag: 'Strategy & creative · Dublin', score: 69, band: 'Present', line: 'The best schema of the seven, few citations yet.' },
  { slug: 'pluto', name: 'Pluto', tag: 'Creative · Dublin', score: 63, band: 'Present', line: 'A strong agency AI keeps confusing with a planet.' },
  { slug: 'ringers', name: 'Ringers', tag: 'Brand · Dublin', score: 58, band: 'Faint', line: 'Sharp positioning, almost nothing for AI to read.' },
  { slug: 'javelin', name: 'Javelin', tag: 'Advertising · Dublin', score: 53, band: 'Faint', line: 'A homepage that does not describe itself.' },
  { slug: 'boys-and-girls', name: 'Boys + Girls', tag: 'Most-awarded · Dublin', score: 50, band: 'Faint', line: 'Ireland’s most-awarded, yet invisible to a machine.' },
  { slug: 'curious-orange', name: 'Curious Orange', tag: 'Design & brand', score: 35, band: 'Invisible', line: 'A beautiful site with almost nothing to read.' },
]

const scanBandClass = (b: string) =>
  b === 'Present' ? 'text-brass-deep' : b === 'Faint' ? 'text-cognac-deep' : 'text-alert'

const FEATURED = ENGAGEMENTS.find((entry) => entry.slug === 'heapvue')
const CASE_TILE_LAYOUT: Record<string, string> = {
  'palm-regal': 'sm:col-span-2 lg:col-span-7 lg:row-span-2',
  faydo: 'lg:col-span-5',
  'shrey-ivf': 'lg:col-span-5',
}
const QUOTE_PROFILES: Record<string, string> = {
  day1tech: 'https://www.linkedin.com/in/karthik-vemula-kim-903079153/',
  napkin: 'https://www.linkedin.com/in/laurence-o-byrne-napkin-17648724/',
}

function CaseStudies() {
  return (
    <>
      {/* Header */}
      <section className="border-b border-line">
        <Container className="pt-20 pb-16 sm:pt-28 sm:pb-20">
          <Reveal>
            <Eyebrow>Case studies</Eyebrow>
            <h1 className="text-display-lg mt-8 max-w-4xl">
              <RiseText>Proof, not claims.</RiseText>
            </h1>
            <p className="text-lead mt-8 max-w-2xl text-ink-60">
              Credibility with funds and founders is earned through demonstrated
              results, not paid advertising, and not adjectives. Our marketing
              is the work itself: every engagement documented as a rigorous
              before-and-after.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Operating engagements */}
      <section className="border-b border-line">
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Operating engagements</Eyebrow>
              <h2 className="text-display-md mt-6"><RiseText>One mandate, several Cores.</RiseText></h2>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                Each engagement shows the Cores we deployed, what we built and
                operated, and what moved, with the limits of the evidence stated.
              </p>
            </Reveal>
          </div>
          {FEATURED && (
            <Reveal className="mt-10">
              <Link
                to="/case-studies/$slug"
                params={{ slug: FEATURED.slug }}
                className="group grid overflow-hidden rounded-2xl bg-night text-canvas transition-colors hover:bg-night-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cognac-deep md:grid-cols-[1.1fr_1fr]"
              >
                <div className="flex flex-col items-start p-7 sm:p-10 lg:p-12">
                  <Eyebrow className="text-brass-soft">Featured engagement</Eyebrow>
                  <div className="mt-4 flex w-full items-center justify-between gap-4">
                    <h3 className="min-w-0 font-display text-display-md text-canvas">{FEATURED.client}</h3>
                    <div className="shrink-0"><CaseStudyMark slug={FEATURED.slug} dark /></div>
                  </div>
                  <p className="mt-4 max-w-md font-sans text-body leading-relaxed text-canvas/70">{FEATURED.headline}</p>
                  <span className="mt-7 font-sans text-caption font-medium text-canvas">
                    Read the case study <span aria-hidden="true">&rarr;</span>
                  </span>
                </div>
                <div className="self-stretch border-t border-night-line bg-night-2 p-7 sm:p-10 md:border-l md:border-t-0 lg:p-12">
                  <Eyebrow className="text-brass-soft">First month · Paid acquisition</Eyebrow>
                  <dl className="mt-6 grid gap-6">
                    {[FEATURED.stats[0], FEATURED.stats[2]].map((stat) => (
                      <div key={stat.label} className="flex items-baseline gap-4 border-b border-night-line pb-4">
                        <dt className="font-sans text-caption leading-snug text-canvas/75">{stat.label}</dt>
                        <dd className="order-first shrink-0 font-display text-4xl tabular-nums text-brass-soft">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div aria-hidden="true" className="mt-5 grid max-w-xs grid-cols-[repeat(20,minmax(0,1fr))] gap-1">
                    {Array.from({ length: 100 }, (_, visit) => (
                      <span
                        key={visit}
                        className={`aspect-square rounded-full ${visit < Number.parseInt(FEATURED.stats[0].value, 10) ? 'bg-brass-soft' : 'bg-canvas/15'}`}
                      />
                    ))}
                  </div>
                  <p className="mt-5 font-sans text-label text-canvas/70">{FEATURED.period}</p>
                </div>
              </Link>
            </Reveal>
          )}

          <div className="mt-5 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {ENGAGEMENTS.filter((e) => e.slug !== FEATURED?.slug).map((e) => (
              <article
                key={e.slug}
                className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-paper ${CASE_TILE_LAYOUT[e.slug] ?? 'lg:col-span-6'}`}
              >
                <Link
                  to="/case-studies/$slug"
                  params={{ slug: e.slug }}
                  className="group flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cognac-deep"
                >
                  {e.images?.[0] && (
                    <div className="relative aspect-[16/9] overflow-hidden bg-canvas-2 lg:aspect-auto lg:min-h-72 lg:flex-1">
                      <img
                        src={e.images[0].src}
                        alt={e.images[0].alt}
                        width={e.images[0].width}
                        height={e.images[0].height}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className={`flex flex-col p-6 sm:p-8 ${e.images?.[0] ? '' : 'flex-1'}`}>
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <Eyebrow>{e.sector}</Eyebrow>
                        <h3 className="mt-3 font-display" style={{ fontSize: 'var(--text-subhead)' }}>{e.client}</h3>
                      </div>
                      <div className="shrink-0 empty:hidden"><CaseStudyMark slug={e.slug} /></div>
                    </div>
                    <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">{e.headline}</p>
                    <div className="mt-5 flex items-baseline gap-3 border-t border-line pt-5">
                      <span className="shrink-0 font-display text-3xl text-cognac-deep tabular-nums">{e.stats[0].value}</span>
                      <span className="font-sans text-caption leading-snug text-ink-60">{e.stats[0].label}</span>
                    </div>
                    {e.status && <p className="mt-3 font-sans text-caption text-ink-60">{e.status}</p>}
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {e.cores.map((c) => (
                        <li key={c.id} className="rounded-full bg-canvas-2 px-3 py-1 font-sans text-label text-ink-80">
                          {CORES.find((x) => x.id === c.id)?.name}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-auto pt-6 font-sans text-caption font-medium text-ink group-hover:underline">
                      Read the case study <span aria-hidden="true">&rarr;</span>
                    </span>
                  </div>
                </Link>
                {e.quote && (
                  <figure className="border-t border-line bg-canvas-2 px-7 py-6 sm:px-9">
                    <blockquote className="font-sans text-caption leading-relaxed text-ink-80">&ldquo;{e.quote.text}&rdquo;</blockquote>
                    <figcaption className="mt-3 font-sans text-label text-ink-60">
                      {QUOTE_PROFILES[e.slug] ? (
                        <a href={QUOTE_PROFILES[e.slug]} target="_blank" rel="noopener noreferrer" className="link-line">{e.quote.name}</a>
                      ) : e.quote.name}, {e.quote.role}
                    </figcaption>
                  </figure>
                )}
              </article>
            ))}
          </div>

          {/* Brands by Core */}
          <Reveal delay={120}>
            <div className="mt-16 overflow-x-auto">
              <table className="w-full min-w-[46rem] border-collapse text-center font-sans text-caption">
                <caption className="eyebrow mb-4 text-left">Brands served, by Core</caption>
                <thead>
                  <tr className="border-b border-ink">
                    <th scope="col" className="py-3 text-left font-medium text-brass-deep">Brand</th>
                    {CORES.map((c) => (
                      <th key={c.id} scope="col" className="px-2 py-3 font-medium text-brass-deep">{c.name.replace(' Core', '')}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {ENGAGEMENTS.map((e) => (
                    <tr key={e.slug} className="border-b border-line">
                      <th scope="row" className="py-4 text-left font-medium text-ink">{e.client}</th>
                      {CORES.map((c) => {
                        const on = e.cores.some((x) => x.id === c.id)
                        return (
                          <td key={c.id} className="px-2 py-4">
                            <span aria-hidden="true" className={`inline-block h-3.5 w-3.5 rounded-full border ${on ? 'border-cognac bg-cognac' : 'border-line-strong'}`} />
                            <span className="sr-only">{on ? 'Deployed' : 'Not deployed'}</span>
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Diagnostic research */}
      <section className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Research · Visibility Core diagnostics</Eyebrow>
              <h2 className="text-display-md mt-6"><RiseText>Where a mandate often begins.</RiseText></h2>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                A Visibility Core diagnostic produces a measured AI
                Visibility Score and the specific, reproducible reasons an
                assistant does or does not recommend the company. Read the full
                brief for any of them.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid max-w-xl items-stretch gap-6">
            {CASE_STUDIES.map((cs, i) => (
              <Reveal key={cs.slug} delay={i * 80} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line bg-paper p-8">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="font-display text-3xl text-brass">{cs.no}</span>
                    <span aria-hidden="true" className="h-px flex-1 bg-line" />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <Eyebrow>{cs.tag}</Eyebrow>
                      <h3 className="mt-3 font-display" style={{ fontSize: 'var(--text-subhead)' }}>{cs.client}</h3>
                    </div>
                    <div className="shrink-0"><CaseStudyMark slug={cs.slug} /></div>
                  </div>
                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="font-display text-4xl text-brass">{cs.metric}</span>
                    <span className="font-sans text-label text-ink-45">
                      {cs.metricLabel}
                    </span>
                  </div>
                  <p className="mt-5 font-sans text-body font-medium leading-snug text-ink">
                    {cs.result}
                  </p>
                  <p className="mt-3 font-sans text-caption leading-relaxed text-ink-60">
                    {cs.body}
                  </p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-5">
                    <span className="font-sans text-label leading-tight text-ink-45">
                      <span className="uppercase tracking-[0.16em] text-brass-deep">
                        Engagement
                      </span>
                      <span aria-hidden="true" className="mx-2 text-line-strong">
                        /
                      </span>
                      {cs.engagement}
                    </span>
                    <a
                      href={cs.report}
                      target="_blank"
                      rel="noopener"
                      className="link-line whitespace-nowrap font-sans text-caption font-medium text-ink"
                    >
                      Read the brief <span aria-hidden="true">&rarr;</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 max-w-3xl font-sans text-label leading-relaxed text-ink-45">
            BetterWaves engaged for the diagnostic only.
          </p>
        </Container>
      </section>

      {/* Competitive scan (non-clients, honest framing) */}
      <section className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Research · Competitive scan</Eyebrow>
              <h2 className="text-display-md mt-6"><RiseText>The same method, run across a market.</RiseText></h2>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                To show the framework in the wild, we ran the AI Visibility
                diagnostic, unprompted, across seven Irish and global creative
                agencies on a single day. None is a client, and every score is
                measured from public pages. The pattern held: not one was blocked
                from AI, and not one appeared in the shortlist an assistant builds
                for &ldquo;best agency in Dublin&rdquo;.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 overflow-hidden rounded-2xl border border-line bg-canvas">
            {AGENCY_SCAN.map((a, i) => (
              <Reveal key={a.slug} delay={i * 40}>
                <div
                  className="grid grid-cols-1 gap-3 p-6 sm:grid-cols-12 sm:items-center sm:px-8"
                  style={{ borderTop: i === 0 ? 'none' : '1px solid var(--color-line)' }}
                >
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-ink" style={{ fontSize: 'var(--text-title)' }}>
                      {a.name}
                    </h3>
                    <p className="eyebrow mt-1">{a.tag}</p>
                  </div>
                  <div className="sm:col-span-5">
                    <p className="font-sans text-body leading-snug text-ink-60">
                      {a.line}
                    </p>
                  </div>
                  <div className="flex items-baseline gap-2 sm:col-span-2">
                    <span className="font-display tabular-nums text-4xl text-brass">
                      {a.score}
                    </span>
                    <span className={`font-sans text-label uppercase tracking-[0.12em] ${scanBandClass(a.band)}`}>
                      {a.band}
                    </span>
                  </div>
                  <div className="sm:col-span-1 sm:text-right">
                    <a
                      href={`/reports/${a.slug}`}
                      target="_blank"
                      rel="noopener"
                      className="link-line whitespace-nowrap font-sans text-caption font-medium text-ink"
                    >
                      Brief &rarr;
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/napkin-rothenhall" className="btn btn-primary">
              Explore the full comparison
            </Link>
            <p className="max-w-md font-sans text-label leading-relaxed text-ink-45">
              An unsolicited scan of public websites, shown to demonstrate the
              method. These seven are not client engagements.
            </p>
          </div>
        </Container>
      </section>

      {/* Anatomy of a case study */}
      <section>
        <Container className="py-24 sm:py-32">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>The anatomy of a case study</Eyebrow>
              <h2 className="text-display-md mt-6">
                <RiseText>What every documented engagement captures.</RiseText>
              </h2>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                A case study is only proof if it can be checked. Ours follow the
                same structure every time, so the result speaks for itself.
              </p>
            </Reveal>
          </div>

          <div className="mt-16 grid items-stretch gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {ANATOMY.map((a, i) => (
              <Reveal key={a.n} delay={i * 70} className="bg-canvas">
                <div className="h-full p-8">
                  <span className="font-display text-3xl text-brass">{a.n}</span>
                  <h3 className="mt-5 font-display" style={{ fontSize: 'var(--text-title)' }}>
                    {a.title}
                  </h3>
                  <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">
                    {a.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* What we move (illustrative) */}
      <section className="border-t border-line bg-canvas-2">
        <Container className="py-24 sm:py-32">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <Reveal>
                <Eyebrow>What we move</Eyebrow>
                <h2 className="text-display-md mt-6">
                  <RiseText>The dimensions each engagement is built to change.</RiseText>
                </h2>
                <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                  These are the measures we baseline on day one and report against
                  throughout: the axes a Rothenhall case study is written along.
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <div className="grid items-stretch gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                {METRICS.map((m, i) => (
                  <Reveal key={m.v} delay={i * 70} className="bg-canvas">
                    <div className="h-full p-8">
                      <p className="font-display text-brass-deep" style={{ fontSize: 'var(--text-title)' }}>
                        {m.v}
                      </p>
                      <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">
                        {m.d}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Founding cohort (honest state) */}
      <section className="border-t border-line">
        <Container width="narrow" className="py-24 sm:py-32 text-center">
          <Reveal>
            <Eyebrow className="justify-center inline-flex">Working with Rothenhall</Eyebrow>
            <h2 className="text-display-md mt-8">
              <RiseText>Your company could be the next brief.</RiseText>
            </h2>
            <p className="mx-auto mt-6 max-w-xl font-sans text-body leading-relaxed text-ink-60">
              Rothenhall works with a small number of startups and growing
              companies at a time, so each gets a senior operator’s full
              attention, and every engagement is documented as proof. A small
              number of founding mandates are open to companies willing to
              have their results documented as a case study.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn btn-primary">
                Discuss a mandate
              </Link>
              <Link to="/cores" className="btn btn-ghost">
                The Cores
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
