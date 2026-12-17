import { Location01Icon, Mortarboard01Icon } from '@hugeicons/core-free-icons'
import ProfileCard from '@/components/reactbits/ProfileCard/ProfileCard'
import { Chip, Icon, Reveal, SectionHeading } from '@/components/ui/primitives'
import { scrollToId } from '@/lib/scroll'
import { useTheme } from '@/lib/theme'
import { education, profile, stats } from '@/data'

export default function About() {
  const theme = useTheme()
  return (
    <section id="about" className="relative z-10 mx-auto max-w-7xl px-5 py-24 md:py-36 lg:px-8">
      <SectionHeading index="01" eyebrow="About me" title="Who's behind the code" />

      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-[380px]">
          <ProfileCard
            name={profile.name}
            title="Developer · Designer · AI Explorer"
            handle={profile.githubHandle}
            status="Open to internships"
            contactText="Contact me"
            avatarUrl={profile.photo}
            holo={0.5}
            glare={0.45}
            tiltStrength={12}
            parallax={8}
            radius={20}
            enableTilt
            intro
            showUserInfo
            enableMobileTilt={false}
            theme={theme}
            onContactClick={() => scrollToId('contact')}
          />
        </Reveal>

        <div>
          <Reveal>
            <p className="font-display text-2xl leading-snug text-ink md:text-3xl">
              I turn <span className="text-gradient">ideas into practical digital products</span> — from real-time
              dashboards to client websites people actually use.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl leading-relaxed text-muted">{profile.bio}</p>
          </Reveal>

          {/* stats */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.05 * i}>
                <div className="rounded-2xl border border-line bg-surface/90 p-5 transition hover:border-accent/40">
                  <div className="font-display text-3xl font-bold text-ink md:text-4xl">{s.value}</div>
                  <div className="mt-1 text-xs leading-snug text-muted">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* education */}
          <Reveal delay={0.1}>
            <div className="mt-10 rounded-3xl border border-line bg-gradient-to-br from-surface-2 to-surface p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent-soft">
                    <Icon icon={Mortarboard01Icon} size={24} />
                  </div>
                  <div>
                    <p className="font-mono text-xs tracking-wider text-accent-soft uppercase">Education · {education.current}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                      {education.degree} — {education.specialisation}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{education.college}</p>
                  </div>
                </div>
                <div className="text-right font-mono text-xs text-muted">
                  <div className="text-ink">{education.years}</div>
                  <div className="mt-1 inline-flex items-center gap-1">
                    <Icon icon={Location01Icon} size={13} /> Chennai
                  </div>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {education.coursework.map(c => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-6 font-mono text-xs text-muted">
              <span className="text-accent-soft">speaks:</span> {profile.languages.join(', ')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
