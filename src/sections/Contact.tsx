import { useState } from 'react'
import { ArrowUpRight01Icon, Copy01Icon, Download04Icon, Github01Icon, Linkedin01Icon, Tick02Icon } from '@hugeicons/core-free-icons'
import { Boxes } from '@/components/ui/background-boxes'
import { Icon, Magnetic, Reveal } from '@/components/ui/primitives'
import { profile } from '@/data'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative z-10 px-3 py-24 md:px-5 md:py-32">
      <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col items-center justify-center overflow-hidden rounded-[32px] border border-line bg-[#0a0a10] px-5 py-20 text-center">
        {/* fewer cells than the source (perf); left/top re-centre the smaller skewed grid in the card */}
        <Boxes rowCount={44} colCount={30} className="top-[68%] left-[71%]" />
        {/* fade the grid toward the centre so text stays readable; pointer-events off so boxes still react */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-[#0a0a10] [mask-image:radial-gradient(ellipse_at_center,white_15%,transparent_75%)]" />

        <div className="pointer-events-none relative z-30 flex flex-col items-center">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.2em] text-accent-soft uppercase">
              <span className="text-muted">05 /</span> Contact
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] font-bold tracking-tight text-ink md:text-7xl">
              Let's build <span className="text-gradient">something great</span> together.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-muted">
              I'm looking for internship and entry-level roles in web development, UI/UX and data science / analytics. My inbox is open —
              I reply fast.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="pointer-events-auto mt-10 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bg transition hover:bg-white"
                >
                  {profile.email}
                  <Icon icon={ArrowUpRight01Icon} size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic>
                <button
                  onClick={copy}
                  className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-ink transition hover:border-accent-soft"
                  aria-live="polite"
                >
                  <Icon icon={copied ? Tick02Icon : Copy01Icon} size={16} className={copied ? 'text-emerald-400' : ''} />
                  {copied ? 'Copied!' : 'Copy email'}
                </button>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="pointer-events-auto mt-6 flex flex-wrap items-center justify-center gap-2">
              {[
                { href: profile.linkedin, icon: Linkedin01Icon, label: 'LinkedIn' },
                { href: profile.github, icon: Github01Icon, label: 'GitHub' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-ink"
                >
                  <Icon icon={s.icon} size={17} /> {s.label}
                </a>
              ))}
              <a
                href={profile.resume}
                download
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition hover:bg-white/5 hover:text-ink"
              >
                <Icon icon={Download04Icon} size={17} /> Resume
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <footer className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 px-2 font-mono text-xs text-muted md:flex-row">
        <span>© {new Date().getFullYear()} {profile.name} · Chennai, India</span>
        <span>
          Designed & built with React, Three.js & GSAP · <span className="text-accent-soft">Ctrl/⌘ K</span> to explore
        </span>
      </footer>
    </section>
  )
}
