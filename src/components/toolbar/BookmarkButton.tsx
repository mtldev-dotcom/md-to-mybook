import { Bookmark, BookmarkCheck } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { useBookmarkStore } from '@/store/useBookmarkStore'
import { Button } from '@/components/ui/Button'
import { Tooltip } from '@/components/ui/Tooltip'

export function BookmarkButton() {
  const activeDocId = useAppStore((s) => s.activeDocId)
  const docs = useAppStore((s) => s.docs)
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarkStore()

  if (!activeDocId) return null
  const doc = docs.find((d) => d.id === activeDocId)
  if (!doc) return null

  const bookmarked = isBookmarked(activeDocId)

  const toggle = () => {
    if (bookmarked) {
      removeBookmark(activeDocId)
    } else {
      addBookmark({
        docId: activeDocId,
        path: doc.path,
        title: doc.frontmatter.title ?? doc.filename,
        scrollY: 0,
      })
    }
  }

  return (
    <Tooltip content={bookmarked ? 'Remove bookmark (b)' : 'Bookmark (b)'} side="bottom">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggle}
        aria-label={bookmarked ? 'Remove bookmark' : 'Add bookmark'}
        className={bookmarked ? 'text-[rgb(var(--color-accent))]' : ''}
      >
        {bookmarked ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
      </Button>
    </Tooltip>
  )
}
