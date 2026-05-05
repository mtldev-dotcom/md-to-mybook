import { useEffect } from 'react'
import { AppShell } from '@/components/layout/AppShell'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'
import { useSettingsStore } from '@/store/useSettingsStore'
import { applyTheme } from '@/lib/applyTheme'

export default function App() {
  const theme = useSettingsStore((s) => s.theme)

  useEffect(() => {
    applyTheme(theme)
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => { if (theme === 'system') applyTheme('system') }
    mediaQuery.addEventListener('change', handler)
    return () => mediaQuery.removeEventListener('change', handler)
  }, [theme])

  useKeyboardShortcuts()

  return <AppShell />
}
