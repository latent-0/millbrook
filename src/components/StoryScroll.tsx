import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  type MotionValue,
} from 'motion/react'
import { useReducedMotion } from '../lib/reducedMotion'
import { useRef } from 'react'
import { Container } from './site'

type Beat = {
  text: string
  img: string
  rot: number
  side: 'left' | 'right'
  accent?: boolean
  alt: string
}

const TEXTURE = '/fabric-texture.jpg'

const STORY: Beat[] = [
  {
    text: 'Every firm you trust started with one referral.',
    img: '/images/story-studio.jpg',
    alt: 'A drafting table and brass lamp in an empty studio, morning light',
    rot: -7,
    side: 'right',
  },
  {
    text: 'A few people, and work good enough to be passed on.',
    img: '/images/story-team.jpg',
    alt: 'Four people standing around a table in a bare neoclassical room',
    rot: 6,
    side: 'left',
  },
  {
    text: 'Then markets move, and buyers start asking machines.',
    img: '/images/story-ask.jpg',
    alt: 'A hand resting beside a vintage brass microphone on a dark desk',
    rot: -11,
    side: 'right',
  },
  {
    text: 'Good work alone no longer gets you chosen.',
    img: '/images/story-absent.jpg',
    alt: 'An empty leather chair beside a bare desk with a blank brass nameplate',
    rot: 9,
    side: 'left',
  },
  {
    text: 'We build the engine that does.',
    img: '/images/story-recommend.jpg',
    alt: 'An open bronze door in a neoclassical facade, light spilling onto the steps',
    rot: -5,
    side: 'right',
    accent: true,
  },
]

const textureStyle: React.CSSProperties = {
  backgroundImage: `url(${TEXTURE})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
}

export function StoryScroll() {
  const reduce = useReducedMotion()
  return (
    <>
      <StaticStory />
      {!reduce && <div className="motion-scene-animated"><AnimatedStory /></div>}
    </>
  )
}

function StaticStory() {
  const [opening, team, ...turn] = STORY

  return (
    <section aria-labelledby="home-story-heading" className="motion-scene-static bg-night text-canvas">
      <Container className="py-14 sm:py-20">
        <div className="grid items-center gap-7 sm:gap-10 md:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="max-w-xl">
            <h2 id="home-story-heading" className="text-display-md text-canvas">
              {opening.text}
            </h2>
            <p className="mt-5 max-w-sm font-sans text-body-lg leading-relaxed text-canvas/75">
              {team.text}
            </p>
          </div>
          <img
            src={team.img}
            alt={team.alt}
            width={640}
            height={853}
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-xl object-cover object-[50%_40%] grayscale md:aspect-[5/4]"
          />
        </div>
        <ul role="list" className="mt-8 grid border-t border-canvas/20 sm:mt-10 sm:grid-cols-3">
          {turn.map((beat) => (
            <li
              key={beat.img}
              className="flex items-center gap-4 border-b border-canvas/20 py-4 last:border-b-0 sm:flex-col sm:items-start sm:border-b-0 sm:border-l sm:px-5 sm:py-6 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0"
            >
              <img
                src={beat.img}
                alt={beat.alt}
                width={640}
                height={853}
                loading="lazy"
                decoding="async"
                className="aspect-square w-16 shrink-0 rounded-md object-cover grayscale sm:aspect-[16/9] sm:w-full"
              />
              <p className={`font-display text-body-lg leading-snug ${beat.accent ? 'text-brass-soft' : 'text-canvas'}`}>
                {beat.text}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

function AnimatedStory() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      ref={ref}
      className="relative"
      style={{ height: `${STORY.length * 78}svh` }}
    >
      <div
        className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden text-canvas"
        style={textureStyle}
      >
        {/* darken the linen so the white type reads, weave still visible */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(rgba(20,15,9,0.58), rgba(14,10,6,0.72))',
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(55% 55% at 50% 45%, rgba(168,92,48,0.12), rgba(20,18,13,0) 70%)',
          }}
        />
        {STORY.map((s, i) => (
          <Beat
            key={i}
            index={i}
            total={STORY.length}
            progress={scrollYProgress}
            beat={s}
          />
        ))}
      </div>
    </section>
  )
}

function Beat({
  index,
  total,
  progress,
  beat,
}: {
  index: number
  total: number
  progress: MotionValue<number>
  beat: Beat
}) {
  const seg = 1 / total
  const start = index * seg
  const end = (index + 1) * seg
  const p0 = start + seg * 0.1
  const inAt = start + seg * 0.3
  const outAt = end - seg * 0.3
  const p1 = end - seg * 0.1

  // Fully 0 at the seams (small blank gap) so no two sentences overlap.
  const opacity = useTransform(
    progress,
    [start, p0, inAt, outAt, p1, end],
    [0, 0, 1, 1, 0, 0],
  )
  const blurPx = useTransform(progress, [start, inAt, outAt, end], [12, 0, 0, 12])
  const filter = useMotionTemplate`blur(${blurPx}px)`
  const textY = useTransform(progress, [start, end], [70, -70])
  const imgY = useTransform(progress, [start, end], [130, -130])
  const imgScale = useTransform(
    progress,
    [start, inAt, outAt, end],
    [0.68, 1, 1, 0.68],
  )
  const imgRotate = useTransform(
    progress,
    [start, inAt, outAt, end],
    [beat.rot - 18, beat.rot, beat.rot, beat.rot + 18],
  )

  return (
    <motion.div
      style={{ opacity, filter }}
      className="absolute inset-0 flex items-center justify-center px-6"
    >
      {/* Circular medallion, pushed out to the margin so it clears the text */}
      <motion.div
        style={{ y: imgY, rotate: imgRotate, scale: imgScale }}
        className={`absolute top-1/2 hidden -translate-y-1/2 lg:block ${
          beat.side === 'right' ? 'right-[2vw] xl:right-[5vw]' : 'left-[2vw] xl:left-[5vw]'
        }`}
      >
        <div
          className="overflow-hidden rounded-full border border-white/15 shadow-[0_50px_90px_-28px_rgba(0,0,0,0.72)]"
          style={{
            width: 'clamp(9rem, 13vw, 15rem)',
            height: 'clamp(9rem, 13vw, 15rem)',
          }}
        >
          <img
            src={beat.img}
            alt={beat.alt}
            width={640}
            height={853}
            className="h-full w-full bg-night object-cover"
            style={{ filter: 'grayscale(1) contrast(1.05) brightness(0.95)' }}
            // Eager: the medallions sit inside a sticky stage, so a lazy
            // image would pop in mid-scroll. They are small (640px, shown
            // at 240px or less, so already sharp on 2x screens).
            loading="eager"
            decoding="async"
          />
        </div>
      </motion.div>

      {/* Sentence */}
      <motion.h2
        style={{
          y: textY,
          fontSize: 'var(--fs-display-lg)',
          fontWeight: 300,
          lineHeight: 1.12,
          letterSpacing: '-0.02em',
        }}
        className="relative z-10 mx-auto max-w-2xl text-center font-display text-canvas"
      >
        {beat.text}
      </motion.h2>
    </motion.div>
  )
}
