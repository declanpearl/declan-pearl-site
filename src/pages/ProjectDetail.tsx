import { Link, useParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import ExtLink from '../components/ExtLink'
import Placeholder from '../components/Placeholder'
import { projects } from '../data/projects'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { id } = useParams()
  const p = projects.find((x) => x.id === id)
  if (!p) return <NotFound />
  return (
    <>
      <PageHeader eyebrow={`${p.type} · ${p.status}`} title={p.title}>{p.tagline}</PageHeader>
      <Section>
        <div className="two-col">
          <div className="prose">
            <p>{p.description}</p>
            {p.id === 'civics-in-focus' && <p className="note">Civics in Focus is educational and nonpartisan; it does not endorse any political party.</p>}
            {p.id === 'cyberlearn' && <p className="note">CyberLearn is a separate project from CyberSense.</p>}
            {p.id === 'cybersense' && <p className="note">CyberSense is separate from CyberLearn. No public account or site link has been published yet.</p>}
            {p.features && <><h3>Content areas</h3><ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul></>}
            {p.planned && <><h3>Planned</h3><ul>{p.planned.map((f) => <li key={f}>{f}</li>)}</ul></>}
            <div className="btn-row">
              {p.url ? <ExtLink href={p.url}>Visit</ExtLink> : <ExtLink href={null}>Public link</ExtLink>}
            </div>
          </div>
          <Placeholder label="Project imagery" note={`Add images to /public/images and reference them for ${p.title}.`} />
        </div>
        <p style={{ marginTop: 32 }}><Link className="link" to="/projects">← All projects</Link></p>
      </Section>
    </>
  )
}
