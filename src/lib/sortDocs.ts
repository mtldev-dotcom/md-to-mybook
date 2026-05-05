import type { MarkdownDoc, SortOrder } from '@/types'

export function sortDocs(docs: MarkdownDoc[], order: SortOrder): MarkdownDoc[] {
  const copy = [...docs]
  switch (order) {
    case 'alpha':
      return copy.sort((a, b) => a.filename.localeCompare(b.filename))
    case 'folder':
      return copy.sort((a, b) => a.path.localeCompare(b.path))
    case 'date':
      return copy.sort((a, b) => (b.lastModified ?? 0) - (a.lastModified ?? 0))
    default:
      return copy
  }
}
