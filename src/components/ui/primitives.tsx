import { useRef, type ReactNode, type PointerEvent as RPointerEvent } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react'
import { HugeiconsIcon } from '@hugeicons/react'
import Text3DFlip from '@/components/ui/text-3d-flip'
import { cn } from '@/lib/utils'

/** Fade + rise into view once */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 28,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      // opacity + transform only: both run on the compositor, no repaint
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

/** Element that leans toward the cursor */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  const onMove = (e: RPointerEvent) => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current!.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className={cn('inline-block', className)}
    >
      {children}
    </motion.div>
  )
}

/** Section eyebrow + flipping heading */
export function SectionHeading({
  index,
  eyebrow,
  title,
  className,
}: {
  index: string
  eyebrow: string
  title: string
  className?: string
}) {
  return (
    <Reveal className={cn('mb-12 md:mb-16', className)}>
      <p className="mb-4 font-mono text-xs tracking-[0.2em] text-accent-soft uppercase">
        <span className="text-muted">{index} /</span> {eyebrow}
      </p>
      <Text3DFlip
        as="h2"
        className="font-display text-4xl font-bold tracking-tight text-ink md:text-6xl"
        textClassName="text-ink"
        flipTextClassName="text-accent-soft"
        rotateDirection="top"
        staggerDuration={0.03}
      >
        {title}
      </Text3DFlip>
    </Reveal>
  )
}

type IconSvg = Parameters<typeof HugeiconsIcon>[0]['icon']

export function Icon({ icon, size = 18, className }: { icon: IconSvg; size?: number; className?: string }) {
  return <HugeiconsIcon icon={icon} size={size} strokeWidth={1.8} className={className} />
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted',
        className,
      )}
    >
      {children}
    </span>
  )
}

/**
 * Card that tilts in 3D toward the cursor with a spotlight.
 * Everything animates through transforms/opacity (motion values), so moving the
 * mouse never repaints the card. Rect is cached on enter instead of read per move.
 */
export function TiltCard({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const rect = useRef<DOMRect | null>(null)
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(0)
  const gy = useMotionValue(0)
  const glow = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 160, damping: 20 })
  const sry = useSpring(ry, { stiffness: 160, damping: 20 })
  const sglow = useSpring(glow, { stiffness: 200, damping: 30 })
  const reduce = useReducedMotion()
  const onEnter = () => {
    rect.current = ref.current!.getBoundingClientRect()
    glow.set(1)
  }
  const onMove = (e: RPointerEvent) => {
    const r = rect.current ?? (rect.current = ref.current!.getBoundingClientRect())
    const lx = e.clientX - r.left
    const ly = e.clientY - r.top
    gx.set(lx - 190)
    gy.set(ly - 190)
    if (reduce || e.pointerType !== 'mouse') return
    ry.set((lx / r.width - 0.5) * max * 2)
    rx.set(-(ly / r.height - 0.5) * max * 2)
  }
  const reset = () => {
    rect.current = null
    rx.set(0)
    ry.set(0)
    glow.set(0)
  }
  return (
    <div style={{ perspective: 1200 }}>
      <motion.div
        ref={ref}
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX: srx, rotateY: sry, transformStyle: 'preserve-3d' }}
        className={cn('relative isolate', className)}
      >
        {children}
        {/* glow is clipped by its own wrapper; overflow-hidden on the card would flatten the 3D tilt */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
          <motion.div
            className="absolute top-0 left-0 h-[380px] w-[380px] rounded-full"
            style={{
              x: gx,
              y: gy,
              opacity: sglow,
              background: 'radial-gradient(circle, rgb(139 92 246 / 0.18), transparent 65%)',
            }}
          />
        </div>
      </motion.div>
    </div>
  )
}
