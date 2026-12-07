import { useEffect, type RefObject } from 'react'
import { prefersReducedMotion, useReducedMotion } from './reducedMotion'

/* Interaction feel helpers, ported from the lokesh profile in the
   cinematic-motion-design skill. Values come from the CSS tokens in
   styles.css, so a token change retunes these too. */

/** Curves for motion/react, matching the CSS tokens. */
export const EASE = {
  settle: [0.22, 1, 0.36, 1],
  draw: [0.16, 1, 0.3, 1],
  sheet: [0.32, 0.72, 0, 1],
  standard: [0.4, 0, 0.2, 1],
} as const


function token(el: Element, name: string) {
  return getComputedStyle(el).getPropertyValue(name).trim()
}
function ms(el: Element, name: string, fallback: number) {
  const v = token(el, name)
  const n = parseFloat(v)
  if (!Number.isFinite(n)) return fallback
  return v.endsWith('ms') ? n : v.endsWith('s') ? n * 1000 : n
}
function px(el: Element, name: string, fallback: number) {
  const n = parseFloat(token(el, name))
  return Number.isFinite(n) ? n : fallback
}

/**
 * Cursor light. Any `.cursor-light` surface gets a soft brass glow that
 * follows the pointer (styles.css). One delegated listener serves the whole
 * site; it writes two CSS variables per frame at most. Off for touch and for
 * reduced motion.
 */
export function useCursorLights() {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced || prefersReducedMotion()) return
    let frame = 0
    let target: HTMLElement | null = null
    let x = 0
    let y = 0

    const paint = () => {
      frame = 0
      if (!target) return
      const r = target.getBoundingClientRect()
      target.style.setProperty('--mx', `${x - r.left}px`)
      target.style.setProperty('--my', `${y - r.top}px`)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const el =
        e.target instanceof Element ? e.target.closest<HTMLElement>('.cursor-light') : null
      if (el !== target) {
        if (target) target.dataset.lit = 'false'
        target = el
        if (target) target.dataset.lit = 'true'
      }
      if (!target) return
      x = e.clientX
      y = e.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }
    const leaveDoc = () => {
      if (target) target.dataset.lit = 'false'
      target = null
    }
    document.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('pointerleave', leaveDoc)
    return () => {
      cancelAnimationFrame(frame)
      leaveDoc()
      document.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', leaveDoc)
    }
  }, [reduced])
}

/**
 * Pointer-origin hover. Each `.feel-row` inside `ref` needs a
 * `<span aria-hidden className="feel-fill" />` as a direct child. On hover the
 * fill opens from a sliver under the cursor to the whole row; on leave it
 * fades out where it is and never shrinks back. Touch input is ignored.
 */
export function usePointerHover(
  ref: RefObject<HTMLElement | null>,
  selector = '.feel-row',
) {
  const reduced = useReducedMotion()
  useEffect(() => {
    const root = ref.current
    if (!root || typeof root.animate !== 'function') return

    const rowOf = (t: EventTarget | null) =>
      t instanceof Element ? t.closest<HTMLElement>(selector) : null
    const fillOf = (row: Element) =>
      row.querySelector<HTMLElement>(':scope > .feel-fill')
    const opacityOf = (f: HTMLElement) => parseFloat(getComputedStyle(f).opacity) || 0
    const stop = (f: HTMLElement) => f.getAnimations().forEach((a) => a.cancel())

    const enter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const row = rowOf(e.target)
      if (!row || !root.contains(row)) return
      if (e.relatedTarget instanceof Node && row.contains(e.relatedTarget)) return
      const f = fillOf(row)
      if (!f) return

      const o = opacityOf(f)
      const r = parseFloat(getComputedStyle(row).borderTopLeftRadius) || 8
      const full = `inset(0px 0px 0px 0px round ${r}px)`
      const fadeIn = ms(root, '--dur-quick', 200)
      stop(f)

      if (prefersReducedMotion()) {
        f.style.clipPath = ''
        f.style.opacity = '1'
        return
      }
      // Still visible from a moment ago: come back, don't restart from a sliver.
      if (o > 0.05) {
        const from = f.style.clipPath || full
        f.style.clipPath = ''
        f.animate([{ clipPath: from }, { clipPath: full }], {
          duration: ms(root, '--dur-standard', 320),
          easing: token(root, '--ease-settle') || 'ease-out',
          fill: 'forwards',
        })
        f.animate([{ opacity: o }, { opacity: 1 }], {
          duration: fadeIn * (1 - o),
          fill: 'forwards',
        })
        return
      }

      const rect = row.getBoundingClientRect()
      const x = e.clientX - rect.left
      const seed = px(root, '--hover-seed', 18)
      const inset = px(root, '--hover-inset', 5)
      const left = Math.max(0, x - seed / 2)
      const right = Math.max(0, rect.width - x - seed / 2)
      f.style.clipPath = ''
      f.animate(
        [
          { clipPath: `inset(${inset}px ${right}px ${inset}px ${left}px round ${r}px)` },
          { clipPath: full },
        ],
        {
          duration: ms(root, '--hover-grow', 500),
          easing: token(root, '--ease-sheet') || 'ease-out',
          fill: 'forwards',
        },
      )
      f.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: fadeIn,
        easing: 'linear',
        fill: 'forwards',
      })
    }

    const leave = (e: PointerEvent) => {
      const row = rowOf(e.target)
      if (!row || !root.contains(row)) return
      if (e.relatedTarget instanceof Node && row.contains(e.relatedTarget)) return
      const f = fillOf(row)
      if (!f) return
      const o = opacityOf(f)
      const clip = getComputedStyle(f).clipPath
      stop(f)
      if (prefersReducedMotion()) {
        f.style.clipPath = ''
        f.style.opacity = ''
        return
      }
      // Freeze the shape where it is, then fade.
      f.style.clipPath = clip === 'none' ? '' : clip
      const a = f.animate([{ opacity: o }, { opacity: 0 }], {
        duration: ms(root, '--dur-exit-standard', 220) * o,
        easing: token(root, '--ease-standard') || 'ease',
        fill: 'forwards',
      })
      a.onfinish = () => {
        a.cancel()
        f.style.clipPath = ''
      }
    }

    root.addEventListener('pointerover', enter)
    root.addEventListener('pointerout', leave)
    return () => {
      root.removeEventListener('pointerover', enter)
      root.removeEventListener('pointerout', leave)
      root.querySelectorAll<HTMLElement>(`${selector} > .feel-fill`).forEach((fill) => {
        stop(fill)
        fill.style.clipPath = ''
        fill.style.opacity = ''
      })
    }
  }, [ref, selector, reduced])
}
