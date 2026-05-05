import { useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'

interface SearchInputProps {
  value: string
  onChange: (v: string) => void
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setTimeout(() => ref.current?.focus(), 50)
  }, [])

  return (
    <div className="flex items-center gap-3 border-b border-[rgb(var(--color-border))] px-4 py-3">
      <Search className="h-4 w-4 shrink-0 text-[rgb(var(--color-text-muted))]" />
      <input
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search documents…"
        className="flex-1 bg-transparent text-sm text-[rgb(var(--color-text))] placeholder:text-[rgb(var(--color-text-muted))] outline-none"
        spellCheck={false}
      />
      {value && (
        <button onClick={() => onChange('')} className="text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
