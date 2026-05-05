import type { Heading } from '@/types'
import { TocItem } from './TocItem'
import { useTableOfContents } from '@/hooks/useTableOfContents'

interface TableOfContentsProps {
  headings: Heading[]
  containerRef: React.RefObject<HTMLElement | null>
}

export function TableOfContents({ headings, containerRef }: TableOfContentsProps) {
  const activeId = useTableOfContents(headings, containerRef)

  if (!headings.length) {
    return (
      <p className="text-xs text-[rgb(var(--color-text-muted))] px-2">No headings found.</p>
    )
  }

  return (
    <nav className="space-y-0.5">
      {headings.map((h) => (
        <TocItem key={h.id} heading={h} isActive={activeId === h.id} containerRef={containerRef} />
      ))}
    </nav>
  )
}
