import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight01Icon,
  ComputerTerminal01Icon,
  Copy01Icon,
  Download04Icon,
  Github01Icon,
  Home01Icon,
  Linkedin01Icon,
  Mail01Icon,
  Moon02Icon,
  Search01Icon,
} from '@hugeicons/core-free-icons'
import { Icon } from '@/components/ui/primitives'
import { lockScroll, scrollToId } from '@/lib/scroll'
import { toggleTheme } from '@/lib/theme'
import { profile, sections } from '@/data'

type Action = { id: string; label: string; group: string; icon: typeof Home01Icon; hint?: string; run: () => void }

export default function CommandPalette({
  open,
  onClose,
  onOpenTerminal,
}: {
  open: boolean
  onClose: () => void
  onOpenTerminal: () => void
}) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const actions: Action[] = useMemo(
    () => [
      ...sections.map(s => ({
        id: s.id,
        label: `Go to ${s.label}`,
        group: 'Navigate',
        icon: Home01Icon,
        run: () => scrollToId(s.id),
      })),
      { id: 'theme', label: 'Toggle light / dark mode', group: 'Settings', icon: Moon02Icon, run: toggleTheme },
      { id: 'term', label: 'Open terminal', group: 'Fun', icon: ComputerTerminal01Icon, hint: '~$', run: onOpenTerminal },
      {
        id: 'copy',
        label: 'Copy email address',
        group: 'Contact',
        icon: Copy01Icon,
        run: () => navigator.clipboard?.writeText(profile.email),
      },
      { id: 'mail', label: 'Send an email', group: 'Contact', icon: Mail01Icon, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: 'li', label: 'Open LinkedIn', group: 'Contact', icon: Linkedin01Icon, hint: '↗', run: () => window.open(profile.linkedin, '_blank') },
      { id: 'gh', label: 'Open GitHub', group: 'Contact', icon: Github01Icon, hint: '↗', run: () => window.open(profile.github, '_blank') },
      {
        id: 'cv',
        label: 'Download resume',
        group: 'Contact',
        icon: Download04Icon,
        run: () => {
          const a = document.createElement('a')
          a.href = profile.resume
          a.download = ''
          a.click()
        },
      },
      { id: 'vel', label: 'Visit veldistributors.com', group: 'Projects', icon: ArrowUpRight01Icon, hint: '↗', run: () => window.open('https://veldistributors.com', '_blank') },
      { id: 'mack', label: 'Visit Mack Beauty demo', group: 'Projects', icon: ArrowUpRight01Icon, hint: '↗', run: () => window.open('https://mack-sparkle-glow.lovable.app/', '_blank') },
    ],
    [onOpenTerminal],
  )

  const filtered = actions.filter(a => a.label.toLowerCase().includes(q.trim().toLowerCase()))

  useEffect(() => {
    if (!open) return
    setQ('')
    setSel(0)
    lockScroll(true)
    const t = setTimeout(() => inputRef.current?.focus(), 30)
    return () => {
      clearTimeout(t)
      lockScroll(false)
    }
  }, [open])

  useEffect(() => setSel(0), [q])

  const run = (a?: Action) => {
    if (!a) return
    onClose()
    setTimeout(a.run, 120)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSel(s => Math.min(filtered.length - 1, s + 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSel(s => Math.max(0, s - 1))
    } else if (e.key === 'Enter') {
      run(filtered[sel])
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  let lastGroup = ''
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-slate-950/30 px-4 pt-[14vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            onMouseDown={e => e.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line-strong bg-surface/95 shadow-2xl shadow-slate-900/20 backdrop-blur-xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Icon icon={Search01Icon} size={18} className="text-muted" />
              <input
                ref={inputRef}
                value={q}
                onChange={e => setQ(e.target.value)}
                onKeyDown={onKey}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted focus-visible:outline-none"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" data-lenis-prevent>
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No results for “{q}”</li>}
              {filtered.map((a, i) => {
                const header = a.group !== lastGroup ? a.group : null
                lastGroup = a.group
                return (
                  <li key={a.id}>
                    {header && <div className="px-3 pt-3 pb-1.5 font-mono text-[10px] tracking-wider text-muted uppercase">{header}</div>}
                    <button
                      onMouseEnter={() => setSel(i)}
                      onClick={() => run(a)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                        i === sel ? 'bg-accent/15 text-ink' : 'text-ink/80'
                      }`}
                    >
                      <Icon icon={a.icon} size={17} className={i === sel ? 'text-accent-soft' : 'text-muted'} />
                      <span className="flex-1">{a.label}</span>
                      {a.hint && <span className="font-mono text-xs text-muted">{a.hint}</span>}
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="flex items-center gap-4 border-t border-line px-4 py-2.5 font-mono text-[10px] text-muted">
              <span>↑↓ navigate</span>
              <span>↵ select</span>
              <span className="ml-auto">sk@portfolio</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
