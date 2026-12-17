import {
  SiArduino,
  SiChartdotjs,
  SiClaude,
  SiCss,
  SiCursor,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPhp,
  SiPython,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiXampp,
} from 'react-icons/si'
import { BsBarChartFill } from 'react-icons/bs'
import LogoLoop from '@/components/reactbits/LogoLoop/LogoLoop'
import { Reveal, SectionHeading } from '@/components/ui/primitives'
import { skillGroups } from '@/data'

const web = [
  { node: <SiReact />, title: 'React', hoverColor: '#61dafb' },
  { node: <SiTypescript />, title: 'TypeScript', hoverColor: '#3178c6' },
  { node: <SiJavascript />, title: 'JavaScript', hoverColor: '#f7df1e' },
  { node: <SiTailwindcss />, title: 'Tailwind CSS', hoverColor: '#38bdf8' },
  { node: <SiFramer />, title: 'Framer Motion', hoverColor: 'var(--color-ink)' },
  { node: <SiHtml5 />, title: 'HTML5', hoverColor: '#e34f26' },
  { node: <SiCss />, title: 'CSS', hoverColor: '#663399' },
  { node: <SiPhp />, title: 'PHP', hoverColor: '#777bb4' },
  { node: <SiChartdotjs />, title: 'Chart.js', hoverColor: '#ff6384' },
]

const data = [
  { node: <SiPython />, title: 'Python', hoverColor: '#3776ab' },
  { node: <SiMysql />, title: 'MySQL', hoverColor: '#4479a1' },
  { node: <BsBarChartFill />, title: 'Power BI', hoverColor: '#f2c811' },
  { node: <SiGooglecolab />, title: 'Google Colab', hoverColor: '#f9ab00' },
  { node: <SiFigma />, title: 'Figma', hoverColor: '#f24e1e' },
  { node: <SiArduino />, title: 'Arduino', hoverColor: '#00979d' },
  { node: <SiSupabase />, title: 'Supabase', hoverColor: '#3ecf8e' },
  { node: <SiXampp />, title: 'XAMPP', hoverColor: '#fb7a24' },
  { node: <SiGit />, title: 'Git', hoverColor: '#f05032' },
  { node: <SiGithub />, title: 'GitHub', hoverColor: 'var(--color-ink)' },
  { node: <SiCursor />, title: 'Cursor AI', hoverColor: 'var(--color-ink)' },
  { node: <SiClaude />, title: 'Claude', hoverColor: '#d97757' },
]

const orbitLogos = [web[0], web[1], web[3], data[0], data[2], data[4]]

export default function Skills() {
  return (
    <section id="skills" className="relative z-10 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading index="02" eyebrow="Toolkit" title="Skills & stack" />
      </div>

      {/* marquee rows */}
      <Reveal>
        {/* Edge fades are static gradient overlays instead of the loop's mask-image:
            a mask over a moving track gets re-composited every frame. */}
        <div className="relative space-y-8 text-muted">
          <LogoLoop
            logos={web}
            speed={60}
            direction="left"
            logoHeight={44}
            gap={64}
            hoverSpeed={0}
            scaleOnHover
            labels="hover"
            scrollBoost={0.5}
            fadeOut={false}
            ariaLabel="Web development stack"
          />
          <LogoLoop
            logos={data}
            speed={60}
            direction="right"
            logoHeight={44}
            gap={64}
            hoverSpeed={0}
            scaleOnHover
            labels="hover"
            scrollBoost={0.5}
            fadeOut={false}
            ariaLabel="Data, design and tools"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 !m-0 w-16 bg-gradient-to-r from-bg to-transparent md:w-40" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 !m-0 w-16 bg-gradient-to-l from-bg to-transparent md:w-40" />
        </div>
      </Reveal>

      <div className="mx-auto mt-20 grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8">
        {/* orbit */}
        {/* min-w-0 + overflow-hidden: the loop sizes itself from its container, so the grid
            column must not grow to fit the loop's track (that caused a runaway resize loop) */}
        <Reveal className="min-w-0">
          <div className="relative w-full overflow-hidden rounded-3xl border border-line bg-surface/85 py-10 text-ink/80">
            <LogoLoop
              logos={orbitLogos}
              layout="orbit"
              bend={0.35}
              speed={50}
              logoHeight={44}
              gap={56}
              magnify={0.4}
              labels="hover"
              fadeOut={false}
              ariaLabel="Core technologies orbit"
            />
          </div>
        </Reveal>

        {/* grouped list */}
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={0.06 * i}>
              <div className="h-full rounded-2xl border border-line bg-surface/90 p-5 transition hover:border-accent/40">
                <h3 className="font-mono text-xs tracking-wider text-accent-soft uppercase">{g.title}</h3>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-sm text-ink/90">
                  {g.items.map(it => (
                    <li key={it} className="after:ml-3 after:text-line-strong after:content-['/'] last:after:content-none">
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

