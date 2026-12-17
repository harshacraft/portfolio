import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { CommandIcon, Moon02Icon, Sun03Icon } from '@hugeicons/core-free-icons'
import { Icon } from '@/components/ui/primitives'
import { scrollToId } from '@/lib/scroll'
import { toggleTheme, useTheme } from '@/lib/theme'
import { profile, sections } from '@/data'

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const theme = useTheme()
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
    }
  }, [])

  return (
    <>
      <motion.div className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-accent to-accent-2" style={{ scaleX: bar }} />
      <header className="fixed inset-x-0 top-3 z-40 flex justify-center px-3">
        <nav
          className={`flex w-full max-w-5xl items-center justify-between gap-2 rounded-full border px-2 py-2 transition-all duration-500 ${
            scrolled ? 'border-line bg-bg/70 shadow-lg shadow-slate-900/10 backdrop-blur-xl' : 'border-transparent bg-transparent'
          }`}
        >
          <button
            onClick={() => scrollToId('home')}
            className="flex items-center gap-2.5 rounded-full py-1 pr-3 pl-1.5"
            aria-label="Back to top"
          >
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-accent to-accent-2 font-display text-xs font-bold text-white">
              SK
            </span>
            <span className="hidden font-display text-sm font-semibold text-ink sm:block">{profile.firstName}</span>
          </button>

          <ul className="hidden items-center gap-1 md:flex">
            {sections.slice(1).map(s => (
              <li key={s.id}>
                <button
                  onClick={() => scrollToId(s.id)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm transition ${active === s.id ? 'text-ink' : 'text-muted hover:text-ink'}`}
                >
                  {active === s.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-ink/[0.06]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {s.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-ink"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -60, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 60, scale: 0.6 }}
                  transition={{ duration: 0.2 }}
                  className="grid place-items-center"
                >
                  <Icon icon={theme === 'dark' ? Sun03Icon : Moon02Icon} size={16} />
                </motion.span>
              </AnimatePresence>
            </button>
            <button
              onClick={onOpenPalette}
              aria-label="Open command menu"
              className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-ink"
            >
              <Icon icon={CommandIcon} size={16} />
            </button>
            <a
              href={profile.resume}
              download
              className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-bg transition hover:bg-accent-soft"
            >
              Resume
            </a>
          </div>
        </nav>
      </header>
    </>
  )
}
