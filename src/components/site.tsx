import { Link, useLocation } from '@tanstack/react-router'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Glyph } from './ProductVisuals'
import { PRODUCTS } from '../lib/products'
import { usePointerHover } from '../lib/feel'

/** Stagger index for .stagger-item (see styles.css). */
const at = (i: number) => ({ '--i': i }) as CSSProperties

/* ------------------------------------------------------------------ */
/*  Layout primitives                                                  */
/* ------------------------------------------------------------------ */

export function Container({
  children,
  className = '',
  width = 'default',
}: {
  children: ReactNode
  className?: string
  width?: 'default' | 'narrow' | 'wide'
}) {
  const max =
    width === 'narrow'
      ? 'max-w-3xl'
      : width === 'wide'
        ? 'max-w-[88rem]'
        : 'max-w-[76rem]'
  return (
    <div className={`mx-auto w-full ${max} px-6 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  )
}

export function Eyebrow({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <p className={`eyebrow ${className}`}>{children}</p>
}

/* Fades child in on first scroll into view. Text is always in the DOM. */
export function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: any
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (
      typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true)
            io.disconnect()
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as any}
      className={`reveal ${shown ? 'is-in' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

/* ------------------------------------------------------------------ */
/*  Wordmark                                                           */
/* ------------------------------------------------------------------ */

export function Wordmark({
  tone = 'ink',
  className = '',
}: {
  tone?: 'ink' | 'light'
  className?: string
}) {
  return (
    <img
      src="/brand/wordmark.png"
      alt="Rothenhall Partners"
      width={1029}
      height={180}
      className={`block w-auto ${className}`}
      style={{
        height: '1.7rem',
        filter: tone === 'light' ? 'brightness(0) invert(1)' : 'none',
      }}
    />
  )
}

/* ------------------------------------------------------------------ */
/*  Header                                                             */
/* ------------------------------------------------------------------ */

/* The firm leads; our own products sit last, behind the Products menu. */
const NAV = [
  { to: '/cores', label: 'Cores' },
  { to: '/about', label: 'The Firm' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/research', label: 'Research' },
  { to: '/blogs', label: 'Journal' },
  { to: '/founders-circle', label: 'Community' },
  { to: '/cailyx', label: 'Products' },
] as const

/* Footer groups. Three short labelled columns rather than one long list, and
   no route appears twice. Every page route stays reachable here (redirect-only
   routes such as /services, /pricing and /engage are left out). */
const FOOTER_LINKS = {
  product: [
    { to: '/products', label: 'Products' },
    { to: '/cailyx', label: 'Cailyx' },
    { to: '/motion', label: 'Motion' },
    { to: '/ai-visibility-score', label: 'AI Visibility Score' },
  ],
  firm: [
    { to: '/cores', label: 'The Cores' },
    { to: '/about', label: 'About' },
    { to: '/case-studies', label: 'Case Studies' },
    { to: '/research', label: 'Research' },
    { to: '/founders-circle', label: 'Founders Circle' },
    { to: '/careers', label: 'Careers' },
    { to: '/scouts', label: 'Campus Scouts' },
    { to: '/contact', label: 'Contact' },
  ],
  learn: [
    { to: '/blogs', label: 'Journal' },
    { to: '/faq', label: 'FAQ' },
    { to: '/aeo-vs-seo', label: 'AEO vs SEO' },
    { to: '/how-to-show-up-in-chatgpt', label: 'Show up in ChatGPT' },
  ],
} as const


/* ------------------------------------------------------------------ */
/*  Products menu                                                      */
/* ------------------------------------------------------------------ */

const PRODUCT_PATHS = ['/products', '/cailyx', '/motion', '/tools', '/openkit', '/things']

type Product = (typeof PRODUCTS)[number]

/** Small status badge. The wording comes from lib/products.ts so every place
    that shows a product says the same thing about it. */
export function StatusBadge({ p, dark = false }: { p: Product; dark?: boolean }) {
  const tone =
    p.state === 'live'
      ? dark
        ? 'border-brass-soft/50 text-brass-soft'
        : 'border-brass/50 text-brass-deep'
      : p.state === 'soon'
        ? dark
          ? 'border-cognac-soft/50 text-cognac-soft'
          : 'border-cognac/40 text-cognac'
        : dark
          ? 'border-canvas/25 text-canvas/70'
          : 'border-line-strong text-ink-60'
  // Tools carry no badge: only the platform products show a status.
  if (!p.status) return null
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-sans text-micro tracking-wide ${tone}`}>
      {p.status}
    </span>
  )
}

function PlatformCard({ p, onGo }: { p: Product; onGo: () => void }) {
  return (
    <Link
      to={p.to as '/cailyx' | '/motion'}
      onClick={onGo}
      className="group/card flex h-full flex-col rounded-xl border border-night-line bg-night p-5 text-canvas transition-all duration-300 motion-safe:hover:-translate-y-0.5 hover:border-brass-soft/70 hover:shadow-[0_18px_40px_-18px_rgba(26,23,18,0.6)] focus-visible:outline-brass-soft"
    >
      <span className="flex items-start justify-between gap-3">
        <Glyph k={p.key} size={44} />
        <StatusBadge p={p} dark />
      </span>
      <span className="mt-5 block font-display text-title leading-none text-canvas">{p.name}</span>
      <span className="mt-2 block font-sans text-caption leading-snug text-canvas/65">{p.line}</span>
      <ul className="mt-4 space-y-1.5">
        {p.facts.map((f) => (
          <li key={f} className="flex gap-2 font-sans text-label leading-snug text-canvas/70">
            <span aria-hidden className="mt-[0.45rem] h-1 w-1 flex-none rotate-45 bg-brass-soft" />
            {f}
          </li>
        ))}
      </ul>
      <span className="mt-auto flex items-center gap-2 pt-5 font-sans text-label text-brass-soft">
        {p.key === 'cailyx' ? 'About Cailyx' : 'Join the early access list'}
        <span aria-hidden className="transition-transform duration-200 group-hover/card:translate-x-0.5">→</span>
      </span>
    </Link>
  )
}

function ProductsMenu({ light, pathname }: { light: boolean; pathname: string }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef<HTMLDivElement | null>(null)
  const toolList = useRef<HTMLUListElement | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const active = PRODUCT_PATHS.some((p) => pathname.startsWith(p))
  usePointerHover(toolList)

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onDown = (e: MouseEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onDown)
    }
  }, [open])

  // Hover waits a short intent beat so a pointer passing over the label on its
  // way elsewhere doesn't flash the panel; focus opens at once. Leaving keeps
  // the panel for a grace period so a diagonal move onto it doesn't close it.
  const INTENT_MS = 40
  const GRACE_MS = 180
  const enter = () => {
    window.clearTimeout(timer.current)
    if (open) return
    timer.current = window.setTimeout(() => setOpen(true), INTENT_MS)
  }
  const focusIn = () => {
    window.clearTimeout(timer.current)
    setOpen(true)
  }
  const leave = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setOpen(false), GRACE_MS)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const platform = PRODUCTS.filter((p) => p.group === 'platform')
  const tools = PRODUCTS.filter((p) => p.group === 'tool')
  const close = () => setOpen(false)

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={enter}
      onMouseLeave={leave}
      onFocusCapture={focusIn}
      onBlurCapture={(e) => {
        if (wrap.current && !wrap.current.contains(e.relatedTarget as Node)) leave()
      }}
    >
      {/* The label is a real link to the hub page, so crawlers and keyboard
          users reach /products without opening the menu. */}
      <Link
        to="/products"
        aria-expanded={open}
        aria-haspopup="true"
        className={`relative flex items-center gap-1.5 font-sans text-label tracking-wide transition-colors ${
          light ? 'text-canvas/80 hover:text-canvas' : 'text-ink-80 hover:text-ink'
        }`}
      >
        Products
        <svg aria-hidden width="9" height="9" viewBox="0 0 10 10" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span aria-hidden className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-brass transition-transform duration-300 ${active ? 'scale-x-100' : 'scale-x-0'}`} />
      </Link>

      {/* The panel is always in the server-rendered HTML. It is hidden with
          `visibility`, never removed, so every link in it is crawlable. */}
      <div
        data-open={open}
        /* Products is the last nav item, so the panel opens from its right
           edge; centring it would push 46rem past the viewport. */
        className="nav-panel absolute right-0 top-full z-50 w-[46rem] pt-5"
      >
        <div className="overflow-hidden rounded-2xl border border-line bg-paper shadow-[0_34px_80px_-30px_rgba(26,23,18,0.5)]">
          <div className="grid grid-cols-12">
            <div className="col-span-8 p-4">
              <p className="px-1 pb-3 font-sans text-micro font-medium uppercase tracking-[0.18em] text-ink-45">The platform</p>
              <div className="grid grid-cols-2 gap-3">
                {platform.map((p, i) => (
                  <div key={p.key} className="stagger-item h-full" style={at(i)}>
                    <PlatformCard p={p} onGo={close} />
                  </div>
                ))}
              </div>
            </div>
            <div className="col-span-4 border-l border-line bg-canvas-2 p-4">
              <p className="px-1 pb-3 font-sans text-micro font-medium uppercase tracking-[0.18em] text-ink-45">Tools</p>
              <ul ref={toolList} className="space-y-1">
                {tools.map((p, i) => (
                  <li key={p.key} className="stagger-item" style={at(platform.length + i)}>
                    <a href={p.to} onClick={close} className="feel-row group/row flex items-start gap-3 rounded-lg px-2 py-2.5">
                      <span aria-hidden className="feel-fill" />
                      <Glyph k={p.key} size={36} />
                      <span className="min-w-0 flex-1">
                        <span className="block font-display text-title-sm leading-tight text-ink">{p.name}</span>
                        <span className="mt-0.5 block font-sans text-label leading-snug text-ink-60">{p.short}</span>
                      </span>
                      <span aria-hidden className="pt-1 text-brass opacity-0 transition-all duration-200 group-hover/row:translate-x-0.5 group-hover/row:opacity-100">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-3 px-2 font-sans text-label leading-snug text-ink-45">No account needed.</p>
            </div>
          </div>
          <div className="stagger-item flex items-center justify-between gap-4 border-t border-line bg-canvas px-5 py-3" style={at(platform.length + tools.length)}>
            <p className="font-sans text-label text-ink-60">Our team runs the platform for every client today.</p>
            <span className="flex flex-none items-center gap-5 font-sans text-label">
              <Link to="/cores" onClick={close} className="link-line text-ink-80">The Cores</Link>
              <Link to="/products" onClick={close} className="link-line text-ink-80">All products →</Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [mobileProducts, setMobileProducts] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Light nav (over a dark hero), only at the top of the home page.
  const light = pathname === '/' && !scrolled && !open
  // The bar must go opaque as soon as the copy turns dark, which includes the
  // menu-open state. Reacting to `scrolled` alone left dark bars on the dark
  // home hero whenever the menu was open at the top of the page.
  const solid = scrolled || open
  const barBg = light ? 'bg-canvas' : 'bg-ink'

  return (
    <header
      style={{ viewTransitionName: 'site-header' }}
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        solid
          ? 'bg-canvas/85 backdrop-blur-md border-b border-line'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <Container width="wide">
        <div className="flex h-[4.75rem] items-center justify-between gap-6">
          <Link to="/" aria-label="Rothenhall Partners, home" onClick={() => setOpen(false)}>
            <Wordmark tone={light ? 'light' : 'ink'} />
          </Link>

          {/* Turns on at lg, not md. At 768px the seven labels, the gaps and
              the CTA need roughly 980px of the 704px available, and flex
              items will not shrink below their own text. */}
          <nav className="hidden items-center gap-7 lg:flex">
            {NAV.map((item) =>
              item.label === 'Products' ? (
                <ProductsMenu key={item.to} light={light} pathname={pathname} />
              ) : (
              <Link
                key={item.to}
                to={item.to}
                activeProps={{ 'aria-current': 'page' }}
                activeOptions={{ exact: false }}
                className={`relative font-sans text-label tracking-wide transition-colors ${
                  light
                    ? 'text-canvas/80 hover:text-canvas'
                    : 'text-ink-80 hover:text-ink'
                }`}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {/* Active is a mark, not an opacity delta: activeProps
                        merges its class with the base one, so a colour swap
                        alone could be cancelled out by stylesheet order. */}
                    <span
                      aria-hidden
                      className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-brass transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </>
                )}
              </Link>
              ),
            )}
            <Link
              to="/contact"
              className={`btn !px-5 !py-2.5 text-label ${
                light ? 'btn-light' : 'btn-primary'
              }`}
            >
              Talk to us
            </Link>
          </nav>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-6">
              <span
                className={`absolute left-0 h-px w-6 transition-all duration-300 ${barBg} ${
                  open ? 'top-1.5 rotate-45' : 'top-0'
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-6 transition-all duration-300 ${barBg} ${
                  open ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 h-px w-6 transition-all duration-300 ${barBg} ${
                  open ? 'top-1.5 -rotate-45' : 'top-3'
                }`}
              />
            </span>
          </button>
        </div>
      </Container>

      {/* Mobile menu. A 0fr to 1fr grid row animates to intrinsic height, so
          the panel can never clip the list the way a fixed max-height did. */}
      {/* Opens on the draw curve; closes in under half the time. Its items
          follow the panel down one after another (.stagger-item). */}
      <div
        data-open={open}
        className={`mobile-nav grid bg-canvas transition-[grid-template-rows] lg:hidden ${
          open
            ? 'grid-rows-[1fr] border-t border-line duration-[550ms] ease-draw'
            : 'grid-rows-[0fr] border-t border-transparent duration-[220ms] ease-standard'
        }`}
      >
        <div className="overflow-hidden">
          <Container>
            <nav className="flex flex-col py-4">
              {NAV.map((item, i) =>
                item.label === 'Products' ? (
                  <div key={item.to} className="stagger-item py-1" style={at(i)}>
                    <button
                      type="button"
                      aria-expanded={mobileProducts}
                      onClick={() => setMobileProducts((v) => !v)}
                      className="flex w-full items-center justify-between py-2 text-left font-display text-2xl text-ink-80"
                    >
                      Products
                      <svg aria-hidden width="14" height="14" viewBox="0 0 10 10" className={`transition-transform duration-200 ${mobileProducts ? 'rotate-180' : ''}`}>
                        <path d="M1.5 3.5L5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    <div className={`grid transition-[grid-template-rows] duration-300 ${mobileProducts ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <ul className="overflow-hidden">
                        {PRODUCTS.map((p) => (
                          <li key={p.key}>
                            <a href={p.to} onClick={() => setOpen(false)} className="flex items-center gap-4 rounded-xl py-2.5">
                              <Glyph k={p.key} size={40} />
                              <span className="min-w-0 flex-1">
                                <span className="flex flex-wrap items-center gap-2 font-display text-xl text-ink">
                                  {p.name}
                                  <StatusBadge p={p} />
                                </span>
                                <span className="block font-sans text-caption text-ink-60">{p.short}</span>
                              </span>
                            </a>
                          </li>
                        ))}
                        <li>
                          <Link to="/products" onClick={() => setOpen(false)} className="block py-2.5 font-sans text-caption text-ink-80 link-line">
                            All products →
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="stagger-item font-display text-2xl py-3 text-ink-80"
                  style={at(i)}
                  activeProps={{ className: 'text-ink', 'aria-current': 'page' }}
                  activeOptions={{ exact: false }}
                >
                  {item.label}
                </Link>
                ),
              )}
              <div className="stagger-item mt-4" style={at(NAV.length)}>
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary w-full"
                >
                  Talk to us
                </Link>
              </div>
            </nav>
          </Container>
        </div>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-canvas">
      {/* Griffin watermark */}
      <img
        src="/brand/griffin.png"
        alt=""
        aria-hidden
        className="pointer-events-none absolute -right-16 bottom-0 hidden w-[32rem] select-none md:block"
        style={{ filter: 'brightness(0) invert(1)', opacity: 0.05 }}
      />
      <Container width="wide" className="relative py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.25fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <img
              src="/brand/griffin.png"
              alt=""
              aria-hidden
              className="mb-6 h-16 w-auto select-none"
              style={{ filter: 'brightness(0) invert(1)', opacity: 0.92 }}
            />
            <Wordmark tone="light" />
            <p className="mt-5 max-w-sm font-sans text-caption leading-relaxed text-canvas/60">
              An AI marketing firm. Four Cores, growth, visibility, creative
              and AI, run as one partnership for founders and the investors
              behind them.
            </p>
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Firm</p>
            <ul className="mt-5 space-y-3 font-sans text-caption text-canvas/70">
              {FOOTER_LINKS.firm.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-line">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Products</p>
            <ul className="mt-5 space-y-3 font-sans text-caption text-canvas/70">
              {FOOTER_LINKS.product.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-line">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Learn</p>
            <ul className="mt-5 space-y-3 font-sans text-caption text-canvas/70">
              {FOOTER_LINKS.learn.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="link-line">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow eyebrow-light">Enquiries</p>
            <ul className="mt-5 space-y-3 font-sans text-caption text-canvas/70">
              <li>
                <a href="mailto:office@rothenhall.com" className="link-line">
                  office@rothenhall.com
                </a>
              </li>
              <li>
                <a href="tel:+919398386765" className="link-line">
                  +91 93983 86765
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/rothenhall/"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="link-line"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
            <div className="mt-4 space-y-3">
              <address className="font-sans text-caption not-italic leading-relaxed text-canvas/50">
                <span className="block text-label uppercase tracking-[0.14em] text-canvas/55">
                  India
                </span>
                Regus, The Estate, 8th Floor
                <br />
                Dickenson Road, Bengaluru 560042
                <br />
                Karnataka, India
              </address>
              <address className="font-sans text-caption not-italic leading-relaxed text-canvas/50">
                <span className="block text-label uppercase tracking-[0.14em] text-canvas/55">
                  United Kingdom
                </span>
                Office 657, 18 Young St, Unit LGE
                <br />
                Edinburgh EH2 4JB
                <br />
                Scotland
              </address>
            </div>
            <Link to="/contact" search={{ plan: 'diagnostic' }} className="btn btn-light mt-6 !py-2.5 !px-5 text-label">
              Run the diagnostic
            </Link>
          </div>
        </div>

        <hr className="mt-14 border-0 border-t border-night-line" />
        <div className="mt-6 flex flex-col justify-between gap-3 font-sans text-label text-canvas/55 sm:flex-row">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>© {new Date().getFullYear()} Rothenhall Partners. All rights reserved.</span>
            <span>
              A venture by{' '}
              <a
                href="https://dayoneventurepartners.com"
                target="_blank"
                rel="noopener"
                className="link-line text-canvas/70 hover:text-canvas"
              >
                DayOne Venture Partners
              </a>
            </span>
            <Link to="/terms" className="link-line text-canvas/60 hover:text-canvas">
              Terms
            </Link>
          </p>
          <p className="tracking-wide">AI Marketing · SEO · GEO · Paid Media · Creative</p>
        </div>
      </Container>
    </footer>
  )
}
