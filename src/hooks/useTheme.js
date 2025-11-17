import { useEffect } from 'react'

export function useTheme() {
  useEffect(() => {
    const stored = localStorage.getItem('theme') || 'light'
    const root = document.documentElement
    if (stored === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [])
}

export function toggleTheme() {
  const root = document.documentElement
  const isDark = root.classList.contains('dark')
  if (isDark) {
    root.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  } else {
    root.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  }
}


