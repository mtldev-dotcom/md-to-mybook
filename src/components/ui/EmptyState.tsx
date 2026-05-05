import { BookOpen } from 'lucide-react'
import { FilePickerButton } from '@/components/upload/FilePickerButton'
import { FolderPickerButton } from '@/components/upload/FolderPickerButton'

export function EmptyState() {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="rounded-2xl bg-[rgb(var(--color-surface))] p-6">
        <BookOpen className="h-12 w-12 text-[rgb(var(--color-accent))]" strokeWidth={1.5} />
      </div>
      <div>
        <h1 className="text-2xl font-semibold text-[rgb(var(--color-text))]">mybook</h1>
        <p className="mt-2 text-[rgb(var(--color-text-muted))] text-sm max-w-xs">
          Drop Markdown files here, or pick files and folders to start reading.
        </p>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        <FilePickerButton />
        <FolderPickerButton />
      </div>
      <div className="text-xs text-[rgb(var(--color-text-muted))] space-y-1">
        <p>Keyboard shortcuts: <kbd className="font-mono text-[rgb(var(--color-accent))]">/</kbd> search · <kbd className="font-mono text-[rgb(var(--color-accent))]">j</kbd><kbd className="font-mono text-[rgb(var(--color-accent))]">k</kbd> navigate · <kbd className="font-mono text-[rgb(var(--color-accent))]">b</kbd> bookmark</p>
        <p>Files never leave your device.</p>
      </div>
    </div>
  )
}
