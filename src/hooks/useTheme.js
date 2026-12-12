import { useCallback, useEffect, useState } from 'react'

// The initial theme is applied before first paint by a small inline script in
// index.html. This hook only keeps the toggle in sync with it.
export function useTheme() {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  }, [])

  const toggleTheme = useCallback(() => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be unavailable (private mode); the toggle still works.
    }
    setTheme(next)
  }, [])

  return { theme, toggleTheme }
}
