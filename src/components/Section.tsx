import type { ReactNode } from 'react'

export default function Section({ title, eyebrow, children, id }: { title?: string; eyebrow?: string; children: ReactNode; id?: string }) {
  return (
    <section className="section" id={id}>
      <div className="wrap">
        {(eyebrow || title) && (
          <div className="section-head">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
