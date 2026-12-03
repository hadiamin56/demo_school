import { createContext, useContext, useEffect, useState, useCallback } from 'react'

export const THEMES = [
  { id: 'classic', label: 'Classic', hint: 'Original colours', icon: 'sparkle', swatch: ['#f9e8a0', '#b5546b', '#4f2530'] },
  { id: 'winter', label: 'Winter', hint: 'Let it snow', icon: 'snowflake', swatch: ['#d6e9f8', '#4a82c4', '#1f3b5c'] },
  { id: 'summer', label: 'Summer', hint: 'Sunny & bubbly', icon: 'sun', swatch: ['#ffe38a', '#ff7551', '#0f4a5a'] },
  { id: 'autumn', label: 'Autumn', hint: 'Falling leaves', icon: 'leaf', swatch: ['#f6d48a', '#c2552a', '#5a2b14'] },
]
const Ctx = createContext({ theme: 'classic', setTheme: () => {} })
export const useTheme = () => useContext(Ctx)

const KEY = 'kg-theme'
export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(() => {
    try { const t = localStorage.getItem(KEY); return THEMES.some((x) => x.id === t) ? t : 'classic' } catch { return 'classic' }
  })
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  const setTheme = useCallback((t) => {
    const root = document.documentElement
    root.classList.add('theme-fade')
    setTimeout(() => root.classList.remove('theme-fade'), 700)
    setThemeState(t)
    try { localStorage.setItem(KEY, t) } catch { /* ignore */ }
  }, [])
  return <Ctx.Provider value={{ theme, setTheme }}>{children}</Ctx.Provider>
}
