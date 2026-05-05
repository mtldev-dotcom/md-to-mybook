import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import { CodeBlock } from './CodeBlock'
import { useState } from 'react'
import { Modal } from '@/components/ui/Modal'

interface MarkdownRendererProps {
  content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)

  return (
    <>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkFrontmatter]}
        rehypePlugins={[
          rehypeSlug,
          [rehypeAutolinkHeadings, { behavior: 'wrap' }],
          [rehypeHighlight, { ignoreMissing: true }],
        ]}
        components={{
          code: ({ children, className, ...props }) => (
            <CodeBlock className={className} {...props}>
              {children}
            </CodeBlock>
          ),
          pre: ({ children }) => <>{children}</>,
          img: ({ src, alt }) => (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              className="max-w-full rounded-lg cursor-zoom-in"
              onClick={() => src && setLightboxSrc(src)}
            />
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target={href?.startsWith('http') ? '_blank' : undefined}
              rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="text-[rgb(var(--color-accent))] underline underline-offset-2 hover:opacity-80"
            >
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
      <Modal open={!!lightboxSrc} onClose={() => setLightboxSrc(null)}>
        <div className="flex items-center justify-center" onClick={() => setLightboxSrc(null)}>
          <img src={lightboxSrc ?? ''} alt="Lightbox" className="max-h-[80vh] max-w-full rounded-xl shadow-2xl" />
        </div>
      </Modal>
    </>
  )
}
