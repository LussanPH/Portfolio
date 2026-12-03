import { useEffect, useState } from 'react'

// O tema inicial é aplicado por um script no index.html, antes da primeira pintura.
export function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // preferência não persiste, mas a troca funciona
    }
  }

  return { theme, toggleTheme }
}
