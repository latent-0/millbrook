import { useEffect, useRef, useState } from 'react'

/* The observatory dial: an engraved 0–100 scale, read like a precision
   instrument. Give it a `value` (a needle and an arc up to it) or a `range`
   (a brass band between two readings). It draws itself in once when it
   comes into view (styles.css, "Instrument dial"); without JS, or with
   reduced motion, it is simply drawn. Decorative: the figure it illustrates
   is always printed beside it, so the SVG is aria-hidden. */

const START = 135 // degrees, 0 at 3 o'clock, clockwise
const SWEEP = 270

function polar(cx: number, cy: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const
}
function arc(cx: number, cy: number, r: number, from: number, to: number) {
  const a0 = START + (SWEEP * from) / 100
  const a1 = START + (SWEEP * to) / 100
  const [x0, y0] = polar(cx, cy, r, a0)
  const [x1, y1] = polar(cx, cy, r, a1)
  const large = a1 - a0 > 180 ? 1 : 0
  return `M ${x0.toFixed(2)} ${y0.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}

export function InstrumentDial({
  value,
  range,
  size = 120,
  tone = 'light',
}: {
  value?: number
  range?: [number, number]
  size?: number
  tone?: 'light' | 'dark'
}) {
  const ref = useRef<SVGSVGElement | null>(null)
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
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const c = 100
  const rTicks = 86
  const rArc = 72
  const from = range ? range[0] : 0
  const to = range ? range[1] : (value ?? 0)
  const needle = value != null ? START + (SWEEP * value) / 100 : null

  const ticks = Array.from({ length: 51 }, (_, i) => {
    const v = i * 2
    const major = v % 10 === 0
    const a = START + (SWEEP * v) / 100
    const [x0, y0] = polar(c, c, rTicks, a)
    const [x1, y1] = polar(c, c, rTicks - (major ? 9 : 4), a)
    return { x0, y0, x1, y1, major, v }
  })

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={`dial dial-${tone} ${shown ? 'is-in' : ''}`}
    >
      {ticks.map((t) => (
        <line
          key={t.v}
          x1={t.x0}
          y1={t.y0}
          x2={t.x1}
          y2={t.y1}
          className={t.major ? 'dial-tick-major' : 'dial-tick'}
        />
      ))}
      {/* Numerals hold a true 11px; below 120px there is no room for them. */}
      {size >= 120 &&
        [0, 50, 100].map((v) => {
          const [x, y] = polar(c, c, rTicks - 22, START + (SWEEP * v) / 100)
          return (
            <text
              key={v}
              x={x}
              y={y}
              className="dial-num"
              style={{ fontSize: (11 * 200) / size }}
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {v}
            </text>
          )
        })}
      <path d={arc(c, c, rArc, 0, 100)} className="dial-track" />
      {to > from && (
        <path d={arc(c, c, rArc, from, to)} pathLength={1} className="dial-arc" />
      )}
      {needle != null && (
        <g className="dial-needle" style={{ '--a': `${needle}deg` } as React.CSSProperties}>
          <line x1={c} y1={c} x2={c + rArc + 6} y2={c} />
        </g>
      )}
      <circle cx={c} cy={c} r={4} className="dial-pivot" />
    </svg>
  )
}
