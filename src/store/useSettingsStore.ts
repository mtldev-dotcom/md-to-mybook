import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FontFamily, FontSize, SortOrder, Theme } from '@/types'

interface SettingsState {
  theme: Theme
  fontFamily: FontFamily
  fontSize: FontSize
  sortOrder: SortOrder
  isTocOpen: boolean

  setTheme: (t: Theme) => void
  setFontFamily: (f: FontFamily) => void
  setFontSize: (s: FontSize) => void
  setSortOrder: (o: SortOrder) => void
  toggleToc: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'system',
      fontFamily: 'sans',
      fontSize: 16,
      sortOrder: 'folder',
      isTocOpen: true,

      setTheme: (theme) => set({ theme }),
      setFontFamily: (fontFamily) => set({ fontFamily }),
      setFontSize: (fontSize) => set({ fontSize }),
      setSortOrder: (sortOrder) => set({ sortOrder }),
      toggleToc: () => set((s) => ({ isTocOpen: !s.isTocOpen })),
    }),
    { name: 'md-mybook-settings' }
  )
)
