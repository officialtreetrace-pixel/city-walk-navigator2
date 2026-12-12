import Button from './Button'
import { useTheme } from '../../hooks/useTheme'

export default function ThemeToggle({ variant = 'outline' }) {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <Button variant={variant} className="theme-toggle" aria-pressed={dark} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggle}>
      {dark ? 'Light' : 'Dark'}
    </Button>
  )
}