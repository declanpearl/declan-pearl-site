import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { projects, projectTypes } from '../data/projects'

export default function Projects() {
  const [filter, setFilter] = useState<(typeof projectTypes)[number]>('All')
  const shown = projects.filter((p) => filter === 'All' || p.type === filter)
  return (
    <>
      <PageHeader eyebrow="Independent Projects" title="Things I build and run">A game, education initiatives, and a competition entry.</PageHeader>
      <Section>
        <div className="filters" role="group" aria-label="Filter projects">
          {projectTypes.map((t) => (
            <button key={t} className={`filter ${filter === t ? 'on' : ''}`} onClick={() => setFilter(t)} aria-pressed={filter === t}>{t}</button>
          ))}
        </div>
        <div className="grid grid-2">
          {shown.map((p) => (
            <article className="card project" key={p.id}>
              <div className="row-between"><span className="tag tag-blue">{p.type}</span><span className="muted small">{p.status}</span></div>
              <h3>{p.title}</h3>
              <p className="muted">{p.tagline}</p>
              <p>{p.description}</p>
              {p.detailPage && <Link className="link" to={p.detailPage}>View project <ArrowRight size={14} /></Link>}
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
