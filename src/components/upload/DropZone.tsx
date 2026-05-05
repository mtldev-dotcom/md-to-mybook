import { useState, useCallback, type ReactNode } from 'react'
import { parseFile } from '@/lib/fileParser'
import { useAppStore } from '@/store/useAppStore'
import { shouldIgnore } from '@/lib/ignoreFilter'

interface DropZoneProps {
  children: ReactNode
}

export function DropZone({ children }: DropZoneProps) {
  const [dragging, setDragging] = useState(false)
  const { loadDocs, ignorePatterns } = useAppStore()

  const handleDrop = useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault()
      setDragging(false)
      const files: File[] = []

      const scanEntry = async (entry: FileSystemEntry, prefix = ''): Promise<void> => {
        if (entry.isFile) {
          const fileEntry = entry as FileSystemFileEntry
          await new Promise<void>((resolve) => {
            fileEntry.file((f) => {
              const path = prefix ? `${prefix}/${f.name}` : f.name
              if ((f.name.endsWith('.md') || f.name.endsWith('.mdx')) && !shouldIgnore(path, ignorePatterns)) {
                Object.defineProperty(f, 'webkitRelativePath', { value: path, writable: false })
                files.push(f)
              }
              resolve()
            })
          })
        } else if (entry.isDirectory) {
          const dirEntry = entry as FileSystemDirectoryEntry
          const reader = dirEntry.createReader()
          const entries = await new Promise<FileSystemEntry[]>((resolve) =>
            reader.readEntries(resolve)
          )
          for (const child of entries) await scanEntry(child, `${prefix ? `${prefix}/` : ''}${entry.name}`)
        }
      }

      const items = Array.from(e.dataTransfer.items)
      for (const item of items) {
        const entry = item.webkitGetAsEntry?.()
        if (entry) await scanEntry(entry)
      }

      if (!files.length) return
      const docs = await Promise.all(files.map((f) => parseFile(f, f.webkitRelativePath || f.name)))
      loadDocs(docs)
    },
    [loadDocs, ignorePatterns]
  )

  const handleDragOver = (e: React.DragEvent) => { e.preventDefault(); setDragging(true) }
  const handleDragLeave = (e: React.DragEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false)
  }

  return (
    <div
      className="relative h-full w-full"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {dragging && (
        <div className="absolute inset-0 z-40 flex items-center justify-center rounded-xl border-2 border-dashed border-[rgb(var(--color-accent))] bg-[rgb(var(--color-accent))]/10 backdrop-blur-sm">
          <p className="text-lg font-semibold text-[rgb(var(--color-accent))]">Drop to open</p>
        </div>
      )}
      {children}
    </div>
  )
}
