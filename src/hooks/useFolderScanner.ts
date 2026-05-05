import { useAppStore } from '@/store/useAppStore'
import { parseFile } from '@/lib/fileParser'
import { shouldIgnore } from '@/lib/ignoreFilter'

async function walkDirectory(
  handle: FileSystemDirectoryHandle,
  prefix: string,
  patterns: string[],
  results: File[]
): Promise<void> {
  const iterable = handle as unknown as AsyncIterable<FileSystemHandle>
  for await (const entry of iterable) {
    const entryPath = prefix ? `${prefix}/${entry.name}` : entry.name
    if (shouldIgnore(entryPath, patterns)) continue
    if (entry.kind === 'file') {
      if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) {
        const file = await (entry as FileSystemFileHandle).getFile()
        // Attach relative path as a non-writable property
        try {
          Object.defineProperty(file, 'webkitRelativePath', {
            value: entryPath,
            writable: false,
            configurable: true,
          })
        } catch {
          // property already defined — use override path in parseFile
        }
        results.push(file)
      }
    } else if (entry.kind === 'directory') {
      await walkDirectory(entry as FileSystemDirectoryHandle, entryPath, patterns, results)
    }
  }
}

export function useFolderScanner() {
  async function scanFolder(): Promise<void> {
    if (!('showDirectoryPicker' in window)) {
      alert('Your browser does not support folder picking. Please use Chrome or Edge and try drag & drop instead.')
      return
    }
    const { loadDocs, ignorePatterns } = useAppStore.getState()
    try {
      const dirHandle = await (window as Window & typeof globalThis & {
        showDirectoryPicker: () => Promise<FileSystemDirectoryHandle>
      }).showDirectoryPicker()
      const files: File[] = []
      await walkDirectory(dirHandle, '', ignorePatterns, files)
      if (!files.length) {
        alert('No .md files found in that folder (after applying ignore patterns).')
        return
      }
      const docs = await Promise.all(
        files.map((f) => parseFile(f, (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name))
      )
      loadDocs(docs)
    } catch (err) {
      if ((err as Error).name !== 'AbortError') {
        console.error('Folder scan error:', err)
        alert(`Failed to scan folder: ${(err as Error).message}`)
      }
    }
  }

  return { scanFolder }
}
