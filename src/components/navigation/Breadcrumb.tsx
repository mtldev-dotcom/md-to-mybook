import { ChevronRight } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'

export function Breadcrumb() {
  const docs = useAppStore((s) => s.docs)
  const activeDocId = useAppStore((s) => s.activeDocId)
  const doc = docs.find((d) => d.id === activeDocId)
  if (!doc) return null

  const parts = doc.pathParts

  return (
    <nav className="flex items-center gap-1 text-sm text-[rgb(var(--color-text-muted))] min-w-0 overflow-hidden">
      {parts.map((part, i) => (
        <span key={i} className="flex items-center gap-1 min-w-0">
          {i > 0 && <ChevronRight className="h-3 w-3 shrink-0" />}
          <span
            className={`truncate ${
              i === parts.length - 1
                ? 'text-[rgb(var(--color-text))] font-medium'
                : ''
            }`}
          >
            {i === parts.length - 1 ? part.replace(/\.mdx?$/, '') : part}
          </span>
        </span>
      ))}
    </nav>
  )
}
