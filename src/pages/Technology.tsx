import { Link } from 'react-router-dom'
import { Terminal, Flag } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { awards } from '../data/awards'
import { ciscoTraining, skills } from '../data/skills'
import { timeline } from '../data/timeline'

export default function Technology() {
  const ctf = awards.find((a) => a.id === 'alamo-ctf')!
  const comps = timeline.filter((t) => ['Cybersecurity', 'Summer Program'].includes(t.category) && /CTF|CyberHacks/.test(t.title))
  return (
    <div className="tech">
      <PageHeader eyebrow="$ technology --cybersecurity" title="Technology & Cybersecurity" variant="tech">Competitions, training, and technical skills.</PageHeader>

      <Section eyebrow="Featured" title="Alamo CTF at ACEA">
        <div className="card feature-card">
          <Flag className="accent" size={28} />
          <div>
            <span className="tag tag-blue">{ctf.date}</span>
            <h3>{ctf.result}</h3>
            <p>{ctf.description}</p>
            <ul>{ctf.details!.map((d) => <li key={d}>{d}</li>)}</ul>
            <p className="note">{ctf.caveat}</p>
          </div>
        </div>
      </Section>

      <Section eyebrow="Competitions" title="CyberPatriot & CTF">
        <div className="grid grid-2">
          <div className="card">
            <h3>CyberPatriot</h3>
            <p>Founder and competitor on Roosevelt’s first JV team since 8th grade. Challenges involve system administration, operating systems, and network security.</p>
            <p className="muted">Goals: advance to higher levels, pursue Nationals qualification, strengthen Windows and Linux administration. <Link to="/leadership" className="link">Details</Link></p>
          </div>
          <div className="card">
            <h3>Capture the Flag</h3>
            <p>Individual CTF competition that tests practical cybersecurity knowledge, technical problem-solving, and analysis.</p>
          </div>
        </div>
        <h3 style={{ marginTop: 32 }}>Competition & camp timeline</h3>
        <ol className="mini-timeline">
          {comps.map((c) => <li key={c.title}><span className="mono">{c.date}</span> — {c.title}{c.result ? ` (${c.result})` : ''}</li>)}
        </ol>
      </Section>

      <Section eyebrow="Training" title="Cisco Networking Academy coursework">
        <p className="muted">Supplemental coursework through Cisco Networking Academy and OpenEDG. These are courses, not professional certifications.</p>
        <div className="grid grid-4">
          {ciscoTraining.map((c) => (
            <div className="card terminal" key={c.title}><Terminal size={18} className="accent" /><h4>{c.title}</h4><span className="muted small">{c.provider}</span></div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Skills" title="Technical skills">
        <p className="muted">Listed without proficiency ratings.</p>
        <div className="grid grid-3">
          {Object.entries(skills).map(([group, items]) => (
            <div className="card" key={group}><h3>{group}</h3><div className="chips">{items.map((s) => <span className="chip" key={s}>{s}</span>)}</div></div>
          ))}
        </div>
      </Section>
    </div>
  )
}
