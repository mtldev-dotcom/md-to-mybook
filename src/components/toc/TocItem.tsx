import { memo } from 'react'
import type { Heading } from '@/types'

interface TocItemProps {
  heading: Heading
  isActive: boolean
  containerRef: React.RefObject<HTMLElement | null>
}

export const TocItem = memo(function TocItem({ heading, isActive, containerRef }: TocItemProps) {
  const indent = (heading.level - 1) * 10

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault()
    const el = document.getElementById(heading.id)
    if (el && containerRef.current) {
      containerRef.current.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth',
      })
    }
  }

  return (
    <a
      href={`#${heading.id}`}
      onClick={handleClick}
      className={`block truncate rounded-md py-0.5 text-xs transition-colors leading-5 ${
        isActive
          ? 'text-[rgb(var(--color-accent))] font-medium'
          : 'text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))]'
      }`}
      style={{ paddingLeft: `${4 + indent}px` }}
    >
      {heading.text}
    </a>
  )
})
