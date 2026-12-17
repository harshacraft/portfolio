import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight01Icon, Download04Icon, Github01Icon, Linkedin01Icon, Mail01Icon } from '@hugeicons/core-free-icons'
import DecryptedText from '@/components/reactbits/DecryptedText/DecryptedText'
import { LayoutTextFlip } from '@/components/ui/layout-text-flip'
import { Icon, Magnetic } from '@/components/ui/primitives'
import { makeBadge } from '@/lib/badge'
import { scrollToId } from '@/lib/scroll'
import { profile } from '@/data'

const Lanyard = lazy(() => import('@/components/reactbits/Lanyard/Lanyard'))

const ease = [0.22, 1, 0.36, 1] as const

export default function Hero({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [badge, setBadge] = useState<{ front: string; back: string; strap: string } | null>(null)
  const [isMac, setIsMac] = useState(false)

  useEffect(() => {
    makeBadge().then(setBadge, () => {})
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform))
  }, [])

  return (
    <section id="home" className="relative min-h-[100svh] overflow-hidden">
      <div className="mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 items-center gap-6 px-5 pt-28 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-20">
        {/* text column */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-ink/[0.03] px-3.5 py-1.5 font-mono text-xs text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400" style={{ animation: 'pulse-dot 1.6s ease-in-out infinite' }} />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Open to internships · Chennai, India
          </motion.div>

          <h1 className="font-display text-[13vw] leading-[0.92] font-bold tracking-tight sm:text-7xl lg:text-[5.6rem]">
            <span className="block text-muted/80">
              <DecryptedText text="SK" animateOn="view" sequential speed={70} scrambleColor="#6366f1" />
            </span>
            <span className="text-gradient block" aria-label={profile.firstName}>
              <DecryptedText
                text={profile.firstName}
                animateOn="inViewHover"
                sequential
                revealDirection="start"
                speed={45}
                hoverRadius={110}
                maxIterations={8}
                scrambleColor="#c026d3"
              />
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <LayoutTextFlip text="I build" words={['web apps', 'dashboards', 'UI / UX', 'AI-powered tools']} duration={2600} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg"
          >
            Final-year <span className="text-ink">BCA Data Science</span> student. Developer, graphic designer and AI
            explorer turning ideas into fast, user-centric products. Two internships, live client websites, and a
            business I've run since 2024.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <button
                onClick={() => scrollToId('projects')}
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-bg transition hover:bg-accent-soft"
              >
                View my work
                <Icon icon={ArrowUpRight01Icon} size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-ink/[0.03] px-6 py-3 text-sm font-semibold text-ink transition hover:border-accent-soft hover:bg-accent/10"
              >
                <Icon icon={Download04Icon} size={16} />
                Resume
              </a>
            </Magnetic>
            <div className="ml-1 flex items-center gap-1">
              {[
                { href: profile.github, icon: Github01Icon, label: 'GitHub' },
                { href: profile.linkedin, icon: Linkedin01Icon, label: 'LinkedIn' },
                { href: `mailto:${profile.email}`, icon: Mail01Icon, label: 'Email' },
              ].map(s => (
                <Magnetic key={s.label} strength={0.5}>
                  <a
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    aria-label={s.label}
                    className="grid h-11 w-11 place-items-center rounded-full text-muted transition hover:bg-ink/5 hover:text-ink"
                  >
                    <Icon icon={s.icon} size={20} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            onClick={onOpenPalette}
            className="mt-10 hidden items-center gap-2 font-mono text-xs text-muted transition hover:text-ink md:inline-flex"
          >
            Press
            <kbd className="rounded-md border border-line-strong bg-surface px-1.5 py-0.5 text-[11px] text-ink">{isMac ? '⌘' : 'Ctrl'}</kbd>
            <kbd className="rounded-md border border-line-strong bg-surface px-1.5 py-0.5 text-[11px] text-ink">K</kbd>
            to explore — or open the terminal
          </motion.button>
        </div>

        {/* lanyard column */}
        <div className="relative h-[560px] lg:absolute lg:top-0 lg:right-0 lg:h-full lg:w-[46%]" data-cursor="hide">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-mono text-[11px] tracking-wider whitespace-nowrap text-muted"
          >
            ← drag, throw or click the card →
          </motion.p>
          {/* card mounts at once; the drawn badge artwork swaps in when ready (photo until then) */}
          <Suspense fallback={null}>
            <Lanyard
                frontImage={badge?.front ?? profile.photo}
                backImage={badge?.back}
                strapImage={badge?.strap}
                strapColor="#4f46e5"
                finish="glossy"
                metal="silver"
                size={0.56}
                strapLength={0.42}
                breeze={0} // no idle wind: once it settles the card stops rendering until touched
                cornerRadius={0.35}
              />
          </Suspense>
        </div>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => scrollToId('about')}
        aria-label="Scroll to about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted lg:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="block h-4 w-px bg-accent-soft"
            animate={{ y: [-16, 40] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </button>
    </section>
  )
}
