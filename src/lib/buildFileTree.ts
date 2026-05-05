import type { FileNode, MarkdownDoc } from '@/types'

export function buildFileTree(docs: MarkdownDoc[]): FileNode[] {
  const root: FileNode[] = []
  const folderMap = new Map<string, FileNode & { kind: 'folder' }>()

  function getOrCreateFolder(parts: string[], depth: number): FileNode[] {
    if (depth >= parts.length - 1) return root
    const folderPath = parts.slice(0, depth + 1).join('/')
    if (!folderMap.has(folderPath)) {
      const folder: FileNode & { kind: 'folder' } = {
        kind: 'folder',
        name: parts[depth],
        path: folderPath,
        children: [],
      }
      folderMap.set(folderPath, folder)
      const parent = getOrCreateFolder(parts, depth - 1)
      parent.push(folder)
    }
    return folderMap.get(folderPath)!.children
  }

  for (const doc of docs) {
    const parts = doc.path.replace(/\\/g, '/').split('/')
    if (parts.length === 1) {
      root.push({ kind: 'doc', name: doc.filename, path: doc.path, docId: doc.id })
    } else {
      const parent = getOrCreateFolder(parts, parts.length - 2)
      parent.push({ kind: 'doc', name: doc.filename, path: doc.path, docId: doc.id })
    }
  }

  sortTree(root)
  return root
}

function sortTree(nodes: FileNode[]): void {
  nodes.sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'folder' ? -1 : 1
    return a.name.localeCompare(b.name)
  })
  for (const node of nodes) {
    if (node.kind === 'folder') sortTree(node.children)
  }
}
