import { useSettingsStore } from '@/store/useSettingsStore'
import { useAppStore } from '@/store/useAppStore'
import { buildFileTree } from '@/lib/buildFileTree'
import { sortDocs } from '@/lib/sortDocs'
import type { SortOrder } from '@/types'

const options: { value: SortOrder; label: string }[] = [
  { value: 'folder', label: 'Path' },
  { value: 'alpha', label: 'Name' },
  { value: 'date', label: 'Date' },
]

export function SortControls() {
  const { sortOrder, setSortOrder } = useSettingsStore()
  const { docs } = useAppStore()

  const handleChange = (order: SortOrder) => {
    setSortOrder(order)
    const sorted = sortDocs(docs, order)
    const fileTree = buildFileTree(sorted)
    useAppStore.setState({ docs: sorted, fileTree })
  }

  return (
    <div className="flex items-center gap-1 px-3 py-1.5">
      <span className="text-[10px] text-[rgb(var(--color-text-muted))] uppercase tracking-wider mr-1">Sort</span>
      {options.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => handleChange(value)}
          className={`rounded px-2 py-0.5 text-xs transition-colors ${
            sortOrder === value
              ? 'bg-[rgb(var(--color-accent))]/15 text-[rgb(var(--color-accent))]'
              : 'text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  )
}
