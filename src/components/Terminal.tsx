import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { lockScroll, scrollToId } from '@/lib/scroll'
import { certifications, education, experience, profile, projects, skillGroups } from '@/data'

type Line = { kind: 'in' | 'out'; body: ReactNode }

const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noreferrer" className="text-cyan-300 underline-offset-2 hover:underline">
    {children}
  </a>
)

const HELP = (
  <div className="grid grid-cols-[110px_1fr] gap-x-3">
    {[
      ['whoami', 'who is this guy?'],
      ['about', 'short bio'],
      ['skills', 'languages, frameworks, tools'],
      ['projects', 'things I have built'],
      ['experience', 'internships & business'],
      ['education', 'where I study'],
      ['certs', 'certifications'],
      ['contact', 'how to reach me'],
      ['resume', 'download my resume'],
      ['goto <section>', 'scroll the page (about, projects…)'],
      ['clear', 'clear the screen'],
      ['exit', 'close the terminal'],
    ].map(([c, d]) => (
      <div key={c} className="contents">
        <span className="text-violet-300">{c}</span>
        <span className="text-white/50">{d}</span>
      </div>
    ))}
  </div>
)

function exec(raw: string, close: () => void): ReactNode | 'clear' | null {
  const [cmd, ...args] = raw.trim().split(/\s+/)
  switch ((cmd || '').toLowerCase()) {
    case '':
      return null
    case 'help':
    case 'ls':
      return HELP
    case 'whoami':
      return (
        <span>
          {profile.name} — {profile.roles.join(' · ')}. Final-year BCA Data Science @ {education.short}, Chennai.
        </span>
      )
    case 'about':
      return <span className="text-white/80">{profile.bio}</span>
    case 'skills':
      return (
        <div className="space-y-1">
          {skillGroups.map(g => (
            <div key={g.title}>
              <span className="text-violet-300">{g.title}:</span> <span className="text-white/80">{g.items.join(', ')}</span>
            </div>
          ))}
        </div>
      )
    case 'projects':
      return (
        <div className="space-y-1">
          {projects.map(p => (
            <div key={p.id}>
              <span className="text-emerald-300">▸ {p.name}</span> <span className="text-white/50">— {p.kind}</span>{' '}
              {p.live && <A href={p.live}>[open]</A>}
            </div>
          ))}
        </div>
      )
    case 'experience':
      return (
        <div className="space-y-1">
          {experience.map(e => (
            <div key={e.org}>
              <span className="text-emerald-300">{e.role}</span> @ {e.org} <span className="text-white/50">({e.period})</span>
            </div>
          ))}
        </div>
      )
    case 'education':
      return (
        <span>
          {education.degree}, {education.specialisation} — {education.college} ({education.years})
        </span>
      )
    case 'certs':
      return (
        <div className="space-y-1">
          {certifications.map(c => (
            <div key={c.name}>
              ✦ {c.name} <span className="text-white/50">— {c.issuer}, {c.date}</span>
            </div>
          ))}
        </div>
      )
    case 'contact':
      return (
        <div className="space-y-0.5">
          <div>
            email&nbsp;&nbsp;&nbsp;&nbsp;<A href={`mailto:${profile.email}`}>{profile.email}</A>
          </div>
          <div>
            linkedin <A href={profile.linkedin}>linkedin.com/in/sk-harshavardhan</A>
          </div>
          <div>
            github&nbsp;&nbsp;&nbsp;<A href={profile.github}>github.com/{profile.githubHandle}</A>
          </div>
        </div>
      )
    case 'resume': {
      const a = document.createElement('a')
      a.href = profile.resume
      a.download = ''
      a.click()
      return <span className="text-emerald-300">Downloading resume…</span>
    }
    case 'goto':
    case 'cd': {
      const id = (args[0] || '').toLowerCase()
      if (!['home', 'about', 'skills', 'projects', 'experience', 'contact'].includes(id))
        return <span className="text-rose-300">usage: goto about | skills | projects | experience | contact</span>
      close()
      setTimeout(() => scrollToId(id), 200)
      return null
    }
    case 'sudo':
      return args.join(' ').toLowerCase().includes('hire')
        ? <span className="text-emerald-300">Permission granted ✔ — great choice. Run `contact` to finish the job.</span>
        : <span className="text-rose-300">nice try. (hint: sudo hire-me)</span>
    case 'clear':
      return 'clear'
    case 'exit':
      close()
      return null
    default:
      return <span className="text-rose-300">command not found: {cmd}. Type `help`.</span>
  }
}

export default function Terminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [lines, setLines] = useState<Line[]>([])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [hIdx, setHIdx] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    setLines([
      {
        kind: 'out',
        body: (
          <span className="text-white/60">
            Welcome to <span className="text-violet-300">sk@portfolio</span>. Type <span className="text-emerald-300">help</span> to
            see what I can do. Try <span className="text-emerald-300">sudo hire-me</span>.
          </span>
        ),
      },
    ])
    const t = setTimeout(() => inputRef.current?.focus(), 50)
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight })
  }, [lines])

  const submit = () => {
    const out = exec(value, onClose)
    if (out === 'clear') {
      setLines([])
    } else {
      setLines(l => [...l, { kind: 'in', body: value }, ...(out ? [{ kind: 'out' as const, body: out }] : [])])
    }
    if (value.trim()) setHistory(h => [value, ...h])
    setHIdx(-1)
    setValue('')
  }

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') submit()
    else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const i = Math.min(history.length - 1, hIdx + 1)
      if (history[i] !== undefined) {
        setHIdx(i)
        setValue(history[i])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      const i = hIdx - 1
      setHIdx(Math.max(-1, i))
      setValue(i >= 0 ? history[i] : '')
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-indigo-950/25 px-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Terminal"
            onMouseDown={e => e.stopPropagation()}
            onClick={() => inputRef.current?.focus()}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-2xl overflow-hidden theme-dark rounded-2xl border border-line-strong bg-[#0e0b26]/95 font-mono text-[13px] shadow-2xl shadow-black/60"
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <button onClick={onClose} aria-label="Close terminal" className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-xs text-muted">sk@portfolio: ~</span>
            </div>
            <div ref={bodyRef} className="h-[52vh] max-h-[460px] space-y-2 overflow-y-auto p-4 text-white/85" data-lenis-prevent>
              {lines.map((l, i) =>
                l.kind === 'in' ? (
                  <div key={i}>
                    <span className="text-emerald-400">➜</span> <span className="text-cyan-300">~</span> {l.body}
                  </div>
                ) : (
                  <div key={i} className="leading-relaxed">
                    {l.body}
                  </div>
                ),
              )}
              <div className="flex items-center">
                <span className="text-emerald-400">➜</span>&nbsp;<span className="text-cyan-300">~</span>&nbsp;
                <input
                  ref={inputRef}
                  value={value}
                  onChange={e => setValue(e.target.value)}
                  onKeyDown={onKey}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoComplete="off"
                  aria-label="Terminal input"
                  className="flex-1 bg-transparent text-white caret-violet-300 outline-none focus-visible:outline-none"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
