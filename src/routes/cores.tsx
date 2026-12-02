import { createFileRoute, Link } from '@tanstack/react-router'
import { Container, Eyebrow, Reveal } from '../components/site'
import { seo } from '../lib/seo'
import { CORES } from '../lib/cores'
import { engagementsFor } from '../lib/engagements'
import { RiseText } from '../components/RiseText'

export const Route = createFileRoute('/cores')({
  head: () =>
    seo({
      path: '/cores',
      title: 'The Rothenhall Cores · Rothenhall Partners',
      description:
        'Rothenhall Partners is organised around seven Cores: Revenue, Growth, Visibility, AI, Product, Intelligence and Creative. Clients engage one Core or several under a single mandate, with one accountable partner.',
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
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <Container className="pt-24 pb-16 sm:pt-32 sm:pb-20">
          <div className="grid gap-12 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <Reveal>
                <Eyebrow>The Rothenhall Cores</Eyebrow>
                <h1 className="text-display-lg mt-8 max-w-3xl">
                  <RiseText>Seven Cores.{' '}
                  <span style={{ color: 'var(--color-cognac)' }}>One accountable partner.</span></RiseText>
                </h1>
              </Reveal>
            </div>
            <div className="md:col-span-4">
              <Reveal delay={100}>
                <p className="font-sans text-body leading-relaxed text-ink-60">
                  Rothenhall Partners builds and operates the functions that
                  decide how a company grows. Each Core is a standing team with
                  its own leadership, method and tools. Clients engage one Core,
                  or several under a single mandate.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link to="/contact" className="btn btn-primary">
                    Discuss a mandate
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Index */}
          <Reveal delay={160}>
            <nav aria-label="The Cores" className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-6">
              {CORES.map((c) => (
                <a key={c.id} href={`#${c.id}`} className="link-line font-sans text-caption text-ink-80">
                  <span className="text-cognac">{c.n}</span> {c.name}
                </a>
              ))}
            </nav>
          </Reveal>
        </Container>
      </section>

      {/* The Cores */}
      {CORES.map((c, i) => (
        <section
          key={c.id}
          id={c.id}
          className={`border-t border-line ${i % 2 === 1 ? 'bg-canvas-2' : ''}`}
        >
          <Container className="py-20 sm:py-24">
            <div className="grid gap-12 md:grid-cols-12">
              <div className="md:col-span-5">
                <Reveal>
                  <span className="font-display text-4xl text-cognac">{c.n}</span>
                  <p className="eyebrow mt-6">{c.scope}</p>
                  <h2 className="text-display-md mt-4">{c.name}</h2>
                </Reveal>
              </div>
              <div className="md:col-span-6 md:col-start-7">
                <Reveal delay={80}>
                  <p className="font-display text-ink" style={{ fontSize: 'var(--text-subhead)', lineHeight: 1.2 }}>
                    {c.headline}
                  </p>
                  <p className="mt-5 font-sans text-body leading-relaxed text-ink-60">{c.body}</p>
                  <ul className="mt-8 space-y-3 border-t border-line pt-6">
                    {c.capabilities.map((x) => (
                      <li key={x} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 flex-none rotate-45 bg-brass" />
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
                          className="rounded-full border border-line-strong px-4 py-1.5 font-sans text-caption text-ink-80 transition-colors hover:border-cognac hover:text-cognac-deep"
                        >
                          {e.client}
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
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ARC.map((s, i) => (
              <Reveal key={s.title} delay={i * 70}>
                <div className="flex h-full flex-col rounded-2xl border border-night-line p-7">
                  <span className="font-display text-4xl text-brass-soft">{s.n}</span>
                  <h3 className="mt-5 font-display text-canvas" style={{ fontSize: 'var(--text-title)' }}>
                    {s.title}
                  </h3>
                  <p className="mt-3 font-sans text-caption leading-relaxed text-canvas/65">{s.body}</p>
                </div>
              </Reveal>
            ))}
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
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            <Reveal className="bg-canvas">
              <div className="h-full p-8 sm:p-10">
                <p className="eyebrow">From you</p>
                <ul className="mt-6 space-y-4">
                  {SPLIT.you.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 flex-none rotate-45 bg-brass" />
                      <span className="font-sans text-body leading-relaxed text-ink-80">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal delay={80} className="bg-night text-canvas">
              <div className="h-full p-8 sm:p-10">
                <p className="eyebrow eyebrow-light">From us</p>
                <ul className="mt-6 space-y-4">
                  {SPLIT.us.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.55rem] h-1.5 w-1.5 flex-none rotate-45 bg-cognac-soft" />
                      <span className="font-sans text-body leading-relaxed text-canvas/85">{x}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Platforms, secondary */}
      <section className="border-t border-line bg-canvas-2">
        <Container width="narrow" className="py-20 text-center sm:py-24">
          <Reveal>
            <Eyebrow className="inline-flex justify-center">Proprietary platforms</Eyebrow>
            <h2 className="text-display-md mt-6"><RiseText>Our teams work on our own technology.</RiseText></h2>
            <p className="mx-auto mt-5 max-w-xl font-sans text-body leading-relaxed text-ink-60">
              Cailyx measures how AI describes a company and tracks every fix
              until it is verified. Motion plans and runs social content. Both
              were built inside the firm, for the Cores that use them.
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
