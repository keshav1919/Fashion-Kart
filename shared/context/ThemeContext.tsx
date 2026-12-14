
'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import { flushSync } from 'react-dom'
interface ThemeContextType {
  theme: 'light' | 'dark'
  setTheme: React.Dispatch<React.SetStateAction<'light' | 'dark'>>
  toggleTheme: (event?: React.MouseEvent<HTMLElement>) => void
}

interface ThemeProviderProps {
  children: React.ReactNode
}

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => unknown
}

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [mounted, setMounted] = useState(false)

  // Get saved theme
  useEffect(() => {
    const saved = localStorage.getItem('theme')

    if (saved === 'light' || saved === 'dark') {
      setTheme(saved)
    } else {
      setTheme(
        window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
      )
    }

    setMounted(true)
  }, [])

  // Apply theme
  useEffect(() => {
    if (!mounted) return

    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme, mounted])

  // Toggle theme with circular animation
  const toggleTheme = (event?: React.MouseEvent<HTMLElement>) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'

    const rect = event?.currentTarget.getBoundingClientRect()

    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2

    document.documentElement.style.setProperty('--x', `${x}px`)
    document.documentElement.style.setProperty('--y', `${y}px`)

    const updateTheme = () => {
      flushSync(() => {
        setTheme(nextTheme)
      })

      document.documentElement.classList.toggle(
        'dark',
        nextTheme === 'dark'
      )

      localStorage.setItem('theme', nextTheme)
    }

    const doc = document as DocumentWithTransition

    if (doc.startViewTransition) {
      doc.startViewTransition(updateTheme)
    } else {
      updateTheme()
    }
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// Custom hook
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider')
  }

  return context
}
