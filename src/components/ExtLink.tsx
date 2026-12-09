import type { ReactNode } from 'react'
import { ArrowUpRight, Clock } from 'lucide-react'

// Renders a working external link, or an honest "coming soon" chip when url is null.
export default function ExtLink({ href, children, soon = 'Link coming soon', className = 'btn' }: { href: string | null | undefined; children: ReactNode; soon?: string; className?: string }) {
  if (!href) {
    return (
      <span className={`${className} disabled`} aria-disabled="true">
        <Clock size={15} /> {children} — {soon}
      </span>
    )
  }
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children} <ArrowUpRight size={15} />
    </a>
  )
}
