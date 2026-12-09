import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import ExtLink from '../components/ExtLink'
import Placeholder from '../components/Placeholder'
import { projects } from '../data/projects'

export default function Race270() {
  const p = projects.find((x) => x.id === 'race-to-270')!
  return (
    <>
      <PageHeader eyebrow="Game · In development" title="Race to 270">{p.tagline}</PageHeader>
      <Section>
        <div className="two-col">
          <div className="prose">
            <p>{p.description}</p>
            <div className="btn-row"><ExtLink href={p.url} className="btn primary">Play on Roblox</ExtLink></div>
          </div>
          <Placeholder label="Game logo / key art" note="Add /public/logos/race-to-270.png" />
        </div>
      </Section>
      <Section eyebrow="My role" title="What I worked on">
        <div className="chips">{p.role!.map((r) => <span className="chip" key={r}>{r}</span>)}</div>
      </Section>
      <Section eyebrow="Development" title="Built so far">
        <ul className="check-list">{p.features!.map((f) => <li key={f}>{f}</li>)}</ul>
      </Section>
      <Section eyebrow="Roadmap" title="Planned gameplay concepts">
        <p className="muted">These are planned concepts. They should not be read as finished features.</p>
        <div className="chips">{p.planned!.map((f) => <span className="chip dashed" key={f}>{f}</span>)}</div>
      </Section>
      <Section eyebrow="Gallery" title="Screenshots & video">
        <div className="grid grid-3">
          {[1, 2, 3].map((n) => <Placeholder key={n} label={`Screenshot ${n}`} note="Upload real gameplay screenshots" />)}
        </div>
        <p style={{ marginTop: 24 }}><Link className="link" to="/projects">← All projects</Link></p>
      </Section>
    </>
  )
}
