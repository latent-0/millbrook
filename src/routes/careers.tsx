import { createFileRoute, Link } from '@tanstack/react-router'
import { motion, MotionConfig, type Variants } from 'motion/react'
import { useReducedMotion } from '../lib/reducedMotion'
import { Container, Eyebrow, Reveal } from '../components/site'
import { seo } from '../lib/seo'
import { gmailCompose } from '../lib/contact'
import { RiseText } from '../components/RiseText'

export const Route = createFileRoute('/careers')({
  head: () =>
    seo({
      path: '/careers',
      title: 'Careers · Build the Company AI Recommends · Rothenhall Partners',
      description:
        'Join Rothenhall Partners. We run AI visibility, go-to-market and RevOps as one accountable practice, on our own platform. Open roles, internships, and the Campus Scouts program.',
    }),
  component: Careers,
})

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.06 } },
}
const rise: Variants = {
  hidden: { opacity: 0, y: 22, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', damping: 24, stiffness: 120 },
  },
}

type Role = {
  id: string
  title: string
  type: string
  place: string
  body: string
}

const ROLES: Role[] = [
  {
    id: 'founding-growth-operator',
    title: 'Founding Growth Operator',
    type: 'Full-time',
    place: 'Bengaluru · Hybrid',
    body: 'Own go-to-market and demand for Rothenhall and Cailyx end to end. You have run growth for a startup before and want to build the engine, not just work a channel.',
  },
  {
    id: 'aeo-seo-strategist',
    title: 'AEO and SEO Strategist',
    type: 'Full-time or contract',
    place: 'Remote · India',
    body: 'Live in the mechanics of how AI answer engines and search decide what to surface. You turn diagnostics into shipped changes that move a company from invisible to recommended.',
  },
  {
    id: 'founding-engineer-cailyx',
    title: 'Founding Engineer, Cailyx',
    type: 'Full-time',
    place: 'Bengaluru · Hybrid',
    body: 'Build the agentic AEO product from the studs up. TypeScript, React, TanStack, and the LLM plumbing behind it. You ship, measure, and iterate without waiting for permission.',
  },
  {
    id: 'ai-engineer-retrieval',
    title: 'AI Engineer, Retrieval and LLMs',
    type: 'Full-time',
    place: 'Remote · India',
    body: 'Design the systems that read the web the way answer engines do, and the agents that fix what they find. Retrieval, evaluations, and prompt orchestration are your craft.',
  },
  {
    id: 'editorial-content-lead',
    title: 'Editorial and Content Lead',
    type: 'Full-time',
    place: 'Remote · India',
    body: 'Set the voice of a practice known for how it writes. Turn research into the pieces founders cite, and run the Journal that seeds our own visibility.',
  },
]

const VALUES = [
  {
    n: '01',
    title: 'Execution over advice',
    body: 'Anyone can hand a company a report. We diagnose, then do the work, then measure what changed.',
  },
  {
    n: '02',
    title: 'Proof over adjectives',
    body: 'Numbers and shipped outcomes make the case. Leads, citations, and before-and-afters, not superlatives.',
  },
  {
    n: '03',
    title: 'One accountable engine',
    body: 'AEO, GTM, and RevOps are one system with one owner. No handoffs, no finger-pointing between agencies.',
  },
  {
    n: '04',
    title: 'Learn in public',
    body: 'We publish what we find. The work builds our own visibility while it teaches the market.',
  },
]

const PATHS = [
  {
    title: 'Campus Scouts',
    tag: 'Students',
    body: 'Our campus ambassador program. Learn AEO and GEO, publish in public, and rank up through a three-month cohort with real swag, credentials, and an internship path.',
    cta: 'See the program',
    href: '/scouts',
    internal: true,
  },
  {
    title: 'Internships',
    tag: 'Early career',
    body: 'Project-based internships across engineering, AEO strategy, and content. Real ownership on live client work, not fetch-and-carry.',
    cta: 'Apply for an internship',
    href: gmailCompose('Internship application'),
    internal: false,
  },
  {
    title: 'Founders Circle',
    tag: 'Founders',
    body: 'Not a job, a network. A private circle of founders, starting with a free AI Visibility Score and early access to Cailyx and Motion.',
    cta: 'Request an invite',
    href: '/founders-circle',
    internal: true,
  },
]

const PROCESS = [
  { n: '01', title: 'Apply', body: 'Send your work, not just a resume. A link, a repo, a piece you wrote.' },
  { n: '02', title: 'Intro call', body: 'A short conversation to see if the problem and the pace fit you.' },
  { n: '03', title: 'A real exercise', body: 'A small, paid piece of the actual work. We both learn more from this than any interview.' },
  { n: '04', title: 'Meet the founder', body: 'Talk through how you think, what you would own, and where this goes.' },
  { n: '05', title: 'Offer', body: 'If it is a fit, we move quickly.' },
]

function Careers() {
  const reduce = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
    <div className="bg-canvas text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden bg-night text-canvas">
        <img
          src="/brand/griffin.png"
          alt=""
          aria-hidden
          className="pointer-events-none absolute -right-20 -top-10 hidden w-[34rem] select-none md:block"
          style={{ filter: 'brightness(0) invert(1)', opacity: 0.05 }}
        />
        <Container width="wide" className="relative py-24 sm:py-32">
          <motion.div data-motion-reveal variants={stagger} initial={reduce ? 'visible' : 'hidden'} animate={reduce ? 'visible' : undefined} whileInView={reduce ? undefined : 'visible'} viewport={{ once: true, amount: 0 }} className="max-w-3xl">
            <motion.div data-motion-reveal variants={rise}>
              <Eyebrow className="text-brass-soft">Careers</Eyebrow>
            </motion.div>
            <motion.h1
              data-motion-reveal
              variants={rise}
              className="mt-7 font-display"
              style={{
                fontSize: 'var(--fs-display-lg)',
                fontWeight: 300,
                letterSpacing: '-0.03em',
                lineHeight: 1.02,
              }}
            >
              Build the company{' '}
              <span style={{ color: 'var(--color-cognac-soft)' }}>AI recommends.</span>
            </motion.h1>
            <motion.p
              data-motion-reveal
              variants={rise}
              className="mt-8 max-w-xl font-sans text-body-lg leading-relaxed text-canvas/70"
            >
              Discovery is moving from search engines to answer engines, and most
              companies have no idea whether they show up. We are building the practice that fixes that, then proves it. Come build it
              with us.
            </motion.p>
            <motion.div data-motion-reveal variants={rise} className="mt-9 flex flex-wrap gap-3">
              <a href="#open-roles" className="btn btn-light !px-6">
                See open roles
              </a>
              <a href="#ways-in" className="btn btn-ghost-light !px-6">
                Other ways in
              </a>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* What we are building */}
      <section aria-labelledby="building-heading" className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
            <Reveal>
              <Eyebrow>What we are building</Eyebrow>
              <h2 id="building-heading" className="text-display-md mt-6">
                <RiseText>A marketing partner for the AI era.</RiseText>
              </h2>
            </Reveal>
            <Reveal>
              <div className="max-w-xl font-sans text-body leading-relaxed text-ink-60">
                <p>
                  Rothenhall is an AI marketing firm for founder-led and
                  growing companies. Four Cores, growth, visibility, creative
                  and AI, run as one partnership.
                </p>
                <p className="mt-4">
                  Cailyx is the platform we have built on top of it: an agentic system that diagnoses why a company is invisible to answer engines,
                  then executes the fixes. We already have real customers, measurable
                  outcomes, and a customer who came back for more. Our team runs it for clients today, and client access will follow.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* How we work */}
      <section aria-labelledby="values-heading" className="border-t border-line bg-canvas-2">
        <Container className="py-24 sm:py-32">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>How we work</Eyebrow>
              <h2 id="values-heading" className="text-display-md mt-6">
                <RiseText>Four things we do not compromise on.</RiseText>
              </h2>
            </Reveal>
          </div>
          <motion.ul
            variants={stagger}
            initial={reduce ? 'visible' : 'hidden'}
            animate={reduce ? 'visible' : undefined}
            whileInView={reduce ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid list-none gap-5 p-0 sm:grid-cols-2"
          >
            {VALUES.map((v) => (
              <motion.li key={v.n} data-motion-reveal variants={rise} className="convex-light rounded-3xl p-8 sm:p-10">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cognac/10 font-display text-2xl text-cognac"
                  aria-hidden
                >
                  {v.n}
                </span>
                <h3 className="mt-6 font-display text-ink" style={{ fontSize: 'var(--text-title)' }}>
                  {v.title}
                </h3>
                <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">{v.body}</p>
              </motion.li>
            ))}
          </motion.ul>
        </Container>
      </section>

      {/* Open roles */}
      <section aria-labelledby="open-roles-heading" id="open-roles" className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Open roles</Eyebrow>
              <h2 id="open-roles-heading" className="text-display-md mt-6">
                <RiseText>Where you would own something real.</RiseText>
              </h2>
              <p className="mt-5 font-sans text-body leading-relaxed text-ink-60">
                We are early, so every role is a founding one. If you are close but
                not exact, write to us anyway.
              </p>
            </Reveal>
          </div>

          <motion.ul
            variants={stagger}
            initial={reduce ? 'visible' : 'hidden'}
            animate={reduce ? 'visible' : undefined}
            whileInView={reduce ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.12 }}
            className="mt-12 grid list-none gap-4 p-0"
          >
            {ROLES.map((r) => (
              <motion.li key={r.id} data-motion-reveal variants={rise}>
                <a
                  href={gmailCompose('Application: ' + r.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Apply for ${r.title}`}
                  className="group block rounded-3xl border border-line bg-paper p-7 transition-all duration-300 hover:border-cognac hover:shadow-[0_24px_48px_-32px_rgba(26,23,18,0.35)] focus-visible:ring-2 focus-visible:ring-cognac/40 sm:p-9"
                >
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-ink" style={{ fontSize: 'var(--text-subhead)', lineHeight: 1.1 }}>
                          {r.title}
                        </h3>
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <span className="inline-flex items-center rounded-full border border-line-strong px-3 py-1 font-sans text-label uppercase tracking-[0.14em] text-ink-80">
                          {r.type}
                        </span>
                        <span className="inline-flex items-center rounded-full border border-line-strong px-3 py-1 font-sans text-label uppercase tracking-[0.14em] text-ink-80">
                          {r.place}
                        </span>
                      </div>
                      <p className="mt-4 font-sans text-body leading-relaxed text-ink-60">{r.body}</p>
                    </div>
                    <span
                      className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-ink text-canvas transition-colors group-hover:bg-cognac"
                      aria-hidden
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </Container>
      </section>

      {/* Other ways in */}
      <section aria-labelledby="ways-in-heading" id="ways-in" className="border-t border-line bg-canvas-2">
        <Container className="py-24 sm:py-32">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Other ways in</Eyebrow>
              <h2 id="ways-in-heading" className="text-display-md mt-6">
                <RiseText>Not looking for a full-time role yet?</RiseText>
              </h2>
            </Reveal>
          </div>
          <motion.div data-motion-reveal
            variants={stagger}
            initial={reduce ? 'visible' : 'hidden'}
            animate={reduce ? 'visible' : undefined}
            whileInView={reduce ? undefined : 'visible'}
            viewport={{ once: true, amount: 0.2 }}
            className="mt-14 grid gap-5 md:grid-cols-3"
          >
            {PATHS.map((p) => (
              <motion.article
                key={p.title}
                data-motion-reveal
                variants={rise}
                whileHover={reduce ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="convex-light flex flex-col rounded-3xl p-8"
              >
                <p className="eyebrow">{p.tag}</p>
                <h3 className="mt-4 font-display text-ink" style={{ fontSize: 'var(--text-subhead)' }}>
                  {p.title}
                </h3>
                <p className="mt-3 flex-1 font-sans text-body leading-relaxed text-ink-60">{p.body}</p>
                {p.internal ? (
                  <Link to={p.href} className="link-line mt-6 self-start font-sans text-body text-ink">
                    {p.cta}
                  </Link>
                ) : (
                  <a href={p.href} target="_blank" rel="noopener noreferrer" className="link-line mt-6 self-start font-sans text-body text-ink">
                    {p.cta}
                  </a>
                )}
              </motion.article>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* Hiring process */}
      <section aria-labelledby="process-heading" className="border-t border-line">
        <Container className="py-24 sm:py-32">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>How hiring works</Eyebrow>
              <h2 id="process-heading" className="text-display-md mt-6">
                <RiseText>Fast, and built around your actual work.</RiseText>
              </h2>
            </Reveal>
          </div>
          <ol className="mt-14 grid list-none gap-px overflow-hidden rounded-3xl border border-line bg-line p-0 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS.map((s) => (
              <li key={s.n} className="flex flex-col bg-paper p-7">
                <span className="font-display text-2xl text-brass" style={{ fontVariantNumeric: 'tabular-nums' }}>
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-ink" style={{ fontSize: 'var(--text-title-sm)' }}>
                  {s.title}
                </h3>
                <p className="mt-2 font-sans text-caption leading-relaxed text-ink-60">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* CTA */}
      <section aria-labelledby="cta-heading" className="relative overflow-hidden border-t border-night-line bg-night text-canvas">
        <Container className="relative py-24 text-center sm:py-32">
          <Reveal>
            <Eyebrow className="text-brass-soft">Introduce yourself</Eyebrow>
            <h2 id="cta-heading" className="text-display-md mt-6 text-canvas">
              <RiseText>Don’t see your exact role?</RiseText>
            </h2>
            <p className="mx-auto mt-5 max-w-xl font-sans text-body leading-relaxed text-canvas/70">
              We are always meeting sharp people early. Tell us what you would own
              and why this problem is yours to solve.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={gmailCompose('Introduction')} target="_blank" rel="noopener noreferrer" className="btn btn-light !px-6">
                Write to us
              </a>
              <Link to="/about" className="btn btn-ghost-light !px-6">
                Read our story
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
    </MotionConfig>
  )
}
