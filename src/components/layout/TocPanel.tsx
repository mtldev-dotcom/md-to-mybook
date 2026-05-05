import { useAppStore } from '@/store/useAppStore'
import { useSettingsStore } from '@/store/useSettingsStore'
import { TableOfContents } from '@/components/toc/TableOfContents'
import { ChevronRight, List } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'

interface TocPanelProps {
  readerRef: React.RefObject<HTMLElement | null>
}

export function TocPanel({ readerRef }: TocPanelProps) {
  const docs = useAppStore((s) => s.docs)
  const activeDocId = useAppStore((s) => s.activeDocId)
  const { isTocOpen, toggleToc } = useSettingsStore()

  const doc = docs.find((d) => d.id === activeDocId)

  return (
    <aside
      className={`hidden lg:flex flex-col border-l border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] transition-all duration-300 ${
        isTocOpen ? 'w-56' : 'w-10'
      }`}
    >
      <div className="flex items-center justify-between px-2 py-2 border-b border-[rgb(var(--color-border))]">
        {isTocOpen && (
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[rgb(var(--color-text-muted))] px-2">
            On this page
          </span>
        )}
        <Tooltip content={isTocOpen ? 'Hide ToC (t)' : 'Show ToC (t)'} side="left">
          <Button variant="ghost" size="icon" onClick={toggleToc} aria-label="Toggle table of contents">
            {isTocOpen ? <ChevronRight className="h-3.5 w-3.5" /> : <List className="h-3.5 w-3.5" />}
          </Button>
        </Tooltip>
      </div>
      {isTocOpen && doc && (
        <div className="flex-1 overflow-y-auto p-3">
          <TableOfContents headings={doc.headings} containerRef={readerRef} />
        </div>
      )}
    </aside>
  )
}
