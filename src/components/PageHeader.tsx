import type { ReactNode } from 'react'

export default function PageHeader({ eyebrow, title, children, variant }: { eyebrow?: string; title: string; children?: ReactNode; variant?: 'tech' | 'cinema' }) {
  return (
    <section className={`page-header ${variant ?? ''}`}>
      <div className="wrap">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <p className="lede">{children}</p>}
      </div>
    </section>
  )
}
