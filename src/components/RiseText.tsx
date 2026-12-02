import {
  Children,
  cloneElement,
  isValidElement,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react'

/* Display headings rise word by word out of their own masks as they come
   into view (cinematic-motion-design, A1 "rise": the default premium reveal).
   The words stay real text in the server HTML: the hidden state is scoped to
   html.js, so crawlers, no-JS readers and reduced motion all get the plain,
   finished heading. Styles live in styles.css under "Headline rise". */

const MAX_STAGGERED = 14 // later words share the last delay, so long titles never drag

export function RiseText({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement | null>(null)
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
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const counter = { i: 0 }
  return (
    <span ref={ref} className={`rise ${shown ? 'is-in' : ''}`}>
      {split(children, counter)}
    </span>
  )
}

function split(node: ReactNode, counter: { i: number }): ReactNode {
  return Children.map(node, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      // Keep the spaces as plain text between word masks so wrapping and
      // copy-paste behave exactly like the unsplit heading.
      return String(child)
        .split(/(\s+)/)
        .map((part, k) => {
          if (!part) return null
          if (/^\s+$/.test(part)) return part
          const i = Math.min(counter.i++, MAX_STAGGERED)
          return (
            <span key={k} className="rw">
              <span className="rw-i" style={{ '--i': i } as React.CSSProperties}>
                {part}
              </span>
            </span>
          )
        })
    }
    if (isValidElement(child)) {
      const el = child as ReactElement<{ children?: ReactNode }>
      if (el.props.children == null) return el // <br /> and friends
      return cloneElement(el, undefined, split(el.props.children, counter))
    }
    return child
  })
}
