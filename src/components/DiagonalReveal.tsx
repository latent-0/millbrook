import { Container } from './site'

export function DiagonalReveal() {
  return (
    <section aria-labelledby="home-platform-heading" className="border-y border-line bg-paper">
      <Container className="grid gap-8 py-14 sm:py-20 md:grid-cols-2 md:items-center lg:gap-16">
        <img
          src="/images/reveal-hall.jpg"
          alt=""
          width={1536}
          height={878}
          loading="lazy"
          decoding="async"
          className="wipe aspect-[16/10] w-full rounded-xl object-cover md:aspect-[5/4]"
        />
        <div className="max-w-lg">
          <p className="eyebrow">The old way</p>
          <p className="mt-3 font-display text-lead text-ink-60">A tangle of vendors. No one accountable.</p>
          <div className="mt-7 border-t border-line pt-6">
            <p className="eyebrow">The Rothenhall way</p>
            <h2 id="home-platform-heading" className="mt-4 text-display-md text-ink">
              One platform runs the whole loop.
            </h2>
          </div>
        </div>
      </Container>
    </section>
  )
}
