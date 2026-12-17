import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { Award01Icon, Briefcase01Icon } from '@hugeicons/core-free-icons'
import { Icon, Reveal, SectionHeading, TiltCard } from '@/components/ui/primitives'
import { certifications, experience } from '@/data'

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })

  return (
    <section id="experience" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:py-36 lg:px-8">
      <SectionHeading index="04" eyebrow="Journey" title="Experience" />

      <ol ref={ref} className="relative ml-3 md:ml-[calc(220px+2rem)]">
        {/* rail */}
        <span className="absolute top-0 bottom-0 left-0 w-px bg-line" />
        <motion.span
          className="absolute top-0 bottom-0 left-0 w-px origin-top bg-gradient-to-b from-accent via-accent-soft to-accent-2"
          style={{ scaleY: progress }}
        />

        {experience.map((e, i) => (
          <li key={e.org} className="relative pb-14 pl-8 last:pb-0 md:pl-12">
            <span className="absolute top-1.5 -left-[7px] grid h-[15px] w-[15px] place-items-center rounded-full border border-accent-soft bg-bg">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" />
            </span>
            {/* outside Reveal: its transform would become the containing block for this absolute date */}
            <p className="font-mono text-xs text-accent-soft md:absolute md:top-1.5 md:-left-[calc(220px+2rem)] md:w-[200px] md:text-right">
              {e.period}
            </p>
            <Reveal delay={0.05 * i}>
              <div className="mt-2 flex flex-wrap items-baseline gap-x-3 md:mt-0">
                <h3 className="font-display text-2xl font-semibold text-ink">{e.role}</h3>
                <span className="inline-flex items-center gap-1.5 text-muted">
                  <Icon icon={Briefcase01Icon} size={14} />
                  {e.org} · {e.place}
                </span>
              </div>
              <ul className="mt-4 max-w-3xl space-y-2.5">
                {e.points.map(pt => (
                  <li key={pt} className="relative pl-5 text-[15px] leading-relaxed text-muted">
                    <span className="absolute top-[0.7em] left-0 h-px w-2.5 bg-accent-soft/70" />
                    {pt}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* certifications */}
      <div className="mt-28">
        <Reveal>
          <p className="mb-6 font-mono text-xs tracking-[0.2em] text-accent-soft uppercase">
            <span className="text-muted">04.1 /</span> Certifications
          </p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {certifications.map((c, i) => (
            <Reveal key={c.name} delay={0.07 * i}>
              <TiltCard max={8} className="h-full rounded-2xl border border-line bg-surface/70 p-6 backdrop-blur">
                <div className="flex items-start justify-between">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent-soft">
                    <Icon icon={Award01Icon} size={22} />
                  </div>
                  <span className="font-mono text-xs text-muted">{c.date}</span>
                </div>
                <h3 className="mt-5 font-display text-lg leading-snug font-semibold text-ink">{c.name}</h3>
                <p className="mt-2 text-sm text-muted">{c.issuer}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
