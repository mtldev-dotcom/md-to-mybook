import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '@/store/useAppStore'
import { useSettingsStore } from '@/store/useSettingsStore'
import { MarkdownRenderer } from './MarkdownRenderer'
import { FrontmatterBanner } from './FrontmatterBanner'

const variants = {
  enter: (dir: number) => ({ x: dir > 0 ? '6%' : '-6%', opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? '-6%' : '6%', opacity: 0 }),
}

const fontFamilyClasses = {
  sans: 'font-sans',
  serif: 'font-serif',
  mono: 'font-mono',
}

export const BookPage = forwardRef<HTMLDivElement, { docId: string }>(
  function BookPage({ docId }, _ref) {
    const docs = useAppStore((s) => s.docs)
    const direction = useAppStore((s) => s.navigationDirection)
    const { fontFamily, fontSize } = useSettingsStore()

    const doc = docs.find((d) => d.id === docId)
    if (!doc) return null

    return (
      <motion.div
        key={docId}
        custom={direction}
        variants={variants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{ type: 'spring', stiffness: 300, damping: 35 }}
        className="mx-auto max-w-3xl px-6 py-10 md:px-12"
      >
        <article
          className={`prose prose-neutral max-w-none dark:prose-invert ${fontFamilyClasses[fontFamily]}`}
          style={{ fontSize: `${fontSize}px` }}
        >
          <FrontmatterBanner frontmatter={doc.frontmatter} wordCount={doc.wordCount} />
          <MarkdownRenderer content={doc.rawContent} />
        </article>
      </motion.div>
    )
  }
)
