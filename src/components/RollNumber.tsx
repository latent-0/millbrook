import { animate, useInView } from 'motion/react'
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { EASE } from '../lib/feel'
import { prefersReducedMotion, useReducedMotion } from '../lib/reducedMotion'

/* A figure that counts up once when it scrolls into view (cinematic-motion-
   design A3). Works on formatted strings: '900K–1.4M', '1,000–1,600', '22–34%'.
   Each number counts in its own slot: the slot holds the final number in
   transparent ink, so the width and the line breaks are exactly those of the
   finished figure, and the counting digits sit on top, right-aligned like an
   odometer. Units and separators never move. The real text is always in the
   DOM, so crawlers, screen readers and reduced motion get the final figure. */

const NUM = /\d[\d,]*(?:\.\d+)?/g
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

type Part = { num: boolean; text: string }

function parts(value: string): Part[] {
  const out: Part[] = []
  let last = 0
  for (const m of value.matchAll(NUM)) {
    if (m.index! > last) out.push({ num: false, text: value.slice(last, m.index) })
    out.push({ num: true, text: m[0] })
    last = m.index! + m[0].length
  }
  if (last < value.length) out.push({ num: false, text: value.slice(last) })
  return out
}

function at(text: string, p: number) {
  const decimals = text.includes('.') ? text.split('.')[1].length : 0
  return (parseFloat(text.replace(/,/g, '')) * p).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: text.includes(','),
  })
}

export function RollNumber({ value, duration = 1.6 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduced = useReducedMotion()
  // null: settled (plain text). A number: progress of the count, 0 to 1.
  const [p, setP] = useState<number | null>(null)
  const armed = useRef(false)

  // Arm only when the figure starts below the fold, so a figure already on
  // screen at load never blinks to zero.
  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    if (el.getBoundingClientRect().top > window.innerHeight * 0.9) {
      armed.current = true
      setP(0)
    }
  }, [value])

  useEffect(() => {
    if (reduced) {
      armed.current = false
      setP(null)
      return
    }
    if (!inView || !armed.current) return
    armed.current = false
    const controls = animate(0, 1, {
      duration,
      ease: EASE.draw as unknown as [number, number, number, number],
      onUpdate: setP,
      onComplete: () => setP(null),
    })
    return () => controls.stop()
  }, [inView, duration, reduced])

  return (
    <span ref={ref} className="tabular-nums">
      {reduced || p === null
        ? value
        : parts(value).map((part, i) =>
            part.num ? (
              <span key={i} className="relative inline-block">
                <span style={{ color: 'transparent' }}>{part.text}</span>
                <span aria-hidden className="absolute inset-y-0 right-0">
                  {at(part.text, p)}
                </span>
              </span>
            ) : (
              <Fragment key={i}>{part.text}</Fragment>
            ),
          )}
    </span>
  )
}
