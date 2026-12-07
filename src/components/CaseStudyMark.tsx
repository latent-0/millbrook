const LOGOS: Record<string, { file: string; width: number; height: number; alt?: string }> = {
  heapvue: { file: 'heapvue.png', width: 182, height: 43 },
  faydo: { file: 'faydo.svg', width: 84, height: 30 },
  'shrey-ivf': { file: 'shrey-ivf.svg', width: 1955, height: 527, alt: 'Shrey Hospital' },
  day1tech: { file: 'day1tech.png', width: 1000, height: 1000 },
  betterwaves: { file: 'betterwaves.png', width: 256, height: 256 },
}

export function CaseStudyMark({ slug, dark = false }: { slug: string; dark?: boolean }) {
  if (slug === 'napkin') {
    // napkin.ie uses a text wordmark with a period in its site header.
    return <span aria-hidden="true" className="font-display text-xl font-semibold leading-none tracking-tight sm:text-2xl">Napkin<span className={dark ? 'text-white/70' : 'text-black/60'}>.</span></span>
  }

  const mark = LOGOS[slug]
  if (!mark) return null

  const dayOne = slug === 'day1tech'
  const needsSurface = (slug === 'heapvue' && !dark) || (dark && slug !== 'heapvue')
  return (
    <span className={`inline-flex min-h-12 max-w-full items-center ${needsSurface ? (dark ? 'rounded bg-paper px-3 py-2' : 'rounded bg-night px-3 py-2') : ''}`}>
      {/* DayOne's square PNG has transparent padding around its wide wordmark. */}
      <span className={dayOne ? 'relative block aspect-[707/121] w-24 overflow-hidden sm:w-32' : 'contents'}>
        <img
          src={`/images/case-studies/logos/${mark.file}`}
          alt={mark.alt ?? ''}
          width={mark.width}
          height={mark.height}
          loading="lazy"
          decoding="async"
          className={`grayscale ${dayOne
            ? 'absolute -left-[21.21%] -top-[352.06%] h-auto w-[141.44%] max-w-none'
            : 'h-auto max-h-9 w-auto max-w-[5.5rem] object-contain sm:max-w-[8rem]'}`}
        />
      </span>
    </span>
  )
}
