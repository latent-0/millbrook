/* One question and answer as a native disclosure. The answer stays in the
   HTML when closed (crawlers and find-in-page still reach it, and the
   FAQPage structured data is unchanged); it opens on the draw curve and
   closes faster (styles.css, "FAQ disclosure"). */
export function FaqItem({
  q,
  a,
  open = false,
  pad = 'py-7',
}: {
  q: string
  a: string
  open?: boolean
  pad?: string
}) {
  return (
    <details className="faq-item" open={open}>
      <summary className={`flex items-start justify-between gap-6 ${pad}`}>
        <h3 className="font-display text-ink" style={{ fontSize: 'var(--text-title)' }}>
          {q}
        </h3>
        <span aria-hidden className="faq-icon" />
      </summary>
      <p className="faq-a -mt-3 pb-7 pr-12 font-sans text-body leading-relaxed text-ink-60">
        {a}
      </p>
    </details>
  )
}
