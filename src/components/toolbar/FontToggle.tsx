import { useSettingsStore } from '@/store/useSettingsStore'
import { Tooltip } from '@/components/ui/Tooltip'
import type { FontFamily } from '@/types'

const fonts: { value: FontFamily; label: string }[] = [
  { value: 'sans', label: 'Aa' },
  { value: 'serif', label: 'Sf' },
  { value: 'mono', label: 'Mo' },
]

export function FontToggle() {
  const { fontFamily, setFontFamily } = useSettingsStore()

  return (
    <Tooltip content="Font family" side="bottom">
      <div className="flex rounded-lg border border-[rgb(var(--color-border))] overflow-hidden">
        {fonts.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFontFamily(value)}
            className={`px-2 py-1 text-xs transition-colors ${
              fontFamily === value
                ? 'bg-[rgb(var(--color-accent))]/15 text-[rgb(var(--color-accent))]'
                : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-surface))]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </Tooltip>
  )
}
