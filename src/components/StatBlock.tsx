import { motion, MotionConfig, type Variants } from 'motion/react'
import { Container } from './site'
import { RollNumber } from './RollNumber'
import { InstrumentDial } from './InstrumentDial'
import { useReducedMotion } from '../lib/reducedMotion'

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring', damping: 24, stiffness: 120 },
  },
}

const bigNumber: React.CSSProperties = {
  fontSize: 'clamp(4rem, 11vw, 11.5rem)',
  fontWeight: 600,
  lineHeight: 0.84,
  letterSpacing: '-0.05em',
}
const midNumber: React.CSSProperties = {
  fontSize: 'var(--fs-display-md)',
  fontWeight: 500,
  lineHeight: 0.95,
  letterSpacing: '-0.03em',
}

const SECONDARY: { value: string; line: string; dial?: [number, number] }[] = [
  {
    value: '1,000–1,600',
    line: 'new Indian startups do exactly the same, every month.',
  },
  {
    value: '22–34%',
    line: 'the real reason startups fail is go-to-market, not product.',
    dial: [22, 34],
  },
]

export function StatBlock() {
  const reduced = useReducedMotion()
  return (
      <MotionConfig reducedMotion="user">
    <section className="instrument-field border-t border-line bg-paper">
      <Container width="wide" className="py-24 sm:py-32">
        {/* The measuring scale that opens the data: plots itself in on scroll. */}
        <div aria-hidden className="mb-14 flex items-end gap-4 text-ink-45">
          <span className="instrument-label">Fig. 01</span>
          <div className="tick-ruler flex-1" />
          <span className="instrument-label">Estimates</span>
        </div>
        <motion.div
          variants={container}
          initial={reduced ? 'visible' : 'hidden'}
          animate={reduced ? 'visible' : undefined}
          whileInView={reduced ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.3 }}
          className="grid items-center gap-y-16 md:grid-cols-12 md:gap-x-12"
        >
          {/* Left — the dominant number */}
          <motion.div data-motion-reveal variants={item} className="md:col-span-7">
            <p className="instrument-label mb-6 text-cognac">
              Every month, globally
            </p>
            <div className="font-display text-ink" style={bigNumber}>
              <RollNumber value="900K–1.4M" duration={1.8} />
            </div>
            <p className="mt-8 max-w-md font-sans text-body-lg leading-relaxed text-ink-60">
              new companies launch with no effective go-to-market plan.
            </p>
          </motion.div>

          {/* Right — two stacked stats */}
          <div className="md:col-span-4 md:col-start-9">
            <div className="flex flex-col divide-y divide-line border-y border-line">
              {SECONDARY.map((s) => (
                <motion.div key={s.value} data-motion-reveal variants={item} className="py-8">
                  <div className="flex items-center justify-between gap-6">
                    <div className="font-display text-cognac" style={midNumber}>
                      <RollNumber value={s.value} />
                    </div>
                    {s.dial && <InstrumentDial range={s.dial} size={92} />}
                  </div>
                  <p className="mt-3 font-sans text-body leading-relaxed text-ink-60">
                    {s.line}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <p className="mt-16 max-w-xl font-sans text-label leading-relaxed text-ink-45">
          Estimates derived from DPIIT registration data and published startup
          failure-cause statistics.
        </p>
      </Container>
    </section>
      </MotionConfig>
  )
}
