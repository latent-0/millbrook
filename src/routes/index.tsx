import { createFileRoute, Link } from '@tanstack/react-router'
import { motion, useReducedMotion, type Transition } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Container, Eyebrow, Reveal, StatusBadge } from '../components/site'
import { seo } from '../lib/seo'
import { track } from '../lib/track'
import { Glyph } from '../components/ProductVisuals'
import { PRODUCTS } from '../lib/products'
import { CORES } from '../lib/cores'
import { HomeHero } from '../components/HomeHero'
import { StoryScroll } from '../components/StoryScroll'
import { StatBlock } from '../components/StatBlock'
import { DiagonalReveal } from '../components/DiagonalReveal'
import { RiseText } from '../components/RiseText'
import { FaqItem } from '../components/FaqItem'
import { LogoCloud } from '../components/ui/logo-cloud-4'

export const Route = createFileRoute('/')({
  head: () =>
    seo({
      path: '/',
      title: 'Rothenhall Partners · The AI Marketing Firm',
      description:
        'Rothenhall Partners is an AI marketing firm. Four Cores, Growth, Visibility, Creative and AI, run as one partnership for founders and the investors behind them, from Bengaluru and Edinburgh.',
    }),
  component: Home,
})

/* ---------------------------------------------------------------- */

const ENGAGEMENTS = [
  {
    kicker: 'Assess',
    title: 'A first read, on the evidence',
    body: 'Every mandate begins with where you stand: your market, your competitors, how buyers and answer engines see you, and where the largest gains are.',
  },
  {
    kicker: 'Mandate',
    title: 'One Core, or several',
    body: 'We take ownership of the Cores you need, under one partnership, one Statement of Work and one point of accountability.',
  },
  {
    kicker: 'Operate',
    title: 'Run, report, compound',
    body: 'Our teams operate alongside yours, report every week, and reset priorities each quarter against what moved.',
  },
]

const STARTUP_CREDIT_LOGOS = [
  { src: '/brand/startup-credits/langfuse.svg', alt: 'Langfuse', width: 2255, height: 603, program: 'https://langfuse.com/startups', darkSrc: '/brand/startup-credits/langfuse-white.svg' },
  { src: '/brand/startup-credits/linkup.svg', alt: 'Linkup', width: 599, height: 149, program: 'https://www.linkup.so/startups' },
  { src: '/brand/startup-credits/bright-data.svg', alt: 'Bright Data', width: 160, height: 36, program: 'https://brightdata.com/ai/ai-startups-program' },
  { src: '/brand/startup-credits/nimble.svg', alt: 'Nimble', width: 199, height: 28, program: 'https://www.nimbleway.com/startups' },
  { src: '/brand/startup-credits/sarvam.svg', alt: 'Sarvam', width: 202, height: 32, program: 'https://www.sarvam.ai/startup-program', darkSrc: '/brand/startup-credits/sarvam-white.svg' },
]

function Home() {
  return (
    <>
      <HomeHero />
      <StartupCreditsBento />
      <FirstStep />
      <NetworkStrip />
      <StoryScroll />
      <StatBlock />
      <TheShift />
      <DiagonalReveal />
      <TheModel />
      <Engagements />
      <TheMoat />
      <CommunityTeaser />
      {/* Our own products sit after the firm story: the Cores lead. */}
      <PlatformBlock />
      <Faq />
      <ProofBand />
      <section aria-labelledby="startup-credits" className="border-t border-line bg-paper">
        <Container className="pb-8 pt-9 text-center sm:pb-10 sm:pt-11">
          <h2 id="startup-credits" className="eyebrow mb-5">Backed by</h2>
          <LogoCloud logos={STARTUP_CREDIT_LOGOS} />
        </Container>
      </section>
    </>
  )
}

function StartupCreditsBento() {
  const [hovered, setHovered] = useState<number | null>(null)
  const [hoverCandidate, setHoverCandidate] = useState<number | null>(null)
  const [focused, setFocused] = useState<number | null>(null)
  const pointerPosition = useRef<{ x: number; y: number } | null>(null)
  const reducedMotion = useReducedMotion()
  const featured = reducedMotion ? 1 : (focused ?? hovered ?? 1)
  const [langfuse, linkup, brightData, nimble, sarvam] = STARTUP_CREDIT_LOGOS
  const bentoLogos = [sarvam, linkup, brightData, nimble, langfuse]
  const transition: Transition = { layout: { duration: 0.62, ease: [0.25, 0.8, 0.25, 1] } }

  useEffect(() => {
    if (hoverCandidate === null) return
    const timer = window.setTimeout(() => setHovered(hoverCandidate), 100)
    return () => window.clearTimeout(timer)
  }, [hoverCandidate])

  return (
    <section aria-labelledby="startup-credits-bento">
      <Container className="py-12 sm:py-16">
        <h2 id="startup-credits-bento" className="eyebrow mb-5 sm:mb-7">Backed by</h2>
        <ul
          className="credit-bento"
          role="list"
          data-featured={featured}
          onPointerMove={(event) => {
            if (event.pointerType !== 'mouse' || reducedMotion) return
            const { clientX: x, clientY: y } = event
            if (pointerPosition.current?.x === x && pointerPosition.current.y === y) return
            pointerPosition.current = { x, y }
            const tile = (event.target as Element).closest<HTMLElement>('[data-bento-tile]')
            setHoverCandidate(tile?.dataset.bentoTile ? Number(tile.dataset.bentoTile) : null)
          }}
          onPointerLeave={() => {
            pointerPosition.current = null
            setHoverCandidate(null)
            setHovered(null)
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null)
          }}
        >
          {bentoLogos.map((logo, index) => (
            <motion.li
              className="credit-bento__item"
              key={logo.alt}
              data-active={featured === index + 1}
              layout={!reducedMotion}
              layoutDependency={featured}
              transition={transition}
              style={{ borderRadius: '0.875rem' }}
            >
              <a
                href={logo.program}
                aria-label={`${logo.alt} startup program`}
                className="credit-bento__tile"
                data-dark={Boolean(logo.darkSrc)}
                data-bento-tile={index + 1}
                onFocus={(event) => setFocused(event.currentTarget.matches(':focus-visible') ? index + 1 : null)}
              >
                <motion.img
                  layout={!reducedMotion}
                  layoutDependency={featured}
                  transition={transition}
                  src={logo.darkSrc ?? logo.src}
                  alt=""
                  width={logo.width}
                  height={logo.height}
                  loading="lazy"
                  decoding="async"
                  className="credit-bento__logo"
                />
                <motion.span
                  aria-hidden="true"
                  className="credit-bento__cue"
                  layout={reducedMotion ? false : 'position'}
                  layoutDependency={featured}
                  transition={transition}
                >
                  <span className="credit-bento__cue-text">Startup program</span>
                  <span className="credit-bento__arrow">↗</span>
                </motion.span>
              </a>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  )
}


/* ---------------------------------------------------------------- */
/*  Network strip (early credential band)                            */
/* ---------------------------------------------------------------- */

function FirstStep() {
  return (
    <section className="border-b border-line bg-paper">
      <Container width="wide" className="py-8 sm:py-10">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="font-display text-ink" style={{ fontSize: 'var(--text-subhead)', lineHeight: 1.2 }}>
                Four Cores. One accountable partner.
              </p>
              <p className="mt-2 font-sans text-caption text-ink-60">
                Growth, visibility, creative and AI, run as one marketing firm.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/cores"
                onClick={() => track('cta_cores', { where: 'home' })}
                className="btn btn-primary"
              >
                Explore the Cores
              </Link>
              <Link
                to="/contact"
                search={{ plan: 'diagnostic' }}
                onClick={() => track('cta_free_score', { where: 'home' })}
                className="btn btn-ghost"
              >
                Request a first read
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function NetworkStrip() {
  return (
    <section className="border-b border-line bg-canvas">
      <Container width="wide" className="py-7 sm:py-8">
        <Reveal>
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:gap-6 sm:text-left">
            <p className="eyebrow">
              Built with founders across
            </p>
            <div className="flex items-center gap-4 font-display text-body text-ink">
              <span>Europe</span>
              <span className="text-line-strong">·</span>
              <span>India</span>
              <span className="text-line-strong">·</span>
              <span>USA</span>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- */
/*  The shift                                                        */
/* ---------------------------------------------------------------- */

function TheShift() {
  return (
    <section className="border-t border-line bg-canvas">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>The shift</Eyebrow>
              <h2 className="text-display-md mt-6">
                <RiseText>Marketing now moves on four fronts at once.</RiseText>
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <Reveal delay={100}>
              <p className="text-lead text-ink-80 dropcap">
                Demand, visibility in search and AI, creative, and the AI that
                runs them no longer move in sequence. They move together, and a
                gap in one stalls the rest. Buyers now ask an AI who to hire
                before they speak to anyone.
              </p>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                Most companies answer this one hire, one tool and one outside
                firm at a time, then spend the year coordinating them. The
                result is effort without direction, and no one accountable for
                the whole.
              </p>
            </Reveal>

            <Reveal delay={160}>
              <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
                {[
                  { k: 'In-house only', v: 'Slow to hire, and thin where it matters most.' },
                  { k: 'Specialists', v: 'Four contracts, four roadmaps, no shared accountability.' },
                  { k: 'Software alone', v: 'Tools without the people to run them.' },
                ].map((c) => (
                  <div key={c.k} className="bg-canvas p-6">
                    <p className="eyebrow">
                      {c.k}
                    </p>
                    <p className="mt-3 font-sans text-caption leading-relaxed text-ink-60">
                      {c.v}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- */
/*  The model (four pillars)                                         */
/* ---------------------------------------------------------------- */

function TheModel() {
  return (
    <section className="border-t border-line">
      <Container className="py-24 sm:py-32">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>The Rothenhall Cores</Eyebrow>
            <h2 className="text-display-lg mt-6">
              <RiseText>Four Cores, one marketing engine.</RiseText>
            </h2>
            <p className="text-lead mt-6 text-ink-60">
              Each Core is a standing team with its own leadership and method.
              Engage one, or several under a single mandate, with one partner
              accountable for the whole.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {CORES.map((c, i) => (
            <Reveal key={c.id} delay={i * 50} className="bg-canvas">
              <Link
                to="/cores"
                hash={c.id}
                className="group block h-full p-7 sm:p-8 shadow-[inset_0_0_0_1px_transparent] transition-[background-color,box-shadow] duration-[320ms] hover:bg-canvas-2 hover:shadow-[inset_0_0_0_1px_var(--color-line-strong)]"
              >
                <span className="font-display text-3xl text-cognac">{c.n}</span>
                <h3 className="mt-5 font-display text-ink transition-colors group-hover:text-cognac" style={{ fontSize: 'var(--text-title)' }}>
                  {c.name}
                </h3>
                <p className="mt-3 font-sans text-caption leading-relaxed text-ink-60">
                  {c.scope}
                </p>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={CORES.length * 50} className="bg-night sm:col-span-2 lg:col-span-1">
            <Link
              to="/cores"
              className="group flex h-full flex-col justify-between p-7 text-canvas sm:p-8"
            >
              <p className="eyebrow eyebrow-light">One mandate</p>
              <p className="mt-5 font-display text-canvas" style={{ fontSize: 'var(--text-title)', lineHeight: 1.15 }}>
                See how the Cores work together
              </p>
              <span className="link-line mt-6 self-start font-sans text-caption text-brass-soft">
                Explore the Cores →
              </span>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- */
/*  Engagements                                                      */
/* ---------------------------------------------------------------- */

function Engagements() {
  return (
    <section className="border-t border-line bg-canvas-2">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>How we engage</Eyebrow>
              <h2 className="text-display-md mt-6">
                <RiseText>Evidence first. Then we take ownership.</RiseText>
              </h2>
              <p className="mt-6 font-sans text-body leading-relaxed text-ink-60">
                Every mandate follows the same discipline, whichever Cores it
                draws on.
              </p>
              <Link to="/contact" className="btn btn-primary mt-8">
                Discuss a mandate
              </Link>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <div className="flex flex-col divide-y divide-line border-y border-line">
              {ENGAGEMENTS.map((e, i) => (
                <Reveal key={e.title} delay={i * 80}>
                  <div className="group flex flex-col gap-4 py-8 sm:flex-row sm:items-baseline sm:gap-10">
                    <div className="sm:w-40 shrink-0">
                      <p className="eyebrow">
                        {e.kicker}
                      </p>
                    </div>
                    <div>
                      <h3
                        className="font-display transition-colors group-hover:text-cognac"
                        style={{ fontSize: 'var(--text-subhead)' }}
                      >
                        {e.title}
                      </h3>
                      <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">
                        {e.body}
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
  )
}

/* ---------------------------------------------------------------- */
/*  The moat                                                         */
/* ---------------------------------------------------------------- */

function TheMoat() {
  return (
    <section
      className="relative overflow-hidden border-t border-line"
      style={{
        backgroundImage: 'url(/paper-texture.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* warm ivory wash so the crumple reads but ink text stays crisp */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(rgba(247,243,234,0.62), rgba(243,238,225,0.74))',
        }}
      />
      <Container width="narrow" className="relative py-24 sm:py-32 text-center">
        <Reveal>
          <Eyebrow className="justify-center inline-flex">The compounding advantage</Eyebrow>
        </Reveal>
        <Reveal delay={90}>
          <blockquote className="mt-8">
            <p className="font-display text-ink" style={{ fontSize: 'var(--fs-display-md)', lineHeight: 1.16 }}>
              “Every mandate adds to a proprietary body of evidence: what we
              changed, in which Core, and what moved. It is not patentable. It
              compounds like it is.”
            </p>
          </blockquote>
        </Reveal>
        <Reveal delay={160}>
          <p className="mx-auto mt-8 max-w-xl font-sans text-body leading-relaxed text-ink-60">
            Holding the whole picture is not only simpler for the client. It
            compounds. What we learn building one company makes the next one
            faster, and that record cannot be replicated by a single
            specialist or a single tool.
          </p>
        </Reveal>
        <Reveal delay={220}>
          <Link to="/about" className="link-line mt-8 inline-block font-sans text-body">
            The thesis behind Rothenhall →
          </Link>
        </Reveal>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- */
/*  Proof / CTA band                                                */
/* ---------------------------------------------------------------- */

function ProofBand() {
  return (
    <section className="cursor-light border-b border-night-line bg-night text-canvas">
      <Container className="py-24 sm:py-32">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <Eyebrow className="text-brass-soft">Proof, not claims</Eyebrow>
              <h2 className="text-display-lg mt-6 text-canvas">
                <RiseText>Credibility here is earned in before‑and‑after, not bought in ads.</RiseText>
              </h2>
              <p className="mt-6 max-w-xl font-sans text-body leading-relaxed text-canvas/60">
                Founders trust demonstrated results. Our marketing is the work
                itself: documented before‑and‑after showing what changed in the
                answers, and what it was worth.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <Reveal delay={120}>
              <div className="flex flex-col items-start gap-5 md:items-end">
                <Link to="/case-studies" className="btn btn-light w-full sm:w-auto">
                  View case studies
                </Link>
                <Link to="/contact" className="link-line font-sans text-body text-canvas/80">
                  Or get your free score →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ---------------------------------------------------------------- */
/*  FAQ (answer-shaped, with FAQPage structured data)               */
/* ---------------------------------------------------------------- */

const FAQ_ITEMS = [
  {
    q: 'What is Rothenhall?',
    a: 'Rothenhall Partners is an AI marketing firm. We are organised around four Cores, Growth, Visibility, Creative and AI, and run them as one partnership for founders and the investors behind them. Our teams work on our own platforms, including Cailyx for AI visibility and Motion for social.',
  },
  {
    q: 'What are the Rothenhall Cores?',
    a: 'Growth (go-to-market, paid media, outbound and pipeline), Visibility (SEO, GEO and AI search visibility), Creative (brand, campaign creative, content and social) and AI (AI marketing agents, automation, conversion platforms and marketing intelligence).',
  },
  {
    q: 'What is Answer Engine Optimization (AEO)?',
    a: 'Answer Engine Optimization is the practice of getting a company named and cited in the answers generated by AI engines like ChatGPT, Perplexity, and Google AI Overviews, rather than only ranking in a list of search results.',
  },
  {
    q: 'How is AEO different from SEO?',
    a: 'SEO optimizes to rank in a list of links. AEO optimizes to be the source an AI answer names and cites. It focuses on entities, citations, and quotable, well-structured content that models pull into their responses.',
  },
  {
    q: 'What is Generative Engine Optimization (GEO)?',
    a: 'GEO is optimizing content and entities so generative AI models surface and cite your brand in their generated answers. Cailyx treats AEO and GEO as one AI-visibility discipline.',
  },
  {
    q: 'Who is Cailyx for?',
    a: 'Founders and teams who need to be found and recommended by AI assistants: startups, scale-ups, founder-led businesses and the agencies that serve them, in India, Europe and worldwide. Today our team runs Cailyx for you, and direct access to it follows later.',
  },
  {
    q: 'How does an engagement begin?',
    a: 'With a first read on the evidence: where you stand, who you compete with and where the largest gains are. From there we agree a mandate covering one Core or several, set out in a Statement of Work, with one partner accountable for the whole.',
  },
  {
    q: 'How does Cailyx measure results?',
    a: 'By AI citation share across ChatGPT, Perplexity, Google AI Overviews, Google AI Mode and Gemini, plus the pipeline and conversion that visibility drives.',
  },
  {
    q: 'Where do you work?',
    a: 'Rothenhall is based in Bengaluru, with an office in Edinburgh, and works with companies in India, Europe and the US. Our team runs our platform for every client, wherever they are.',
  },
]

function CommunityTeaser() {
  return (
    <section className="border-t border-line bg-canvas-2">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-10 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <Reveal>
              <Eyebrow>By invitation · Private community</Eyebrow>
              <h2 className="text-display-md mt-6">
                <RiseText>Join the{' '}
                <span style={{ color: 'var(--color-cognac)' }}>Founders Circle</span>.</RiseText>
              </h2>
              <p className="mt-5 max-w-xl font-sans text-body leading-relaxed text-ink-60">
                A private founders network, with our growth engine behind you.
                Members span founders and operators across Europe, India, and the
                USA. Start with a free AI Visibility Score and see exactly where you
                stand in the answers.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-4">
            <Reveal delay={100}>
              <div className="flex flex-col gap-4 md:items-end">
                <Link to="/founders-circle" className="btn btn-primary">
                  Request a free invite
                </Link>
                <Link
                  to="/founders-circle"
                  className="link-line font-sans text-body text-ink-80"
                >
                  See what members get →
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}

function PlatformBlock() {
  const platform = PRODUCTS.filter((p) => p.group === 'platform')
  const today: Record<string, string> = {
    cailyx: 'Our team runs it for every client. You see the results in your weekly report.',
    motion: 'Not open to clients yet. The early access list is open.',
  }
  return (
    <section className="border-t border-line">
      <Container className="py-24 sm:py-32">
        <Reveal>
          <div className="cursor-light relative overflow-hidden rounded-3xl bg-night px-8 py-14 text-canvas sm:px-14 sm:py-20">
            <div className="max-w-2xl">
              <h2 className="text-display-md text-canvas"><RiseText>The platform behind the work.</RiseText></h2>
              <p className="mt-5 font-sans text-body leading-relaxed text-canvas/65">
                Two products of our own. Cailyx measures how AI describes you and
                tracks every fix. Motion plans and runs your social posts. Our
                team runs Cailyx for you today, Motion follows, and client
                access to both comes later.
              </p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {platform.map((p) => (
                <div key={p.key} className="flex flex-col rounded-2xl border border-night-line p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <Glyph k={p.key} size={48} />
                    <StatusBadge p={p} dark />
                  </div>
                  <h3 className="mt-5 font-display text-canvas" style={{ fontSize: 'var(--text-subhead)', lineHeight: 1.1 }}>
                    {p.name}
                  </h3>
                  <p className="mt-2 font-sans text-caption leading-snug text-canvas/70">{p.line}</p>
                  <p className="mt-4 font-sans text-caption leading-relaxed text-canvas/55">{today[p.key]}</p>
                  <Link to={p.to as '/cailyx' | '/motion'} className="link-line mt-5 self-start font-sans text-body text-brass-soft">
                    {p.key === 'cailyx' ? 'About Cailyx' : 'Join the early access list'} →
                  </Link>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link to="/products" className="btn btn-light">
                All products
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

function Faq() {
  return (
    <section className="border-t border-line bg-canvas-2">
      <Container className="py-24 sm:py-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <Eyebrow>Common questions</Eyebrow>
              <h2 className="text-display-md mt-6"><RiseText>The answers, plainly.</RiseText></h2>
              <Link
                to="/faq"
                className="link-line mt-6 inline-block font-sans text-body text-ink-80"
              >
                See all questions →
              </Link>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <div className="divide-y divide-line border-y border-line">
              {FAQ_ITEMS.map((item, i) => (
                <Reveal key={item.q} delay={i * 40}>
                  <FaqItem q={item.q} a={item.a} open={i === 0} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
