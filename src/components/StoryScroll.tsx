import { Container } from './site'

type Beat = {
  text: string
  img: string
  accent?: boolean
  alt: string
}

const OPENING = 'Every firm you trust started with one referral.'

const STORY: Beat[] = [
  {
    text: 'A few people, and work good enough to be passed on.',
    img: '/images/story-team.jpg',
    alt: 'Four people standing around a table in a bare neoclassical room',
  },
  {
    text: 'Then markets move, and buyers start asking machines.',
    img: '/images/story-ask.jpg',
    alt: 'A hand resting beside a vintage brass microphone on a dark desk',
  },
  {
    text: 'Good work alone no longer gets you chosen.',
    img: '/images/story-absent.jpg',
    alt: 'An empty leather chair beside a bare desk with a blank brass nameplate',
  },
  {
    text: 'We build the engine that does.',
    img: '/images/story-recommend.jpg',
    alt: 'An open bronze door in a neoclassical facade, light spilling onto the steps',
    accent: true,
  },
]

export function StoryScroll() {
  const [team, ...turn] = STORY

  return (
    <section aria-labelledby="home-story-heading" className="bg-night text-canvas">
      <Container className="py-14 sm:py-20">
        <div className="grid items-center gap-7 sm:gap-10 md:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div className="max-w-xl">
            <h2 id="home-story-heading" className="text-display-md text-canvas">
              {OPENING}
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
            className="wipe aspect-[16/10] w-full rounded-xl object-cover object-[50%_40%] grayscale md:aspect-[5/4]"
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
                className="wipe aspect-square w-16 shrink-0 rounded-md object-cover grayscale sm:aspect-[16/9] sm:w-full"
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
