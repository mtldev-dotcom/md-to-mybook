import { useSettingsStore } from '@/store/useSettingsStore'
import { Tooltip } from '@/components/ui/Tooltip'
import { Button } from '@/components/ui/Button'
import type { FontSize } from '@/types'

const sizes: FontSize[] = [14, 16, 18, 20, 22]

export function FontSizeControls() {
  const { fontSize, setFontSize } = useSettingsStore()
  const idx = sizes.indexOf(fontSize)

  return (
    <Tooltip content="Font size" side="bottom">
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          disabled={idx === 0}
          onClick={() => setFontSize(sizes[idx - 1])}
          aria-label="Decrease font size"
          className="text-xs font-bold"
        >
          A−
        </Button>
        <span className="text-xs text-[rgb(var(--color-text-muted))] w-6 text-center">{fontSize}</span>
        <Button
          variant="ghost"
          size="icon"
          disabled={idx === sizes.length - 1}
          onClick={() => setFontSize(sizes[idx + 1])}
          aria-label="Increase font size"
          className="text-xs font-bold"
        >
          A+
        </Button>
      </div>
    </Tooltip>
  )
}
