import { useEffect } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { useBookmarkStore } from '@/store/useBookmarkStore'

export function useKeyboardShortcuts() {
  const navigateNext = useAppStore((s) => s.navigateNext)
  const navigatePrev = useAppStore((s) => s.navigatePrev)
  const toggleSearch = useAppStore((s) => s.toggleSearch)
  const toggleReaderMode = useAppStore((s) => s.toggleReaderMode)
  const toggleSidebar = useAppStore((s) => s.toggleSidebar)
  const activeDocId = useAppStore((s) => s.activeDocId)
  const docs = useAppStore((s) => s.docs)
  const isSearchOpen = useAppStore((s) => s.isSearchOpen)
  const isBookmarked = useBookmarkStore((s) => s.isBookmarked)
  const addBookmark = useBookmarkStore((s) => s.addBookmark)
  const removeBookmark = useBookmarkStore((s) => s.removeBookmark)

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName.toLowerCase()
      const isEditing = tag === 'input' || tag === 'textarea' || (e.target as HTMLElement).isContentEditable

      if (e.key === 'Escape') {
        useAppStore.getState().isSearchOpen && useAppStore.getState().toggleSearch()
        useAppStore.getState().isReaderMode && useAppStore.getState().toggleReaderMode()
        return
      }

      if (isEditing) return

      if (e.key === 'j' || e.key === 'ArrowRight') { e.preventDefault(); navigateNext() }
      else if (e.key === 'k' || e.key === 'ArrowLeft') { e.preventDefault(); navigatePrev() }
      else if (e.key === '/' && !isSearchOpen) { e.preventDefault(); toggleSearch() }
      else if (e.key === 'r') toggleReaderMode()
      else if (e.key === '[') toggleSidebar()
      else if (e.key === 'b' && activeDocId) {
        const doc = docs.find((d) => d.id === activeDocId)
        if (!doc) return
        if (isBookmarked(activeDocId)) {
          removeBookmark(activeDocId)
        } else {
          addBookmark({
            docId: activeDocId,
            path: doc.path,
            title: doc.frontmatter.title ?? doc.filename,
            scrollY: 0,
          })
        }
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [navigateNext, navigatePrev, toggleSearch, toggleReaderMode, toggleSidebar, activeDocId, docs, isSearchOpen, isBookmarked, addBookmark, removeBookmark])
}
