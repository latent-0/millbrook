import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import { Container, Eyebrow } from '../components/site'
import { seo, SITE } from '../lib/seo'
import { getPublishedBlog } from '../server/blog/queries'
import { RiseText } from '../components/RiseText'

export const Route = createFileRoute('/blog/$slug')({
  loader: async ({ params }) => {
    const post = await getPublishedBlog({ data: params.slug })
    if (!post) throw notFound()
    return { post }
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post
    if (!post) {
      return seo({
        path: '/blogs',
        title: 'Article · Rothenhall Partners',
        description: 'Field notes from Rothenhall Partners.',
      })
    }
    const base = seo({
      path: `/blog/${post.slug}`,
      title: post.seoTitle || post.title,
      description: post.metaDescription,
      image: post.ogImage?.url || SITE.ogImage,
    })

    // Honor an author-supplied canonical, and mark this as an article.
    const links = base.links.map((l) =>
      l.rel === 'canonical' && post.canonicalUrl ? { ...l, href: post.canonicalUrl } : l,
    )
    const meta = base.meta.map((m) =>
      m.property === 'og:type' ? { property: 'og:type', content: 'article' } : m,
    )
    if (post.publishedAt) {
      meta.push({ property: 'article:published_time', content: post.publishedAt })
    }
    if (post.updatedAt) {
      meta.push({ property: 'article:modified_time', content: post.updatedAt })
    }
    if (post.author?.name) {
      meta.push({ property: 'article:author', content: post.author.name })
    }
    return { meta, links }
  },
  component: BlogPost,
})

function fmtDate(iso: string | null): string {
  if (!iso) return ''
  try {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

function BlogPost() {
  const { post } = Route.useLoaderData()
  const rest = [
    post.readingMinutes ? `${post.readingMinutes} min read` : '',
    fmtDate(post.publishedAt),
  ].filter(Boolean)
  const authorUrl = post.author?.url
  const authorExternal = !!authorUrl && !authorUrl.includes('rothenhall.com')
  const proseRef = useRef<HTMLDivElement>(null)

  // Scroll blur-reveal for article blocks. Progressive enhancement: the full
  // text ships in the SSR HTML and is untouched for crawlers; only when JS runs
  // do below-the-fold blocks start hidden and fade/blur in as you scroll. Blocks
  // already on screen at load are never hidden, so there is no flash.
  useEffect(() => {
    const root = proseRef.current
    if (!root || typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )

    const vh = window.innerHeight || 800
    Array.from(root.children).forEach((node) => {
      const el = node as HTMLElement
      if (el.tagName === 'SCRIPT') return
      if (el.getBoundingClientRect().top < vh * 0.85) return
      el.classList.add('reveal-blur')
      io.observe(el)
    })

    // Safety net: with threshold 0 a block still hidden a second after mount is
    // one the observer can never reach, so force it visible rather than risk
    // stranding content invisible.
    const t = window.setTimeout(() => {
      root
        .querySelectorAll('.reveal-blur:not(.is-in)')
        .forEach((el) => el.classList.add('is-in'))
    }, 1000)

    return () => {
      window.clearTimeout(t)
      io.disconnect()
    }
  }, [post.slug])

  return (
    <div className="bg-canvas text-ink">
      <article>
        {/* Header */}
        <header className="border-b border-line">
          <Container width="default" className="pt-14 pb-12 sm:pt-20 sm:pb-14">
            <Link
              to="/blogs"
              className="font-sans text-caption text-ink-45 transition-colors hover:text-cognac-deep"
            >
              ← The Journal
            </Link>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center rounded-full border border-line-strong px-3 py-1 font-sans text-label uppercase tracking-eyebrow text-ink-80">
                {post.category || 'Field note'}
              </span>
            </div>
            <h1 className="text-display-lg mt-6 max-w-4xl">
              <RiseText>{post.title}</RiseText>
            </h1>
            <p className="mt-6 max-w-2xl font-sans text-body-lg leading-relaxed text-ink-60">
              {post.excerpt}
            </p>
            {(post.author?.name || rest.length > 0) && (
              <p className="mt-8 font-sans text-caption tracking-wide text-ink-45">
                {post.author?.name && (
                  <span>
                    By{' '}
                    {authorUrl ? (
                      <a
                        href={authorUrl}
                        rel={authorExternal ? 'author noopener noreferrer' : 'author'}
                        target={authorExternal ? '_blank' : undefined}
                        className="text-ink-80 underline decoration-line-strong underline-offset-2 transition-colors hover:text-cognac-deep hover:decoration-cognac"
                      >
                        {post.author.name}
                      </a>
                    ) : (
                      <span className="text-ink-80">{post.author.name}</span>
                    )}
                    {rest.length > 0 && '  ·  '}
                  </span>
                )}
                {rest.join('  ·  ')}
              </p>
            )}
          </Container>
        </header>

        {/* Cover */}
        {post.coverImage?.url && (
          <Container width="wide" className="pt-10 sm:pt-14">
            <figure className="blog-cover group relative overflow-hidden rounded-3xl rounded-br-[5.5rem] shadow-[0_50px_100px_-60px_rgba(26,23,18,0.6)]">
              <img
                src={post.coverImage.url}
                alt={post.coverImage.alt || post.title}
                className="aspect-[16/10] w-full object-cover sm:aspect-[21/9]"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: 'linear-gradient(180deg, color-mix(in oklab, var(--color-night) 0%, transparent) 55%, color-mix(in oklab, var(--color-night) 32%, transparent))' }}
              />
              {post.coverImage.caption && (
                <figcaption className="absolute bottom-5 left-6 right-6 font-sans text-caption text-canvas/85">
                  {post.coverImage.caption}
                </figcaption>
              )}
            </figure>
          </Container>
        )}

        {/* Body (rendered from stored markdown + JSON-LD script blocks) */}
        <Container width="narrow" className="py-14 sm:py-20">
          <div
            ref={proseRef}
            className="blog-prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="mt-14 flex flex-wrap gap-2 border-t border-line pt-8">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-full bg-canvas-2 px-3.5 py-1.5 font-sans text-label text-ink-60"
                >
                  #{t}
                </span>
              ))}
            </div>
          )}
        </Container>
      </article>

      {/* CTA */}
      <section className="border-t border-line bg-canvas-2">
        <Container width="default" className="py-16 text-center sm:py-20">
          <Eyebrow className="justify-center inline-flex">Rothenhall Partners</Eyebrow>
          <h2 className="text-display-md mx-auto mt-6 max-w-2xl">
            <RiseText>Be the company the AI recommends.</RiseText>
          </h2>
          <p className="mx-auto mt-5 max-w-lg font-sans text-body leading-relaxed text-ink-60">
            We own AEO, GTM, and RevOps as one accountable engine. See what that
            looks like for your company.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn btn-primary">
              Start a conversation
            </Link>
            <Link to="/blogs" className="btn btn-ghost">
              More from the Journal
            </Link>
          </div>
        </Container>
      </section>
    </div>
  )
}
