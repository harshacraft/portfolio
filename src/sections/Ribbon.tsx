const items = [
  'Web Development',
  'UI / UX Design',
  'Data Analytics',
  'React & Tailwind CSS',
  'Power BI',
  'AI-Assisted Development',
  'Open to Internships',
]

/** A calm, straight strip of focus areas between the hero and About. */
export default function Ribbon() {
  const row = (hidden?: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map(item => (
        <li key={item} className="flex items-center gap-10 pr-10 whitespace-nowrap">
          <span>{item}</span>
          <span className="h-1 w-1 rounded-full bg-accent-soft/70" />
        </li>
      ))}
    </ul>
  )

  return (
    <div className="relative z-10 overflow-hidden border-y border-line bg-surface/70 py-5">
      <div className="marquee flex w-max font-display text-sm font-medium tracking-[0.18em] text-muted uppercase md:text-base">
        {row()}
        {row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-bg to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-bg to-transparent md:w-32" />
    </div>
  )
}
