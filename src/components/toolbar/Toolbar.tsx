import { Search, Trash2 } from 'lucide-react'
import { Breadcrumb } from '@/components/navigation/Breadcrumb'
import { ThemeToggle } from './ThemeToggle'
import { FontToggle } from './FontToggle'
import { FontSizeControls } from './FontSizeControls'
import { BookmarkButton } from './BookmarkButton'
import { ReaderModeButton } from './ReaderModeButton'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'
import { useAppStore } from '@/store/useAppStore'

export function Toolbar() {
  const toggleSearch = useAppStore((s) => s.toggleSearch)
  const clearAll = useAppStore((s) => s.clearAll)
  const hasDocs = useAppStore((s) => s.docs.length > 0)

  return (
    <header className="flex items-center gap-3 border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))]/80 px-4 py-2 backdrop-blur-sm sticky top-0 z-20 min-h-[44px]">
      <div className="flex-1 min-w-0">
        <Breadcrumb />
      </div>
      <div className="flex items-center gap-1 shrink-0">
        {hasDocs && (
          <Tooltip content="Search (/)" side="bottom">
            <Button variant="ghost" size="icon" onClick={toggleSearch} aria-label="Search">
              <Search className="h-4 w-4" />
            </Button>
          </Tooltip>
        )}
        <FontSizeControls />
        <FontToggle />
        <ThemeToggle />
        <BookmarkButton />
        <ReaderModeButton />
        {hasDocs && (
          <Tooltip content="Clear all files" side="bottom">
            <Button variant="ghost" size="icon" onClick={clearAll} aria-label="Clear all" className="text-red-400 hover:text-red-500">
              <Trash2 className="h-4 w-4" />
            </Button>
          </Tooltip>
        )}
      </div>
    </header>
  )
}
