import { memo, useState } from 'react'
import { ChevronRight, FileText, Folder, FolderOpen } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { useBookmarkStore } from '@/store/useBookmarkStore'
import type { FileNode } from '@/types'

interface FileTreeNodeProps {
  node: FileNode
  depth?: number
}

export const FileTreeNode = memo(function FileTreeNode({ node, depth = 0 }: FileTreeNodeProps) {
  const [open, setOpen] = useState(depth === 0)
  const { activeDocId, setActiveDoc } = useAppStore()
  const isBookmarked = useBookmarkStore((s) => s.isBookmarked)

  if (node.kind === 'folder') {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-sm text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-surface))] hover:text-[rgb(var(--color-text))] transition-colors"
          style={{ paddingLeft: `${8 + depth * 12}px` }}
        >
          <ChevronRight
            className={`h-3 w-3 shrink-0 transition-transform ${open ? 'rotate-90' : ''}`}
          />
          {open ? <FolderOpen className="h-3.5 w-3.5 shrink-0" /> : <Folder className="h-3.5 w-3.5 shrink-0" />}
          <span className="truncate">{node.name}</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              {node.children.map((child) => (
                <FileTreeNode key={child.path} node={child} depth={depth + 1} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  const isActive = activeDocId === node.docId
  const bookmarked = isBookmarked(node.docId)

  return (
    <button
      onClick={() => setActiveDoc(node.docId)}
      className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-sm transition-colors ${
        isActive
          ? 'bg-[rgb(var(--color-accent))]/15 text-[rgb(var(--color-accent))]'
          : 'text-[rgb(var(--color-text-muted))] hover:bg-[rgb(var(--color-surface))] hover:text-[rgb(var(--color-text))]'
      }`}
      style={{ paddingLeft: `${8 + depth * 12}px` }}
    >
      <FileText className="h-3.5 w-3.5 shrink-0" />
      <span className="truncate flex-1 text-left">
        {node.name.replace(/\.mdx?$/, '')}
      </span>
      {bookmarked && <span className="text-[rgb(var(--color-accent))] text-xs">★</span>}
    </button>
  )
})
