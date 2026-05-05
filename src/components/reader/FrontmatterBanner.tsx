import { Calendar, Clock, Tag, User } from 'lucide-react'
import { useState } from 'react'
import type { Frontmatter } from '@/types'

interface FrontmatterBannerProps {
  frontmatter: Frontmatter
  wordCount: number
}

export function FrontmatterBanner({ frontmatter, wordCount }: FrontmatterBannerProps) {
  const [expanded, setExpanded] = useState(false)
  const readingTime = Math.max(1, Math.round(wordCount / 200))
  const hasExtra = frontmatter.description || frontmatter.tags?.length

  if (!frontmatter.title && !frontmatter.author && !frontmatter.date) return null

  return (
    <div className="mb-8 pb-6 border-b border-[rgb(var(--color-border))]">
      {frontmatter.title && (
        <h1 className="text-3xl font-bold text-[rgb(var(--color-text))] mb-3 leading-tight">
          {frontmatter.title}
        </h1>
      )}
      <div className="flex flex-wrap items-center gap-4 text-sm text-[rgb(var(--color-text-muted))]">
        {frontmatter.author && (
          <span className="flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" />
            {frontmatter.author}
          </span>
        )}
        {frontmatter.date && (
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {frontmatter.date}
          </span>
        )}
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          {readingTime} min read · {wordCount.toLocaleString()} words
        </span>
      </div>
      {hasExtra && (
        <>
          {expanded && (
            <div className="mt-3 space-y-2">
              {frontmatter.description && (
                <p className="text-sm text-[rgb(var(--color-text-muted))] leading-relaxed">
                  {frontmatter.description}
                </p>
              )}
              {frontmatter.tags?.length && (
                <div className="flex flex-wrap gap-1.5">
                  <Tag className="h-3.5 w-3.5 text-[rgb(var(--color-text-muted))] mt-0.5" />
                  {frontmatter.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[rgb(var(--color-accent))]/10 px-2.5 py-0.5 text-xs text-[rgb(var(--color-accent))]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
          <button
            onClick={() => setExpanded(!expanded)}
            className="mt-2 text-xs text-[rgb(var(--color-accent))] hover:underline"
          >
            {expanded ? 'Show less' : 'Show more'}
          </button>
        </>
      )}
    </div>
  )
}
