import { useEffect, useMemo } from 'react'
import { ThemeContext } from './theme-context'
import { useLocalStorage } from '../hooks/useLocalStorage'

// First visit follows the device setting; after that the saved choice wins.
const deviceTheme = () => (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('cw_theme', deviceTheme())

  // CSS reads this attribute to swap its colour variables.
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  const value = useMemo(
    () => ({ theme, toggle: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')) }),
    [theme, setTheme],
  )
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}