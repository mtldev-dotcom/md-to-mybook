export interface Frontmatter {
  title?: string
  author?: string
  date?: string
  description?: string
  tags?: string[]
  [key: string]: unknown
}

export interface Heading {
  id: string
  text: string
  level: 1 | 2 | 3 | 4 | 5 | 6
}

export interface MarkdownDoc {
  id: string
  filename: string
  path: string
  pathParts: string[]
  rawContent: string
  frontmatter: Frontmatter
  headings: Heading[]
  wordCount: number
  lastModified?: number
}

export type FileNode =
  | { kind: 'folder'; name: string; path: string; children: FileNode[] }
  | { kind: 'doc'; name: string; path: string; docId: string }

export interface Bookmark {
  docId: string
  path: string
  title: string
  scrollY: number
  createdAt: number
}

export type Theme = 'light' | 'dark' | 'system'
export type FontFamily = 'sans' | 'serif' | 'mono'
export type FontSize = 14 | 16 | 18 | 20 | 22
export type SortOrder = 'alpha' | 'folder' | 'date'
