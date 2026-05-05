import { useRef, useState } from 'react'
import { FileText, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { parseFile } from '@/lib/fileParser'
import { useAppStore } from '@/store/useAppStore'

export function FilePickerButton() {
  const inputRef = useRef<HTMLInputElement>(null)
  const loadDocs = useAppStore((s) => s.loadDocs)
  const [loading, setLoading] = useState(false)

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []).filter(
      (f) => f.name.endsWith('.md') || f.name.endsWith('.mdx')
    )
    e.target.value = ''
    if (!files.length) return
    setLoading(true)
    try {
      const docs = await Promise.all(files.map((f) => parseFile(f)))
      loadDocs(docs)
    } catch (err) {
      console.error('Failed to parse files:', err)
      alert(`Failed to load files: ${(err as Error).message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".md,.mdx"
        multiple
        className="hidden"
        onChange={handleChange}
      />
      <Button variant="outline" onClick={() => inputRef.current?.click()} disabled={loading}>
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileText className="h-4 w-4" />}
        Open files
      </Button>
    </>
  )
}
