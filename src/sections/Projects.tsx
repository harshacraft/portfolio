import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { Chip, Icon, Magnetic, Reveal, SectionHeading, TiltCard } from '@/components/ui/primitives'
import { projects, type Project } from '@/data'
import { EarthMock, MackMock, VelMock } from './ProjectMocks'

const mocks = { earth: EarthMock, vel: VelMock, mack: MackMock }
const accents = {
  earth: 'from-fuchsia-500/20',
  vel: 'from-amber-500/20',
  mack: 'from-pink-500/20',
}

function ProjectCard({ p, i }: { p: Project; i: number }) {
  const Mock = mocks[p.id]
  return (
    <TiltCard max={4} className="rounded-[28px] border border-line bg-surface shadow-[0_-20px_60px_-24px_rgba(30,27,75,0.25)]">
      <div className={`absolute inset-0 -z-10 rounded-[28px] bg-gradient-to-br ${accents[p.id]} via-transparent to-transparent`} />
      <div className="grid items-center gap-8 p-6 md:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-accent-soft">0{i + 1}</span>
            <span className="h-px w-8 bg-line-strong" />
            <span className="tracking-wider uppercase">{p.kind}</span>
          </div>
          <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink md:text-5xl">{p.name}</h3>
          <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
          <div className="mt-5 rounded-2xl border border-line bg-ink/[0.03] p-4">
            <p className="font-mono text-[11px] tracking-wider text-accent-soft uppercase">My contribution</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink/85">{p.contribution}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {p.tech.map(t => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          <div className="mt-7">
            {p.live ? (
              <Magnetic>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-bg transition hover:bg-accent-soft"
                >
                  Visit {p.liveLabel}
                  <Icon icon={ArrowUpRight01Icon} size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-xs text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> Internal client tool · not publicly hosted
              </span>
            )}
          </div>
        </div>
        <div style={{ transform: 'translateZ(40px)' }}>
          <Mock />
        </div>
      </div>
    </TiltCard>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:py-36 lg:px-8">
      <SectionHeading index="03" eyebrow="Selected work" title="Things I've built" />
      <div className="space-y-8 md:space-y-0">
        {projects.map((p, i) => (
          <div key={p.id} className="md:sticky md:pb-10" style={{ top: `${96 + i * 28}px` }}>
            <Reveal>
              <ProjectCard p={p} i={i} />
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  )
}
