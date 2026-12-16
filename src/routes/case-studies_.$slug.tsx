import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { Container, Eyebrow, Reveal } from '../components/site'
import { RiseText } from '../components/RiseText'
import { CaseStudyMark } from '../components/CaseStudyMark'
import { seo } from '../lib/seo'
import { CORES } from '../lib/cores'
import { ENGAGEMENTS, type Engagement } from '../lib/engagements'

export const Route = createFileRoute('/case-studies_/$slug')({
  loader: ({ params }) => {
    const e = ENGAGEMENTS.find((x) => x.slug === params.slug)
    if (!e) throw notFound()
    return e
  },
  head: ({ loaderData: e }) =>
    e
      ? seo({
          path: `/case-studies/${e.slug}`,
          title: `${e.client} Case Study: ${e.focus} · Rothenhall Partners`,
          description: `${e.headline} ${e.summary}`,
        })
      : {},
  component: CaseStudy,
})

const coreName = (id: string) => CORES.find((c) => c.id === id)?.name ?? id

function CaseStudy() {
  const e = Route.useLoaderData()
  const others = ENGAGEMENTS.filter((x) => x.slug !== e.slug)
  const leadWithEvidence = e.slug === 'heapvue'

  return (
    <>
      {/* Hero */}
      <section className="bg-night text-canvas">
        <Container className="pt-24 pb-16 sm:pt-32 sm:pb-20">
          <Reveal>
            <Link to="/case-studies" className="link-line font-sans text-caption text-canvas/65">
              <span aria-hidden="true">&larr;</span> Case studies
            </Link>
            <div className="mt-10 flex max-w-4xl items-center justify-between gap-4">
              <div className="min-w-0">
                <Eyebrow className="text-brass-soft">{e.sector} · {e.period}</Eyebrow>
                <p className="mt-3 font-sans text-caption text-canvas/75">{e.client}</p>
              </div>
              <div className="shrink-0 empty:hidden"><CaseStudyMark slug={e.slug} dark /></div>
            </div>
            <h1 className="text-display-lg mt-6 max-w-4xl text-canvas">
              <RiseText>{e.headline}</RiseText>
            </h1>
            <p className="text-lead mt-7 max-w-2xl text-canvas/65">{e.summary}</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {e.cores.map((c) => (
                <li key={c.id}>
                  <Link
                    to="/cores"
                    hash={c.id}
                    className="block rounded-full border border-night-line px-4 py-1.5 font-sans text-caption text-canvas transition-colors hover:border-brass-soft"
                  >
                    {coreName(c.id)}
                  </Link>
                </li>
              ))}
              {e.status && (
                <li className="rounded-full bg-cognac-deep px-4 py-1.5 font-sans text-caption text-canvas">{e.status}</li>
              )}
            </ul>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-night-line bg-night-line sm:grid-cols-2 lg:grid-cols-4">
            {e.stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 80} className="bg-night-2">
                <div className="h-full p-7">
                  <p className="font-display text-4xl text-brass-soft tabular-nums">{s.value}</p>
                  <p className="mt-3 font-sans text-caption leading-relaxed text-canvas/65">{s.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {leadWithEvidence && (e.bars || e.table) && <Evidence e={e} />}

      {/* Situation, complication, resolution */}
      <section>
        <Container className="py-20 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-3">
            {(
              [
                ['Situation', e.situation],
                ['Complication', e.complication],
                ['Resolution', e.resolution],
              ] as const
            ).map(([k, v], i) => (
              <Reveal key={k} delay={i * 80} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-paper p-8">
                  <Eyebrow>{k}</Eyebrow>
                  <p className="mt-5 font-display text-ink" style={{ fontSize: 'var(--text-title)', lineHeight: 1.35 }}>
                    {v}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {e.metrics && <Metrics metrics={e.metrics} />}

      {/* Cores and work */}
      <section className="border-t border-line bg-canvas-2">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <Eyebrow>Cores deployed</Eyebrow>
            <h2 className="text-display-md mt-6 max-w-3xl">
              <RiseText>{`${e.cores.length} Cores under one mandate.`}</RiseText>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {e.cores.map((c, i) => (
              <Reveal key={c.id} delay={i * 60} className="bg-canvas">
                <div className="h-full p-8">
                  <p className="font-display text-brass-deep" style={{ fontSize: 'var(--text-title)' }}>{coreName(c.id)}</p>
                  <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">{c.did}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {e.work.map((w, i) => (
              <Reveal key={w.title} delay={i * 60} className="h-full">
                <div className="h-full rounded-2xl border border-line bg-paper p-7">
                  <span className="font-display text-3xl text-brass">0{i + 1}</span>
                  <h3 className="mt-4 font-display" style={{ fontSize: 'var(--text-title)' }}>{w.title}</h3>
                  <ul className="mt-4 space-y-3 border-t border-line pt-4">
                    {w.points.map((p) => (
                      <li key={p} className="font-sans text-caption leading-relaxed text-ink-60">{p}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {e.images && (
        <section className="border-t border-line">
          <Container className="py-20 sm:py-24">
            <div className="grid gap-6 md:grid-cols-2">
              {e.images.map((im, i) => (
                <Reveal key={im.src} delay={i * 90}>
                  <img
                    src={im.src}
                    alt={im.alt}
                    width={im.width}
                    height={im.height}
                    loading="lazy"
                    className="h-auto w-full rounded-2xl border border-line"
                  />
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {!leadWithEvidence && (e.bars || e.table) && <Evidence e={e} />}
      {e.flow && <Flow flow={e.flow} />}
      {e.swimlane && <Swimlane lane={e.swimlane} />}

      {e.quote && (
        <section className="border-t border-line bg-canvas-2">
          <Container width="narrow" className="py-20 sm:py-24 text-center">
            <Reveal>
              <figure>
                <blockquote className="font-display text-ink" style={{ fontSize: 'var(--text-subhead)', lineHeight: 1.3 }}>
                  &ldquo;{e.quote.text}&rdquo;
                </blockquote>
                <figcaption className="mt-6 font-sans text-caption text-ink-60">
                  {e.quote.name}, {e.quote.role}
                </figcaption>
              </figure>
              {e.report && (
                <a href={e.report} target="_blank" rel="noopener" className="link-line mt-8 inline-block font-sans text-caption font-medium text-ink">
                  Read the diagnostic brief <span aria-hidden="true">&rarr;</span>
                </a>
              )}
            </Reveal>
          </Container>
        </section>
      )}

      {/* Next */}
      <section className="border-t border-line">
        <Container className="py-20 sm:py-24">
          <Reveal>
            <Eyebrow>Next horizon</Eyebrow>
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {e.next.map((n, i) => (
              <Reveal key={n.title} delay={i * 80} className="h-full">
                <div className="h-full border-t-2 border-cognac pt-6">
                  <h3 className="font-display" style={{ fontSize: 'var(--text-subhead)' }}>{n.title}</h3>
                  <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">{n.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-3xl font-sans text-label leading-relaxed text-ink-45">{e.note}</p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="btn btn-primary">Discuss a mandate</Link>
            {others.map((o) => (
              <Link key={o.slug} to="/case-studies/$slug" params={{ slug: o.slug }} className="link-line font-sans text-caption text-ink-80">
                {o.client}
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  )
}

function Metrics({ metrics }: { metrics: NonNullable<Engagement['metrics']> }) {
  return (
    <section className="border-t border-line">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <Eyebrow>Performance read</Eyebrow>
          <h2 className="text-display-md mt-6 max-w-3xl"><RiseText>{metrics.title}</RiseText></h2>
        </Reveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {metrics.rows.map((m, i) => {
            const measured = /\d/.test(m.value)
            return (
              <Reveal key={m.term} delay={i * 60} className="bg-paper">
                <div className="flex h-full flex-col p-7">
                  <p className="eyebrow">{m.term}</p>
                  <p
                    className={`mt-4 font-display tabular-nums ${measured ? 'text-4xl text-brass' : 'text-ink-45'}`}
                    style={measured ? undefined : { fontSize: 'var(--text-title)' }}
                  >
                    {m.value}
                  </p>
                  <p className="mt-3 font-sans text-caption leading-relaxed text-ink-60">{m.note}</p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function Evidence({ e }: { e: Engagement }) {
  const showCampaignVolumes = e.slug === 'heapvue'
  const largestVolume = showCampaignVolumes && e.bars
    ? Math.max(...e.bars.rows.map((row) => Number(row.value.replaceAll(',', ''))))
    : 1

  return (
    <section className="border-t border-line">
      <Container className="py-20 sm:py-24">
        <div className={`grid gap-12 ${e.bars && e.table ? 'lg:grid-cols-2' : ''}`}>
          {e.bars && (
            <Reveal>
              <Eyebrow>{e.bars.title}</Eyebrow>
              {showCampaignVolumes && (
                <p className="mt-3 max-w-md font-sans text-caption leading-relaxed text-ink-60">
                  First month campaign counts. Each bar is scaled to impressions.
                </p>
              )}
              <dl className="mt-8 space-y-4">
                {e.bars.rows.map((r) => (
                  <div key={r.label} className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_auto] items-center gap-3 sm:grid-cols-[9rem_1fr_4.5rem]">
                    <dt className="font-sans text-caption text-ink-80">{r.label}</dt>
                    <dd aria-hidden="true" className="h-5 bg-canvas-2">
                      <div
                        className="h-full bg-brass"
                        style={{
                          width: `${showCampaignVolumes ? (Number(r.value.replaceAll(',', '')) / largestVolume) * 100 : r.pct}%`,
                          minWidth: showCampaignVolumes ? '1px' : undefined,
                        }}
                      />
                    </dd>
                    <dd className="text-right font-display tabular-nums text-ink">{r.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
          {e.table && (
            <Reveal delay={80}>
              <Eyebrow>{e.table.title}</Eyebrow>
              <div className="mt-8 overflow-x-auto">
                <table className="w-full border-collapse text-left font-sans text-caption">
                  <thead>
                    <tr className="border-b border-ink">
                      {e.table.head.map((h) => (
                        <th key={h} scope="col" className="py-3 pr-4 font-medium text-brass-deep">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {e.table.rows.map((r) => (
                      <tr key={r[0]} className="border-b border-line">
                        <th scope="row" className="py-3 pr-4 font-medium text-ink">{r[0]}</th>
                        <td className="py-3 pr-4 text-ink-60">{r[1]}</td>
                        <td className="py-3 text-cognac-deep">{r[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  )
}

function Flow({ flow }: { flow: NonNullable<Engagement['flow']> }) {
  return (
    <section className="border-t border-line bg-night text-canvas">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <h2 className="text-display-md max-w-3xl text-canvas"><RiseText>{flow.title}</RiseText></h2>
        </Reveal>
        <ol className="mt-12 flex flex-col gap-3 lg:flex-row lg:items-stretch">
          {flow.steps.map((s, i) => (
            <li key={s.title} className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center">
              <Reveal delay={i * 110} className="h-full flex-1">
                <div className="h-full rounded-2xl border border-night-line bg-night-2 p-6">
                  <span className="font-display text-2xl text-brass-soft">{i + 1}</span>
                  <h3 className="mt-3 font-display text-canvas" style={{ fontSize: 'var(--text-title)' }}>{s.title}</h3>
                  <p className="mt-2 font-sans text-caption leading-relaxed text-canvas/65">{s.body}</p>
                </div>
              </Reveal>
              {i < flow.steps.length - 1 && (
                <span aria-hidden="true" className="self-center text-cognac-soft rotate-90 lg:rotate-0">&rarr;</span>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

const TONES = ['bg-cognac text-paper', 'bg-brass text-paper', 'bg-ink text-canvas', 'bg-canvas-2 text-ink', 'bg-paper text-ink border border-line']

function Swimlane({ lane }: { lane: NonNullable<Engagement['swimlane']> }) {
  const cols = `9rem repeat(${lane.columns.length}, minmax(0, 1fr))`
  return (
    <section className="border-t border-line bg-canvas-2">
      <Container className="py-20 sm:py-24">
        <Reveal>
          <Eyebrow>Delivery swimlane</Eyebrow>
          <h2 className="text-display-md mt-6 max-w-3xl"><RiseText>{lane.title}</RiseText></h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 overflow-x-auto">
            <div className="min-w-[46rem]">
              <div className="grid gap-2 border-b border-ink pb-3" style={{ gridTemplateColumns: cols }}>
                <span />
                {lane.columns.map((c) => (
                  <span key={c} className="eyebrow">{c}</span>
                ))}
              </div>
              {lane.lanes.map((l, r) => (
                <div key={l.name} className="grid items-stretch gap-2 border-b border-line py-2" style={{ gridTemplateColumns: cols }}>
                  <span className="self-center font-display text-ink" style={{ gridColumn: 1, gridRow: 1 }}>{l.name}</span>
                  {l.items.map(([start, span, label]) => (
                    <span
                      key={label}
                      className={`flex min-h-16 items-center rounded-lg px-3 py-2 font-sans text-label leading-snug ${TONES[r % TONES.length]}`}
                      style={{ gridColumn: `${start + 2} / span ${span}`, gridRow: 1 }}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}
