import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/Button'

export function IgnorePatternEditor() {
  const { ignorePatterns, setIgnorePatterns } = useAppStore()
  const [text, setText] = useState(ignorePatterns.join('\n'))
  const [open, setOpen] = useState(false)

  const save = () => {
    setIgnorePatterns(text.split('\n').map((l) => l.trim()).filter(Boolean))
    setOpen(false)
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="text-xs text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-accent))] underline underline-offset-2"
      >
        Edit ignore patterns
      </button>
    )
  }

  return (
    <div className="rounded-lg border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] p-3 space-y-2">
      <p className="text-xs font-medium text-[rgb(var(--color-text))]">Ignore patterns (one per line)</p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full resize-none rounded-md border border-[rgb(var(--color-border))] bg-[rgb(var(--color-bg))] p-2 text-xs font-mono text-[rgb(var(--color-text))] focus:outline-none focus:ring-1 focus:ring-[rgb(var(--color-accent))]"
        rows={6}
        spellCheck={false}
      />
      <div className="flex gap-2">
        <Button size="sm" variant="solid" onClick={save}>Save</Button>
        <Button size="sm" variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
      </div>
    </div>
  )
}
