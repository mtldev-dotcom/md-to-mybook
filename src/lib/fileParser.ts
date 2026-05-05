import type { Frontmatter, Heading, MarkdownDoc } from '@/types'

function hashString(str: string): string {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) + hash) ^ str.charCodeAt(i)
    hash = hash >>> 0
  }
  return hash.toString(36)
}

function parseYamlFrontmatter(yaml: string): Frontmatter {
  const result: Frontmatter = {}
  const lines = yaml.split('\n')
  let currentKey: string | null = null
  let arrayValues: string[] = []
  let inArray = false

  for (const line of lines) {
    const arrayItemMatch = /^  - (.+)$/.exec(line)
    const keyValueMatch = /^(\w[\w-]*)\s*:\s*(.*)$/.exec(line)

    if (arrayItemMatch && inArray && currentKey) {
      arrayValues.push(arrayItemMatch[1].trim().replace(/^["']|["']$/g, ''))
      continue
    }

    if (inArray && currentKey) {
      result[currentKey] = arrayValues
      inArray = false
      arrayValues = []
      currentKey = null
    }

    if (!keyValueMatch) continue
    const key = keyValueMatch[1]
    const val = keyValueMatch[2].trim()

    if (val === '' || val === '[]') {
      currentKey = key
      inArray = true
      arrayValues = []
    } else {
      result[key] = val.replace(/^["']|["']$/g, '')
    }
  }

  if (inArray && currentKey) result[currentKey] = arrayValues

  return result
}

function parseFrontmatter(raw: string): { data: Frontmatter; content: string } {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!match) return { data: {}, content: raw }
  return { data: parseYamlFrontmatter(match[1]), content: match[2] }
}

function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = []
  const slugMap = new Map<string, number>()

  for (const line of content.split('\n')) {
    const match = /^(#{1,6})\s+(.+)$/.exec(line)
    if (!match) continue
    const level = match[1].length as Heading['level']
    const text = match[2].replace(/[*_`[\]]/g, '').trim()
    const baseId = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '')
    const count = slugMap.get(baseId) ?? 0
    const id = count === 0 ? baseId : `${baseId}-${count}`
    slugMap.set(baseId, count + 1)
    if (id) headings.push({ id, text, level })
  }
  return headings
}

export async function parseFile(file: File, overridePath?: string): Promise<MarkdownDoc> {
  const raw = await file.text()
  const { data, content } = parseFrontmatter(raw)
  const path = overridePath ?? (file.webkitRelativePath || file.name)
  const pathParts = path.replace(/\\/g, '/').split('/')
  const wordCount = content.split(/\s+/).filter(Boolean).length

  return {
    id: hashString(path) || hashString(file.name + file.lastModified),
    filename: file.name,
    path,
    pathParts,
    rawContent: content,
    frontmatter: data,
    headings: extractHeadings(content),
    wordCount,
    lastModified: file.lastModified,
  }
}
