import { useState, useEffect } from 'react'
import { Modal } from '@/components/ui/Modal'
import { SearchInput } from './SearchInput'
import { SearchResults } from './SearchResults'
import { useSearch } from '@/hooks/useSearch'
import { useAppStore } from '@/store/useAppStore'
import { Kbd } from '@/components/ui/Kbd'

export function SearchModal() {
  const isOpen = useAppStore((s) => s.isSearchOpen)
  const toggleSearch = useAppStore((s) => s.toggleSearch)
  const { query, setQuery, results } = useSearch()
  const [activeIndex, setActiveIndex] = useState(0)
  const setActiveDoc = useAppStore((s) => s.setActiveDoc)

  useEffect(() => {
    if (!isOpen) setQuery('')
  }, [isOpen, setQuery])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!isOpen) return
      if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIndex((i) => Math.min(i + 1, results.length - 1)) }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIndex((i) => Math.max(i - 1, 0)) }
      else if (e.key === 'Enter' && results[activeIndex]) {
        setActiveDoc(results[activeIndex].item.id)
        toggleSearch()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, results, activeIndex, setActiveDoc, toggleSearch])

  return (
    <Modal open={isOpen} onClose={toggleSearch}>
      <div className="rounded-xl border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] shadow-2xl overflow-hidden">
        <SearchInput value={query} onChange={setQuery} />
        <SearchResults results={results} query={query} onSelect={toggleSearch} activeIndex={activeIndex} />
        <div className="border-t border-[rgb(var(--color-border))] px-4 py-2 flex items-center gap-3 text-xs text-[rgb(var(--color-text-muted))]">
          <span className="flex items-center gap-1"><Kbd>↑</Kbd><Kbd>↓</Kbd> navigate</span>
          <span className="flex items-center gap-1"><Kbd>↵</Kbd> open</span>
          <span className="flex items-center gap-1"><Kbd>Esc</Kbd> close</span>
        </div>
      </div>
    </Modal>
  )
}
