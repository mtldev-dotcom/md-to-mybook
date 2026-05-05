interface KbdProps { children: string }

export function Kbd({ children }: KbdProps) {
  return (
    <kbd className="rounded border border-[rgb(var(--color-border))] bg-[rgb(var(--color-surface))] px-1 py-0.5 text-[10px] font-mono text-[rgb(var(--color-text-muted))]">
      {children}
    </kbd>
  )
}
