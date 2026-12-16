import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '../lib/reducedMotion'
import { Container, Eyebrow, Reveal } from '../components/site'
import { seo } from '../lib/seo'
import { CORES } from '../lib/cores'
import { engagementsFor } from '../lib/engagements'
import { RiseText } from '../components/RiseText'

export const Route = createFileRoute('/cores')({
  head: () =>
    seo({
      path: '/cores',
      title: 'Growth, SEO and GEO, Creative and AI Marketing · Rothenhall Partners',
      description:
        'Rothenhall Partners is an AI marketing firm organised around four Cores: Growth, Visibility, Creative and AI. Clients engage one Core or several under a single mandate, with one accountable partner.',
    }),
  component: Cores,
})

const ARC = [
  {
    n: 'I',
    title: 'Assess',
    body: 'We establish where you stand before we recommend anything: your market, your competitors, how buyers and answer engines see you, and where the largest gains are.',
  },
  {
    n: 'II',
    title: 'Decide',
    body: 'The evidence becomes a mandate: which Cores to engage, what each will own, and how success will be measured.',
  },
  {
    n: 'III',
    title: 'Operate',
    body: 'Our teams run the work alongside yours, every output tested against a written definition of done and reported weekly.',
  },
  {
    n: 'IV',
    title: 'Compound',
    body: 'Each quarter, priorities are reset against what moved, so every cycle starts further ahead than the last.',
  },
]

const SPLIT = {
  you: [
    'One point of contact and one approver, with an agreed turnaround',
    'Facts about your business: products, customers and proof',
    'Permission to name customers and use figures',
    'Access to the systems we operate, given by permission and never by shared password',
    'A clear view of what a good year looks like',
  ],
  us: [
    'Research on your market and competitors before we ask you anything',
    'One accountable partner across every Core engaged',
    'Senior people on the work, not a hand-off to juniors',
    'A written definition of done for every output',
    'Claims stated as rates and ranges, never as promises',
  ],
}

function Cores() {
  const reducedMotion = useReducedMotion()
  const [activeCore, setActiveCore] = useState<(typeof CORES)[number]['id']>(CORES[0].id)

  useEffect(() => {
    const sections = CORES.map((core) => document.getElementById(core.id)).filter(
      (section): section is HTMLElement => section !== null,
    )
    if (!sections.length) return

    const updateActiveCore = () => {
      const marker = window.innerHeight * 0.36
      const current = sections.reduce((active, section) => (
        section.getBoundingClientRect().top <= marker ? section : active
      ), sections[0])
      setActiveCore((active) => active === current.id ? active : current.id as (typeof CORES)[number]['id'])
    }

    updateActiveCore()
    window.addEventListener('scroll', updateActiveCore, { passive: true })
    window.addEventListener('resize', updateActiveCore)
    return () => {
      window.removeEventListener('scroll', updateActiveCore)
      window.removeEventListener('resize', updateActiveCore)
    }
  }, [])

  return (
    <>
      <div>
        {/* Hero */}
        <section className="border-b border-line">
          <Container className="pt-24 pb-16 sm:pt-32 sm:pb-20">
            <div className="grid gap-12 md:grid-cols-12 md:items-end">
              <div className="md:col-span-8">
                <Reveal>
                  <Eyebrow>The Rothenhall Cores</Eyebrow>
                  <h1 className="text-display-lg mt-8 max-w-3xl">
                    <RiseText>Four Cores.{' '}
                    <span style={{ color: 'var(--color-cognac)' }}>One accountable partner.</span></RiseText>
                  </h1>
                </Reveal>
              </div>
              <div className="md:col-span-4">
                <Reveal delay={100}>
                  <p className="font-sans text-body leading-relaxed text-ink-60">
                    Rothenhall Partners is an AI marketing firm. Each Core is a
                    standing team with its own leadership, method and tools, and
                    AI runs through all four. Clients engage one Core, or several
                    under a single mandate.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-4">
                    <Link to="/contact" className="btn btn-primary">
                      Discuss a mandate
                    </Link>
                  </div>
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        {/* Compact, active Core index */}
        <div className="sticky top-[4.75rem] z-40 border-b border-line bg-canvas">
          <Container>
            <nav aria-label="The Cores" className="flex overflow-x-auto">
              {CORES.map((c) => (
                <a
                  key={c.id}
                  href={`#${c.id}`}
                  aria-current={activeCore === c.id ? 'location' : undefined}
                  onClick={() => setActiveCore(c.id)}
                  className={`group flex min-h-14 shrink-0 items-center gap-3 border-b-2 px-4 font-sans text-caption transition-colors first:pl-0 last:pr-0 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-cognac sm:px-6 ${activeCore === c.id ? 'border-cognac text-ink' : 'border-transparent text-ink-60 hover:text-ink'}`}
                >
                  <span className={`font-mono text-micro transition-colors ${activeCore === c.id ? 'text-cognac' : 'text-brass'}`}>
                    {c.n}
                  </span>
                  <span>{c.name}</span>
                </a>
              ))}
            </nav>
          </Container>
        </div>

        {/* The Cores */}
        {CORES.map((c, i) => (
          <section
            key={c.id}
            id={c.id}
            className={`scroll-mt-32 border-t border-line ${i % 2 === 1 ? 'bg-canvas-2' : ''}`}
          >
            <Container className="py-20 sm:py-24">
              <div className="grid gap-10 md:grid-cols-12 md:gap-12">
                <div className="md:col-span-5">
                  <Reveal>
                    <div className="relative isolate flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-xl border border-line-strong/50 bg-night p-6 text-canvas sm:min-h-[28rem] sm:p-8 md:min-h-[32rem]">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-20 bg-cover bg-center"
                        style={{ backgroundImage: `url('/images/cores/${c.id}.webp')` }}
                      />
                      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-night/45 via-night/10 to-night/75" />
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-display text-5xl leading-none tracking-tight text-canvas sm:text-6xl">
                          {c.n}
                        </span>
                      </div>
                      <div className="max-w-sm">
                        <span aria-hidden="true" className="mb-5 block h-px w-12 bg-brass-soft" />
                        <p className="eyebrow text-canvas/75">{c.scope}</p>
                        <h2 className="text-display-md mt-4 text-canvas">{c.name}</h2>
                      </div>
                    </div>
                  </Reveal>
                </div>
                <div className="md:col-span-6 md:col-start-7">
                  <Reveal delay={80}>
                    <p className="font-display text-ink" style={{ fontSize: 'var(--text-subhead)', lineHeight: 1.2 }}>
                      {c.headline}
                    </p>
                    <p className="mt-5 font-sans text-body leading-relaxed text-ink-60">{c.body}</p>
                    <ul className="mt-8 grid gap-x-8 border-t border-line md:grid-cols-2">
                      {c.capabilities.map((x, j) => (
                        <li key={x} className="flex gap-4 border-b border-line py-4">
                          <span aria-hidden="true" className="pt-0.5 font-mono text-micro text-brass">
                            {String(j + 1).padStart(2, '0')}
                          </span>
                          <span className="font-sans text-body leading-relaxed text-ink-80">{x}</span>
                        </li>
                      ))}
                    </ul>
                    {engagementsFor(c.id).length > 0 && (
                      <div className="mt-8 flex flex-wrap items-center gap-2">
                        <span className="eyebrow mr-2">Brands served</span>
                        {engagementsFor(c.id).map((e) => (
                          <Link
                            key={e.slug}
                            to="/case-studies/$slug"
                            params={{ slug: e.slug }}
                            className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-line-strong bg-paper px-4 py-2 font-sans text-caption text-ink-80 transition-colors hover:border-cognac hover:bg-canvas hover:text-cognac-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cognac"
                          >
                            {e.client}
                            <span aria-hidden="true" className="text-cognac transition-transform motion-safe:group-hover:translate-x-0.5">→</span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </Reveal>
                </div>
              </div>
            </Container>
          </section>
        ))}
      </div>

      {/* How a mandate runs */}
      <section className="border-t border-line bg-night text-canvas">
        <Container className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow className="text-brass-soft">How a mandate runs</Eyebrow>
              <h2 className="text-display-md mt-6 text-canvas"><RiseText>Evidence first, then the work.</RiseText></h2>
              <p className="text-lead mt-5 text-canvas/65">
                The same discipline runs through every Core. Your Statement of
                Work sets the scope and the dates.
              </p>
            </Reveal>
          </div>
          <div className="relative mt-14">
            <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 z-0 hidden h-px bg-night-line lg:block" aria-hidden="true">
              <motion.div
                className="h-full origin-left bg-brass-soft"
                initial={reducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {ARC.map((s, i) => (
                <Reveal key={s.title} delay={i * 70}>
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="mb-5 flex justify-center">
                      <span className="flex size-12 items-center justify-center rounded-full border border-night-line bg-night font-display text-xl text-brass-soft">
                        {s.n}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col rounded-2xl border border-night-line p-7">
                      <h3 className="font-display text-canvas" style={{ fontSize: 'var(--text-title)' }}>
                        {s.title}
                      </h3>
                      <p className="mt-3 font-sans text-caption leading-relaxed text-canvas/65">{s.body}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Who does what */}
      <section className="border-t border-line">
        <Container className="py-20 sm:py-24">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>Working together</Eyebrow>
              <h2 className="text-display-md mt-6"><RiseText>You know your business. We do the research.</RiseText></h2>
              <p className="text-lead mt-5 text-ink-60">
                We study your market first, then ask only for what we cannot find.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {([
              { title: 'From you', items: SPLIT.you, tone: 'paper' },
              { title: 'From us', items: SPLIT.us, tone: 'night' },
            ] as const).map((group, groupIndex) => (
              <Reveal
                key={group.title}
                delay={groupIndex * 80}
                className={`rounded-2xl border p-7 sm:p-9 ${group.tone === 'night' ? 'border-night-line bg-night text-canvas' : 'border-line bg-paper text-ink'}`}
              >
                <div className="flex items-center gap-4 border-b border-current/15 pb-5">
                  <span className={`font-mono text-micro ${group.tone === 'night' ? 'text-brass-soft' : 'text-cognac'}`}>
                    {String(groupIndex + 1).padStart(2, '0')}
                  </span>
                  <p className={`eyebrow ${group.tone === 'night' ? 'eyebrow-light' : ''}`}>{group.title}</p>
                </div>
                <ul className="divide-y divide-current/15">
                  {group.items.map((x) => (
                    <li key={x} className="flex gap-4 py-4 last:pb-0">
                      <span aria-hidden="true" className={`mt-2 h-1.5 w-1.5 flex-none rotate-45 ${group.tone === 'night' ? 'bg-cognac-soft' : 'bg-brass'}`} />
                      <span className={`font-sans text-body leading-relaxed ${group.tone === 'night' ? 'text-canvas/85' : 'text-ink-80'}`}>{x}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Platforms, secondary */}
      <section className="border-t border-line bg-canvas-2">
        <Container width="narrow" className="py-20 text-center sm:py-24">
          <Reveal>
            <Eyebrow className="inline-flex justify-center">Proprietary platforms</Eyebrow>
            <h2 className="text-display-md mt-6"><RiseText>Our teams work on our own technology.</RiseText></h2>
            <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
              <article className="group rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-brass sm:p-8">
                <div aria-hidden="true" className="mb-7 flex size-12 items-center justify-center rounded-full border border-line text-cognac transition-colors group-hover:border-brass">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                    <circle cx="12" cy="12" r="8.5" />
                    <circle cx="12" cy="12" r="4.5" stroke="var(--color-brass)" />
                    <circle cx="12" cy="12" r="1" fill="currentColor" />
                  </svg>
                </div>
                <h3 className="font-display text-title text-ink">Cailyx</h3>
                <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">
                  measures how AI describes a company and tracks every fix until it is verified.
                </p>
              </article>
              <article className="group rounded-2xl border border-line bg-paper p-7 transition-colors hover:border-brass sm:p-8">
                <div aria-hidden="true" className="mb-7 flex size-12 items-center justify-center rounded-full border border-line text-cognac transition-colors group-hover:border-brass">
                  <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 16c3.5 0 3.5-8 8-8s4.5 8 8 8" />
                    <path d="M4 19c3.5 0 3.5-8 8-8s4.5 8 8 8" stroke="var(--color-brass)" />
                  </svg>
                </div>
                <h3 className="font-display text-title text-ink">Motion</h3>
                <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">
                  plans and runs social content.
                </p>
              </article>
            </div>
            <p className="mt-6 font-sans text-caption leading-relaxed text-ink-60">
              Both were built inside the firm, for the Cores that use them.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="btn btn-primary">
                Discuss a mandate
              </Link>
              <Link to="/products" className="btn btn-ghost">
                Our platforms
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
