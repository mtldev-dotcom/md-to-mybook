let initialized = false

export async function renderMermaid(id: string, code: string): Promise<string> {
  const mermaid = (await import('mermaid')).default
  if (!initialized) {
    mermaid.initialize({
      startOnLoad: false,
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'default',
      securityLevel: 'loose',
    })
    initialized = true
  }
  const { svg } = await mermaid.render(id, code)
  return svg
}
