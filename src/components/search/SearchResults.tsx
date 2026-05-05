import { FileText } from 'lucide-react'
import type { FuseResult } from 'fuse.js'
import type { MarkdownDoc } from '@/types'
import { useAppStore } from '@/store/useAppStore'

interface SearchResultsProps {
  results: FuseResult<MarkdownDoc>[]
  query: string
  onSelect: () => void
  activeIndex: number
}

function highlight(text: string, query: string): string {
  if (!query) return text
  const re = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
  return text.replace(re, '<mark class="bg-[rgb(var(--color-accent))]/20 text-[rgb(var(--color-accent))] rounded">$1</mark>')
}

function getSnippet(content: string, query: string): string {
  const idx = content.toLowerCase().indexOf(query.toLowerCase())
  if (idx === -1) return content.slice(0, 120)
  const start = Math.max(0, idx - 40)
  const end = Math.min(content.length, idx + 80)
  return `${start > 0 ? '…' : ''}${content.slice(start, end)}${end < content.length ? '…' : ''}`
}

export function SearchResults({ results, query, onSelect, activeIndex }: SearchResultsProps) {
  const setActiveDoc = useAppStore((s) => s.setActiveDoc)

  if (!results.length && query) {
    return (
      <div className="px-4 py-8 text-center text-sm text-[rgb(var(--color-text-muted))]">
        No results for "{query}"
      </div>
    )
  }

  return (
    <div className="max-h-96 overflow-y-auto">
      {results.map((result, i) => {
        const doc = result.item
        const title = doc.frontmatter.title ?? doc.filename.replace(/\.mdx?$/, '')
        const snippet = getSnippet(doc.rawContent, query)
        return (
          <button
            key={doc.id}
            className={`w-full flex items-start gap-3 px-4 py-3 text-left transition-colors ${
              i === activeIndex
                ? 'bg-[rgb(var(--color-accent))]/10'
                : 'hover:bg-[rgb(var(--color-surface))]'
            }`}
            onClick={() => { setActiveDoc(doc.id); onSelect() }}
          >
            <FileText className="h-4 w-4 shrink-0 mt-0.5 text-[rgb(var(--color-text-muted))]" />
            <div className="min-w-0 flex-1">
              <p
                className="text-sm font-medium text-[rgb(var(--color-text))] truncate"
                dangerouslySetInnerHTML={{ __html: highlight(title, query) }}
              />
              <p
                className="mt-0.5 text-xs text-[rgb(var(--color-text-muted))] line-clamp-2"
                dangerouslySetInnerHTML={{ __html: highlight(snippet, query) }}
              />
              <p className="mt-1 text-[10px] text-[rgb(var(--color-text-muted))] opacity-60">{doc.path}</p>
            </div>
          </button>
        )
      })}
    </div>
  )
}
