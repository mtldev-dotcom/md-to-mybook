import { useState, type ComponentProps } from 'react'
import { Check, Copy } from 'lucide-react'
import { MermaidBlock } from './MermaidBlock'

type CodeProps = ComponentProps<'code'> & { inline?: boolean }

export function CodeBlock({ children, className, inline, ...props }: CodeProps) {
  const [copied, setCopied] = useState(false)
  const lang = /language-(\w+)/.exec(className ?? '')?.[1] ?? ''
  const code = String(children).replace(/\n$/, '')

  if (inline) {
    return (
      <code
        className="rounded bg-[rgb(var(--color-surface))] px-1.5 py-0.5 text-[0.875em] font-mono text-[rgb(var(--color-accent))]"
        {...props}
      >
        {children}
      </code>
    )
  }

  if (lang === 'mermaid') {
    return <MermaidBlock code={code} />
  }

  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="group relative my-4 rounded-xl overflow-hidden border border-[rgb(var(--color-border))]">
      {lang && (
        <div className="flex items-center justify-between border-b border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] px-4 py-2">
          <span className="text-xs font-mono text-[rgb(var(--color-text-muted))]">{lang}</span>
          <button
            onClick={copy}
            className="flex items-center gap-1 rounded px-2 py-0.5 text-xs text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))] transition-colors"
          >
            {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      )}
      {!lang && (
        <button
          onClick={copy}
          className="absolute right-3 top-3 hidden group-hover:flex items-center gap-1 rounded-md bg-[rgb(var(--color-surface))] px-2 py-1 text-xs text-[rgb(var(--color-text-muted))] hover:text-[rgb(var(--color-text))] border border-[rgb(var(--color-border))] transition-colors z-10"
        >
          {copied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
        </button>
      )}
      <pre className="overflow-x-auto bg-[rgb(var(--color-surface))] p-4 text-sm">
        <code className={className} {...props}>{children}</code>
      </pre>
    </div>
  )
}
