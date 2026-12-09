import { Check, Circle } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { powerOfInfluence as poi, scienceOlympiad as so } from '../data/research'

export default function Research() {
  return (
    <>
      <PageHeader eyebrow="Research & Academic Competitions" title="Research">Behavioral psychology research and Science Olympiad.</PageHeader>

      <Section eyebrow="Research project" title={poi.title}>
        <div className="row-between"><span className="tag tag-blue">{poi.status}</span><span className="muted">{poi.year} · {poi.team.join(' & ')}</span></div>
        <div className="two-col" style={{ marginTop: 24 }}>
          <div className="prose">
            <h3>Research question</h3><p>{poi.question}</p>
            <h3>Background</h3><p>{poi.background}</p>
            <h3>Focus areas</h3><div className="chips">{poi.focus.map((f) => <span className="chip" key={f}>{f}</span>)}</div>
          </div>
          <aside className="card">
            <h3>Methodology & progress</h3>
            <ul className="steps">
              {poi.methodology.map((m) => (
                <li key={m.step}>{m.done ? <Check size={16} className="accent" /> : <Circle size={16} className="muted" />}<div><strong>{m.step}</strong><br /><span className="muted small">{m.detail}</span></div></li>
              ))}
            </ul>
          </aside>
        </div>
        <div className="card" style={{ marginTop: 24 }}>
          <h3>Findings</h3>
          <p className="muted">{poi.findings ?? 'No results yet — human-participant data collection is still in progress. Findings and visualizations will be added when real data is available.'}</p>
        </div>
      </Section>

      <Section eyebrow="Academic competition" title="Science Olympiad">
        <div className="grid grid-3">
          {so.placements.map((p) => <div className="card" key={p.label}><span className="muted small">{p.label}</span><div className="big">{p.result}</div></div>)}
        </div>
        <h3 className="sub">Astronomy study materials</h3>
        <p className="muted">Supplementary notes I developed covering:</p>
        <div className="chips">{so.astronomyTopics.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
        {so.materials.length === 0 && <p className="muted small" style={{ marginTop: 16 }}>Notes and presentations can be added in <code>src/data/research.ts</code>.</p>}
      </Section>
    </>
  )
}
