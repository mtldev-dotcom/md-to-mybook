import { Maximize2, Minimize2 } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'

export function ReaderModeButton() {
  const isReaderMode = useAppStore((s) => s.isReaderMode)
  const toggleReaderMode = useAppStore((s) => s.toggleReaderMode)

  return (
    <Tooltip content={isReaderMode ? 'Exit reader mode (r)' : 'Reader mode (r)'} side="bottom">
      <Button variant="ghost" size="icon" onClick={toggleReaderMode} aria-label="Toggle reader mode">
        {isReaderMode ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
      </Button>
    </Tooltip>
  )
}
