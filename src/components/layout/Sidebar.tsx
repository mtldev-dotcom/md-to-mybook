import { motion, AnimatePresence } from 'framer-motion'
import { BookOpen, X, Clock } from 'lucide-react'
import { FileTree } from '@/components/navigation/FileTree'
import { SortControls } from '@/components/navigation/SortControls'
import { FilePickerButton } from '@/components/upload/FilePickerButton'
import { FolderPickerButton } from '@/components/upload/FolderPickerButton'
import { IgnorePatternEditor } from '@/components/upload/IgnorePatternEditor'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'

export function Sidebar() {
  const { isSidebarOpen, toggleSidebar, docs, recentDocIds, setActiveDoc, activeDocId } = useAppStore()

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 260, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 35 }}
          className="flex flex-col border-r border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] overflow-hidden shrink-0"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-[rgb(var(--color-border))]">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[rgb(var(--color-accent))]" />
              <span className="text-sm font-semibold text-[rgb(var(--color-text))]">mybook</span>
            </div>
            <Tooltip content="Hide sidebar ([)" side="right">
              <Button variant="ghost" size="icon" onClick={toggleSidebar} aria-label="Close sidebar">
                <X className="h-3.5 w-3.5" />
              </Button>
            </Tooltip>
          </div>

          {/* Upload controls */}
          <div className="px-3 py-2 border-b border-[rgb(var(--color-border))] flex flex-wrap gap-1.5">
            <FilePickerButton />
            <FolderPickerButton />
          </div>

          {/* Content */}
          {docs.length > 0 ? (
            <div className="flex-1 overflow-y-auto">
              {/* Sort controls */}
              <div className="border-b border-[rgb(var(--color-border))]">
                <SortControls />
              </div>

              {/* Recently viewed */}
              {recentDocIds.length > 1 && (
                <div className="border-b border-[rgb(var(--color-border))] py-1">
                  <p className="px-3 py-1 text-[10px] uppercase tracking-wider text-[rgb(var(--color-text-muted))] font-semibold flex items-center gap-1">
                    <Clock className="h-3 w-3" /> Recent
                  </p>
                  {recentDocIds.slice(0, 5).map((id) => {
                    const doc = docs.find((d) => d.id === id)
                    if (!doc) return null
                    return (
                      <button
                        key={id}
                        onClick={() => setActiveDoc(id)}
                        className={`w-full text-left px-3 py-1 text-xs truncate transition-colors ${
                          activeDocId === id
                            ? 'text-[rgb(var(--color-accent))]'
                            : 'text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]'
                        }`}
                      >
                        {doc.frontmatter.title ?? doc.filename.replace(/\.mdx?$/, '')}
                      </button>
                    )
                  })}
                </div>
              )}

              {/* File tree */}
              <div className="p-2">
                <FileTree />
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 p-4">
              <p className="text-xs text-[rgb(var(--color-text-muted))] text-center">
                Open files or a folder to get started
              </p>
              <IgnorePatternEditor />
            </div>
          )}

          {docs.length > 0 && (
            <div className="border-t border-[rgb(var(--color-border))] px-3 py-2">
              <IgnorePatternEditor />
              <p className="mt-1 text-[10px] text-[rgb(var(--color-text-muted))]">
                {docs.length} file{docs.length !== 1 ? 's' : ''} loaded
              </p>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
