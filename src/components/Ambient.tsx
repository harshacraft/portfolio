import { useEffect, useRef, useState } from 'react'

/** Fixed background: drifting colour glows + a dot grid lit by a cursor spotlight */
export function AmbientBackground() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--mx', `${e.clientX}px`)
        el.style.setProperty('--my', `${e.clientY}px`)
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div ref={ref} className="bg-ambient" aria-hidden="true">
      <div className="blob blob-a" />
      <div className="blob blob-b" />
      <div className="grid-faint" />
      <div className="grid" />
      <div className="vignette" />
    </div>
  )
}

/** Trailing ring cursor (desktop / fine pointers only). Native cursor stays visible. */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null)
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches,
  )
  useEffect(() => {
    if (!enabled) return
    const el = ref.current!
    let x = -100,
      y = -100,
      cx = -100,
      cy = -100,
      raf = 0
    const tick = () => {
      cx += (x - cx) * 0.2
      cy += (y - cy) * 0.2
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      const t = e.target as Element | null
      const hot = t?.closest?.('a, button, [role="button"], input, [data-cursor="hover"]')
      const off = t?.closest?.('canvas, [data-cursor="hide"]')
      el.classList.toggle('is-hover', !!hot)
      el.classList.toggle('is-hidden', !!off)
    }
    const onLeave = () => el.classList.add('is-hidden')
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [enabled])
  if (!enabled) return null
  return <div ref={ref} className="cursor-ring" aria-hidden="true" />
}
