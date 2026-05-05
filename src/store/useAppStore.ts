import { create } from 'zustand'
import type { FileNode, MarkdownDoc } from '@/types'
import { buildFileTree } from '@/lib/buildFileTree'
import { sortDocs } from '@/lib/sortDocs'
import { DEFAULT_IGNORE_PATTERNS } from '@/lib/ignoreFilter'
import { useSettingsStore } from './useSettingsStore'

interface AppState {
  docs: MarkdownDoc[]
  activeDocId: string | null
  navigationDirection: 1 | -1
  fileTree: FileNode[]
  ignorePatterns: string[]
  isSearchOpen: boolean
  isReaderMode: boolean
  isSidebarOpen: boolean
  recentDocIds: string[]

  loadDocs: (incoming: MarkdownDoc[]) => void
  setActiveDoc: (id: string) => void
  navigateNext: () => void
  navigatePrev: () => void
  toggleSearch: () => void
  toggleReaderMode: () => void
  toggleSidebar: () => void
  clearAll: () => void
  setIgnorePatterns: (patterns: string[]) => void
}

export const useAppStore = create<AppState>((set, get) => ({
  docs: [],
  activeDocId: null,
  navigationDirection: 1,
  fileTree: [],
  ignorePatterns: DEFAULT_IGNORE_PATTERNS,
  isSearchOpen: false,
  isReaderMode: false,
  isSidebarOpen: true,
  recentDocIds: [],

  loadDocs: (incoming) => {
    const { sortOrder } = useSettingsStore.getState()
    const existing = get().docs
    const merged = [...existing]
    for (const doc of incoming) {
      if (!merged.find((d) => d.id === doc.id)) merged.push(doc)
    }
    const sorted = sortDocs(merged, sortOrder)
    const fileTree = buildFileTree(sorted)
    const activeDocId = get().activeDocId ?? sorted[0]?.id ?? null
    set({ docs: sorted, fileTree, activeDocId })
  },

  setActiveDoc: (id) => {
    const { activeDocId, recentDocIds, docs } = get()
    if (activeDocId === id) return
    const sortedDocs = docs
    const currentIndex = sortedDocs.findIndex((d) => d.id === activeDocId)
    const nextIndex = sortedDocs.findIndex((d) => d.id === id)
    const direction: 1 | -1 = nextIndex >= currentIndex ? 1 : -1
    const recent = [id, ...recentDocIds.filter((r) => r !== id)].slice(0, 5)
    set({ activeDocId: id, navigationDirection: direction, recentDocIds: recent })
  },

  navigateNext: () => {
    const { docs, activeDocId } = get()
    const i = docs.findIndex((d) => d.id === activeDocId)
    if (i < docs.length - 1) get().setActiveDoc(docs[i + 1].id)
  },

  navigatePrev: () => {
    const { docs, activeDocId } = get()
    const i = docs.findIndex((d) => d.id === activeDocId)
    if (i > 0) get().setActiveDoc(docs[i - 1].id)
  },

  toggleSearch: () => set((s) => ({ isSearchOpen: !s.isSearchOpen })),
  toggleReaderMode: () => set((s) => ({ isReaderMode: !s.isReaderMode })),
  toggleSidebar: () => set((s) => ({ isSidebarOpen: !s.isSidebarOpen })),

  clearAll: () =>
    set({
      docs: [],
      activeDocId: null,
      fileTree: [],
      recentDocIds: [],
      isSearchOpen: false,
      isReaderMode: false,
    }),

  setIgnorePatterns: (patterns) => set({ ignorePatterns: patterns }),
}))
