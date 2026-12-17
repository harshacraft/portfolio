import { useCallback, useEffect, useState } from 'react'
import { AmbientBackground, CursorRing } from '@/components/Ambient'
import Nav from '@/components/Nav'
import CommandPalette from '@/components/CommandPalette'
import Terminal from '@/components/Terminal'
import Hero from '@/sections/Hero'
import Ribbon from '@/sections/Ribbon'
import About from '@/sections/About'
import Skills from '@/sections/Skills'
import Projects from '@/sections/Projects'
import Experience from '@/sections/Experience'
import Contact from '@/sections/Contact'
import { startSmoothScroll } from '@/lib/scroll'

export default function App() {
  const [palette, setPalette] = useState(false)
  const [terminal, setTerminal] = useState(false)

  useEffect(() => startSmoothScroll(), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminal(false)
        setPalette(p => !p)
      }
      // backtick opens the terminal when not typing somewhere
      if (e.key === '`' && !(e.target as HTMLElement)?.closest?.('input, textarea')) {
        e.preventDefault()
        setPalette(false)
        setTerminal(t => !t)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openPalette = useCallback(() => setPalette(true), [])
  const closePalette = useCallback(() => setPalette(false), [])
  const openTerminal = useCallback(() => setTerminal(true), [])
  const closeTerminal = useCallback(() => setTerminal(false), [])

  return (
    <>
      <AmbientBackground />
      <CursorRing />
      <Nav onOpenPalette={openPalette} />
      <main className="relative">
        <Hero onOpenPalette={openPalette} />
        <Ribbon />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <CommandPalette open={palette} onClose={closePalette} onOpenTerminal={openTerminal} />
      <Terminal open={terminal} onClose={closeTerminal} />
    </>
  )
}
