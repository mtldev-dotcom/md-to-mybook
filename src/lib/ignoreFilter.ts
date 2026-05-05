import { minimatch } from 'minimatch'

export const DEFAULT_IGNORE_PATTERNS = [
  'node_modules/**',
  '.git/**',
  'dist/**',
  'build/**',
  '.next/**',
  '.nuxt/**',
  'coverage/**',
  '*.min.md',
]

export function shouldIgnore(filePath: string, patterns: string[]): boolean {
  const normalized = filePath.replace(/\\/g, '/')
  return patterns.some(
    (pattern) =>
      minimatch(normalized, pattern, { dot: true, matchBase: true }) ||
      minimatch(normalized, `**/${pattern}`, { dot: true })
  )
}
