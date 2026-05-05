import { useEffect, useRef, useState } from 'react'
import type { Heading } from '@/types'

export function useTableOfContents(headings: Heading[], containerRef: React.RefObject<HTMLElement | null>) {
  const [activeId, setActiveId] = useState<string>('')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current?.disconnect()
    if (!headings.length) return

    const container = containerRef.current
    const root = container ?? undefined

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
            break
          }
        }
      },
      { root, rootMargin: '-10% 0px -80% 0px', threshold: 0 }
    )

    const els = headings
      .map((h) => document.getElementById(h.id))
      .filter(Boolean) as HTMLElement[]

    for (const el of els) observerRef.current.observe(el)

    return () => observerRef.current?.disconnect()
  }, [headings, containerRef])

  return activeId
}
