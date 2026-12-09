import { useState } from 'react'
import { Award as AwardIcon, ChevronDown } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { awardCategories, awards } from '../data/awards'
import { timeline } from '../data/timeline'

export default function Awards() {
  const [cat, setCat] = useState<(typeof awardCategories)[number]>('All')
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const featured = awards.filter((a) => a.featured)
  const shown = awards.filter((a) => !a.featured && (cat === 'All' || a.category === cat))
  const cert = awards.find((a) => a.id === 'adobe-cert')!

  return (
    <>
      <PageHeader eyebrow="Awards & Recognition" title="Awards & recognition">Competitions, certifications, and academic honors.</PageHeader>

      <Section eyebrow="Featured" title="Highlights">
        <div className="grid grid-3">
          {featured.filter((a) => a.id !== 'adobe-cert').map((a) => (
            <div className="card award-big" key={a.id}>
              <span className="tag tag-blue">{a.category}</span>
              <span className="muted small">{a.date}</span>
              <h3>{a.result}</h3>
              <p><strong>{a.title}</strong></p>
              {a.description && <p className="muted">{a.description}</p>}
              {a.caveat && <p className="note">{a.caveat}</p>}
            </div>
          ))}
          <div className="card credential">
            <span className="tag tag-blue">Professional certification</span>
            <h3>{cert.title}</h3>
            <dl>
              <dt>Issuer</dt><dd>Certiport</dd>
              <dt>Date</dt><dd>{cert.date}</dd>
              <dt>Result</dt><dd>{cert.result}</dd>
            </dl>
            <p className="muted small">Credential document can be added to /public/certificates.</p>
          </div>
        </div>
      </Section>

      <Section eyebrow="All awards" title="By category">
        <div className="filters" role="group" aria-label="Filter awards">
          {awardCategories.map((c) => <button key={c} className={`filter ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>)}
        </div>
        <div className="grid grid-3">
          {shown.map((a) => (
            <div className="card" key={a.id}>
              <AwardIcon size={18} className="accent" />
              <h4>{a.title}</h4>
              <div className="strong">{a.result}</div>
              <span className="muted small">{a.date ?? a.category}</span>
              {a.description && <p className="muted small">{a.description}</p>}
            </div>
          ))}
          {shown.length === 0 && <p className="muted">Nothing in this category beyond the featured items above.</p>}
        </div>
      </Section>

      <Section eyebrow="Chronology" title="Master achievement log">
        <p className="muted">Click an entry to expand. Entries show only the precision I actually know (year vs. exact date).</p>
        <ol className="timeline">
          {timeline.map((t, i) => (
            <li key={i}>
              <button className="tl-row" onClick={() => setOpenIdx(openIdx === i ? null : i)} aria-expanded={openIdx === i}>
                <span className="tl-date mono">{t.date}</span>
                <span className="tl-title"><strong>{t.title}</strong><span className="muted small"> · {t.category}</span></span>
                <span className="tag">{t.result}</span>
                <ChevronDown size={16} className={openIdx === i ? 'rot' : ''} />
              </button>
              {openIdx === i && <p className="tl-detail muted">{t.detail ?? 'More details can be added in src/data/timeline.ts.'}</p>}
            </li>
          ))}
        </ol>
      </Section>
    </>
  )
}
