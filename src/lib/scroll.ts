import Lenis from 'lenis'

let lenis: Lenis | null = null

export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  // lerp-based easing: glides like duration-based scrolling but tracks the wheel without lag
  lenis = new Lenis({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1, touchMultiplier: 1.4 })
  let raf = 0
  const loop = (t: number) => {
    lenis?.raf(t)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis)
    lenis.scrollTo(el, {
      offset: id === 'home' ? 0 : -72,
      duration: 1.4,
      easing: t => 1 - Math.pow(1 - t, 4), // ease-out quart
    })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

/** pause page scrolling while a modal is open */
export function lockScroll(locked: boolean) {
  if (lenis) {
    if (locked) lenis.stop()
    else lenis.start()
  }
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}
