import { useEffect, useId, useRef, useState } from 'react'
import { renderMermaid } from '@/lib/mermaidLoader'

export function MermaidBlock({ code }: { code: string }) {
  const id = useId().replace(/:/g, '')
  const ref = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    renderMermaid(`mermaid-${id}`, code)
      .then((svg) => { if (ref.current) ref.current.innerHTML = svg })
      .catch((e) => setError(String(e)))
  }, [code, id])

  if (error) {
    return (
      <pre className="rounded-lg bg-red-50 p-4 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
        {error}
      </pre>
    )
  }

  return <div ref={ref} className="my-4 flex justify-center overflow-x-auto" />
}
