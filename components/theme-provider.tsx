'use client'
import { createContext, useContext, useSyncExternalStore, type ReactNode } from 'react'
type Theme = 'light' | 'dark'
const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void } | undefined>(undefined)
function subscribe(notify: () => void) {
  const observer = new MutationObserver(notify)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
  return () => observer.disconnect()
}
const snapshot = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
const serverSnapshot = (): Theme => 'light'
export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, snapshot, serverSnapshot)
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('pek-theme', dark ? 'dark' : 'light')
    } catch {}
  }
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}
export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('Missing ThemeProvider')
  return context
}
