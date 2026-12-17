import { useEffect, useRef, useState } from 'react'

const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

/**
 * Follow the pointer with an eased transform. The rAF loop only runs while the
 * element is still catching up, so nothing ticks when the mouse is idle.
 */
function useFollow(ref: React.RefObject<HTMLElement | null>, ease: number, onTarget?: (t: EventTarget | null) => void) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let x = -1000,
      y = -1000,
      cx = -1000,
      cy = -1000,
      raf = 0
    const tick = () => {
      cx += (x - cx) * ease
      cy += (y - cy) * ease
      el.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.3 ? requestAnimationFrame(tick) : 0
    }
    const onMove = (e: PointerEvent) => {
      if (cx === -1000) {
        cx = e.clientX
        cy = e.clientY
      }
      x = e.clientX
      y = e.clientY
      onTarget?.(e.target)
      if (!raf) raf = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [ref, ease, onTarget])
}

/** Fixed background: drifting colour glows, faint dot grid and a soft cursor glow */
export function AmbientBackground() {
  const spot = useRef<HTMLDivElement>(null)
  const [fine] = useState(finePointer)
  useFollow(spot, 0.12)
  return (
    <div className="bg-ambient" aria-hidden="true">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="grid-faint" />
      {fine && <div ref={spot} className="spot" />}
      <div className="vignette" />
    </div>
  )
}

const hoverState = (el: HTMLElement) => (t: EventTarget | null) => {
  const n = t as Element | null
  el.classList.toggle('is-hover', !!n?.closest?.('a, button, [role="button"], input, [data-cursor="hover"]'))
  el.classList.toggle('is-hidden', !!n?.closest?.('canvas, [data-cursor="hide"]'))
}

/** Trailing ring cursor (fine pointers only). The native cursor stays visible. */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled] = useState(finePointer)
  const [onTarget, setOnTarget] = useState<((t: EventTarget | null) => void) | undefined>()
  useEffect(() => {
    if (!enabled || !ref.current) return
    const el = ref.current
    setOnTarget(() => hoverState(el))
    const onLeave = () => el.classList.add('is-hidden')
    document.addEventListener('pointerleave', onLeave)
    return () => document.removeEventListener('pointerleave', onLeave)
  }, [enabled])
  useFollow(ref, 0.22, onTarget)
  if (!enabled) return null
  return <div ref={ref} className="cursor-ring" aria-hidden="true" />
}
