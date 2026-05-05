import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Bookmark } from '@/types'

interface BookmarkState {
  bookmarks: Bookmark[]
  addBookmark: (b: Omit<Bookmark, 'createdAt'>) => void
  removeBookmark: (docId: string) => void
  isBookmarked: (docId: string) => boolean
  updateScrollY: (docId: string, y: number) => void
}

export const useBookmarkStore = create<BookmarkState>()(
  persist(
    (set, get) => ({
      bookmarks: [],

      addBookmark: (b) =>
        set((s) => ({
          bookmarks: [
            ...s.bookmarks.filter((x) => x.docId !== b.docId),
            { ...b, createdAt: Date.now() },
          ],
        })),

      removeBookmark: (docId) =>
        set((s) => ({ bookmarks: s.bookmarks.filter((b) => b.docId !== docId) })),

      isBookmarked: (docId) => get().bookmarks.some((b) => b.docId === docId),

      updateScrollY: (docId, y) =>
        set((s) => ({
          bookmarks: s.bookmarks.map((b) => (b.docId === docId ? { ...b, scrollY: y } : b)),
        })),
    }),
    { name: 'md-mybook-bookmarks' }
  )
)
