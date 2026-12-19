import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme.js'
import { cn } from '@/lib/utils'

// Sun/moon toggle. Shows where you'd go: sun in dark mode, moon in light mode.
function ThemeToggle({ className }) {
  const { theme, toggleTheme } = useTheme()
  const isLight = theme === 'light'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      className={cn(
        'glass inline-flex size-11 items-center justify-center rounded-full bg-background/60 text-foreground transition-transform hover:rotate-12',
        className
      )}
    >
      {isLight ? <Moon className="size-4" /> : <Sun className="size-4" />}
    </button>
  )
}

export default ThemeToggle
