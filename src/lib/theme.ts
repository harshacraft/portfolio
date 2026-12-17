import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

const KEY = 'theme'
const COLORS: Record<Theme, string> = { light: '#eaf1fb', dark: '#0b1220' }
const listeners = new Set<() => void>()

export const getTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

export function setTheme(theme: Theme) {
  const root = document.documentElement
  // switch every colour at once instead of letting each element's transition run separately
  root.classList.add('theme-switching')
  root.classList.toggle('dark', theme === 'dark')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme])
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* private mode: the choice just isn't remembered */
  }
  listeners.forEach(l => l())
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')))
}

export const toggleTheme = () => setTheme(getTheme() === 'dark' ? 'light' : 'dark')

const subscribe = (cb: () => void) => {
  listeners.add(cb)
  return () => {
    listeners.delete(cb)
  }
}

export const useTheme = (): Theme => useSyncExternalStore(subscribe, getTheme, () => 'light')
