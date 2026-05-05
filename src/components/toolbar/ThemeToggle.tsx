import { Monitor, Moon, Sun } from 'lucide-react'
import { useSettingsStore } from '@/store/useSettingsStore'
import { applyTheme } from '@/lib/applyTheme'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'
import type { Theme } from '@/types'

const options: { value: Theme; icon: typeof Sun }[] = [
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
  { value: 'system', icon: Monitor },
]

export function ThemeToggle() {
  const { theme, setTheme } = useSettingsStore()

  const cycle = () => {
    const idx = options.findIndex((o) => o.value === theme)
    const next = options[(idx + 1) % options.length].value
    setTheme(next)
    applyTheme(next)
  }

  const current = options.find((o) => o.value === theme)!
  const Icon = current.icon

  return (
    <Tooltip content={`Theme: ${theme}`} side="bottom">
      <Button variant="ghost" size="icon" onClick={cycle} aria-label="Toggle theme">
        <Icon className="h-4 w-4" />
      </Button>
    </Tooltip>
  )
}
