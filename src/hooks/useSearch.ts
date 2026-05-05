import { useMemo, useState } from 'react'
import Fuse, { type FuseResult } from 'fuse.js'
import { useAppStore } from '@/store/useAppStore'
import type { MarkdownDoc } from '@/types'

export function useSearch() {
  const docs = useAppStore((s) => s.docs)
  const [query, setQuery] = useState('')

  const fuse = useMemo(
    () =>
      new Fuse(docs, {
        keys: [
          { name: 'frontmatter.title', weight: 3 },
          { name: 'filename', weight: 2 },
          { name: 'rawContent', weight: 1 },
        ],
        includeMatches: true,
        threshold: 0.35,
        minMatchCharLength: 2,
        ignoreLocation: true,
      }),
    [docs]
  )

  const results: FuseResult<MarkdownDoc>[] = useMemo(() => {
    if (!query.trim()) return []
    return fuse.search(query).slice(0, 20)
  }, [fuse, query])

  return { query, setQuery, results }
}
