import {
  motion,
  useInView,
  animate,
  type Variants,
} from 'motion/react'
import { useReducedMotion } from '../lib/reducedMotion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { Container } from './site'

const HEADER = '4.75rem'

/* ------------------------------------------------------------------ */
/*  Shared motion variants                                             */
/* ------------------------------------------------------------------ */

export const staggerParent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.11, delayChildren: 0.04 } },
}

export const riseItem: Variants = {
  hidden: { opacity: 0, y: 26, filter: 'blur(7px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', damping: 24, stiffness: 120 },
  },
}

/* A drop-in stagger group: children fade + rise in sequence on scroll-in. */
export function Stagger({
  children,
  className = '',
  amount = 0.3,
}: {
  children: ReactNode
  className?: string
  amount?: number
}) {
  // The CSS prefers-reduced-motion override does not reach JS-driven
  // variants, so the guard has to live here. Without a variant parent the
  // children render in their natural, visible state.
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>

  return (
    <motion.div
      variants={staggerParent}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className = '',
  style,
}: {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <motion.div variants={riseItem} className={className} style={style}>
      {children}
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  CountUp — animates a number when it scrolls into view              */
/* ------------------------------------------------------------------ */

export function CountUp({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1.5,
  className = '',
  style,
}: {
  to: number
  decimals?: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setVal(v),
    })
    return () => controls.stop()
  }, [inView, to, duration, reduce])

  return (
    <span ref={ref} className={className} style={style}>
      {prefix}
      {(reduce ? to : val).toFixed(decimals)}
      {suffix}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  GrowBar — a horizontal bar that grows to its width on scroll-in    */
/* ------------------------------------------------------------------ */

export function GrowBar({
  pct,
  className = '',
  delay = 0,
}: {
  pct: number
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  // A width animation reflows the bar list every frame. Scaling a
  // full-width bar is composited, and it settles at the same place.
  return (
    <div className="relative h-9 w-full overflow-hidden rounded-sm bg-canvas-2">
      <motion.div
        className={`absolute inset-y-0 left-0 origin-left rounded-sm ${className}`}
        style={{ width: `${pct}%` }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={reduce ? undefined : { scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
      />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  ResearchHero — cinematic scroll hero                               */
/*  Headline springs in line by line; on scroll the whole stage        */
/*  drifts and settles, a cognac glow breathes, grain drifts.          */
/* ------------------------------------------------------------------ */

const TITLE_LINES = ['When Claude', 'recommends,', 'why not you?']

const heroTitle: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
}
const heroLine: Variants = {
  hidden: { opacity: 0, x: -30, filter: 'blur(9px)' },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', damping: 26, stiffness: 90, mass: 1.1 },
  },
}

// Avatar stack used in the social-proof pill.
function AvatarStack({ size = 32 }: { size?: number }) {
  return (
    <div className="flex">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="rounded-full border"
          style={{
            width: size,
            height: size,
            marginLeft: i === 0 ? 0 : -(size * 0.32),
            borderColor: 'var(--color-night)',
            background:
              i === 2
                ? 'linear-gradient(135deg, var(--color-cognac-soft), var(--color-cognac-deep))'
                : i === 1
                  ? 'linear-gradient(135deg, var(--color-brass-soft), var(--color-brass-deep))'
                  : 'linear-gradient(135deg, #d8cbb0, var(--color-brass))',
          }}
        />
      ))}
    </div>
  )
}

export function ResearchHero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative bg-canvas" style={{ marginTop: `-${HEADER}` }}>
      {/* clear the fixed header, then frame the card with an even inset */}
      <div style={{ paddingTop: HEADER }}>
        <div className="p-2.5 sm:p-4 lg:p-5" style={{ height: `calc(100svh - ${HEADER})` }}>
          <div
            className="relative h-full min-h-[34rem] overflow-hidden border text-canvas shadow-[0_34px_90px_-45px_rgba(20,18,13,0.5)]"
            style={{
              background: 'var(--color-night)',
              borderColor: 'rgba(183,154,107,0.22)',
              // asymmetric lozenge: two deep corners, two near-square
              borderRadius: '3.75rem 1rem 3.75rem 1rem',
            }}
          >
            {/* IMAGE PANEL: large image, cut off the dark space on a DIAGONAL seam */}
            <div className="absolute inset-0 md:[clip-path:polygon(0%_0%,72%_0%,58%_100%,0%_100%)]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: 'url(/hero-skyline.jpg)',
                  // pull the photo toward warm monochrome so the brand grade reads true
                  filter: 'grayscale(0.7) sepia(0.4) brightness(0.66) contrast(1.08)',
                }}
                role="img"
                aria-label="A city skyline at dusk, seen through a tall window"
              />
              {/* deep dark-brown duotone: multiply crushes shadows to brand brown */}
              <div
                className="absolute inset-0 mix-blend-multiply"
                style={{ background: 'linear-gradient(135deg, rgba(58,30,15,0.92), rgba(20,18,13,0.96))' }}
              />
              {/* cognac soft-light wash warms the midtones */}
              <div
                className="absolute inset-0 mix-blend-soft-light"
                style={{ background: 'linear-gradient(135deg, var(--color-cognac), var(--color-brass-deep))', opacity: 0.55 }}
              />
              {/* lift toward night at the top-left so it settles into the card */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, rgba(20,18,13,0.55), rgba(20,18,13,0) 45%)' }} />
              {/* five-panel vertical divisions, echoing the reference architecture */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-80"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(20,18,13,0) 0, rgba(20,18,13,0) calc(20% - 1px), rgba(12,10,7,0.55) calc(20% - 1px), rgba(12,10,7,0.55) 20%)',
                }}
              />
              {/* fade into the dark negative space at the right edge */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(20,18,13,0) 58%, var(--color-night) 100%)' }} />
              {/* readability wash under the lower-right headline */}
              <div className="absolute inset-0" style={{ background: 'linear-gradient(315deg, rgba(12,10,7,0.82) 0%, rgba(12,10,7,0) 50%)' }} />
              <div className="grain absolute inset-0 opacity-[0.06]" aria-hidden />
            </div>

            {/* breathing cognac glow in the negative space */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: 'radial-gradient(42% 42% at 86% 32%, rgba(168,92,48,0.24), rgba(20,18,13,0) 70%)' }}
              animate={reduce ? undefined : { opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* the diagonal seam line, a house motif */}
            <svg
              aria-hidden
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
            >
              <line x1="72" y1="0" x2="58" y2="100" stroke="var(--color-cognac)" strokeWidth="1.4" vectorEffect="non-scaling-stroke" opacity="0.55" />
            </svg>

            {/* Floating social-proof pill, bottom-left */}
            <motion.div
              data-motion-reveal
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-6 left-6 z-20 hidden items-center gap-3 rounded-full border py-2 pl-2 pr-5 md:flex"
              style={{ borderColor: 'rgba(247,243,234,0.16)', background: 'rgba(20,18,13,0.5)', backdropFilter: 'blur(6px)' }}
            >
              <AvatarStack size={30} />
              <div className="leading-tight">
                <p className="font-display text-canvas" style={{ fontSize: 'var(--text-title-sm)' }}>≈90,000 answers</p>
                <p className="font-sans text-canvas/55" style={{ fontSize: 'var(--text-title-sm)' }}>analysed · 15+ industries</p>
              </div>
            </motion.div>

            {/* Headline block, overlapping the lower-right of the image */}
            <div className="relative z-10 flex h-full flex-col">
              <div className="mt-auto max-w-xl p-7 sm:p-10 md:ml-auto md:p-12 md:text-right lg:p-14">
                <motion.h1
                  variants={heroTitle}
                  data-motion-reveal
                  initial={reduce ? false : "hidden"}
                  animate="visible"
                  className="font-display uppercase"
                  style={{ fontSize: 'var(--fs-display-lg)', lineHeight: 1.02, letterSpacing: '0.01em', fontWeight: 500, textShadow: '0 2px 24px rgba(12,10,7,0.55)' }}
                >
                  {TITLE_LINES.map((line, i) => (
                    <motion.span
                      key={i}
                      data-motion-reveal
                      variants={heroLine}
                      className="block"
                      style={i === 2 ? { color: 'var(--color-cognac-soft)' } : undefined}
                    >
                      {line}
                      {i < TITLE_LINES.length - 1 ? ' ' : null}
                    </motion.span>
                  ))}
                </motion.h1>

                <motion.p
                  data-motion-reveal
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-6 font-sans text-canvas/70 md:ml-auto md:max-w-md"
                  style={{ fontSize: 'var(--text-title-sm)', lineHeight: 1.55 }}
                >
                  More than half the time, Claude answers from memory, not search. We
                  mapped how it decides, and how to earn a place on the shortlist.
                </motion.p>

                <motion.div
                  data-motion-reveal
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 flex flex-wrap gap-3 md:justify-end"
                >
                  <Link
                    to="/contact"
                    className="btn btn-cognac !py-3 !px-6 text-label"
                  >
                    Request a diagnostic
                  </Link>
                  <a href="#findings" className="btn btn-ghost-light !py-3 !px-6 text-label">
                    See the findings
                  </a>
                </motion.div>

                {/* proof, inline on mobile */}
                <div className="mt-8 flex items-center gap-3 md:hidden">
                  <AvatarStack size={28} />
                  <p className="font-sans text-label text-canvas/60">
                    ≈90,000 answers analysed · 15+ industries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function SlitReveal() {
  return (
    <section aria-labelledby="research-takeaway-heading" className="border-y border-night-line bg-night text-canvas">
      <Container className="grid gap-8 py-16 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:items-stretch md:gap-0">
        <div className="md:pr-10 lg:pr-16">
          <p className="eyebrow eyebrow-light">The one move</p>
          <h2 className="mt-5 text-display-md text-canvas">Half the answers never trigger a search.</h2>
        </div>
        <div className="border-t border-canvas/20 pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0 lg:pl-16">
          <p className="eyebrow eyebrow-light">If you only did one thing</p>
          <h2 id="research-takeaway-heading" className="mt-5 text-display-md text-canvas">
            Write less about yourself. Get more written about you.
          </h2>
          <p className="mt-6 max-w-lg font-sans text-body leading-relaxed text-canvas/70">
            Memory is built from what others say about you. And when Claude does
            search, it trusts other people’s pages over yours by two to one.
          </p>
        </div>
      </Container>
    </section>
  )
}
