import { forwardRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { BookPage } from '@/components/reader/BookPage'
import { ReadingProgressBar } from '@/components/reader/ReadingProgressBar'
import { EmptyState } from '@/components/ui/EmptyState'
import { useReadingProgress } from '@/hooks/useReadingProgress'

export const ReaderPane = forwardRef<HTMLDivElement>(
  function ReaderPane(_props, ref) {
    const docs = useAppStore((s) => s.docs)
    const activeDocId = useAppStore((s) => s.activeDocId)
    const { ref: progressRef, progress } = useReadingProgress()

    const mergedRef = (node: HTMLDivElement | null) => {
      progressRef.current = node
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    }

    if (!docs.length) {
      return (
        <main className="flex-1 overflow-hidden">
          <EmptyState />
        </main>
      )
    }

    return (
      <main className="flex-1 overflow-hidden relative">
        <ReadingProgressBar progress={progress} />
        <div ref={mergedRef} className="h-full overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait" initial={false}>
            {activeDocId && <BookPage key={activeDocId} docId={activeDocId} />}
          </AnimatePresence>
        </div>
      </main>
    )
  }
)
