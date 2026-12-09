import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Film, Landmark, FlaskConical, Trophy } from 'lucide-react'
import { profile } from '../data/profile'
import { awards } from '../data/awards'
import Section from '../components/Section'
import ExtLink from '../components/ExtLink'

const pillars = [
  { icon: Shield, title: 'Technology & Cybersecurity', text: 'CyberPatriot JV founder, Alamo CTF competitor, and builder.', to: '/technology' },
  { icon: Film, title: 'Creative Media', text: 'Director and editor with South Texas Film Company, plus personal editing.', to: '/creative' },
  { icon: Landmark, title: 'Civic Engagement', text: 'Civics in Focus, Race to 270, and an interest in public service.', to: '/projects' },
  { icon: FlaskConical, title: 'Research & Science', text: 'Science Olympiad medalist and behavioral psychology researcher.', to: '/research' },
]

export default function Home() {
  const featured = awards.filter((a) => a.featured)
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <p className="eyebrow">Class of {profile.gradYear} · San Antonio, TX</p>
          <h1>{profile.name}</h1>
          <p className="hero-tag">{profile.tagline}</p>
          <p className="lede">{profile.intro}</p>
          <div className="hero-actions">
            <Link to="/projects" className="btn primary">View projects <ArrowRight size={16} /></Link>
            <Link to="/creative" className="btn">Creative media</Link>
            <Link to="/contact" className="btn">Contact</Link>
          </div>
        </div>
      </section>

      <Section eyebrow="What I do" title="One identity, four directions">
        <div className="grid grid-4">
          {pillars.map((p) => (
            <Link to={p.to} className="card pillar" key={p.title}>
              <p.icon size={24} className="accent" />
              <h3>{p.title}</h3>
              <p className="muted">{p.text}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section eyebrow="Featured project" title="Race to 270">
        <div className="card feature-card">
          <div>
            <span className="tag tag-blue">Roblox · In development</span>
            <p style={{ marginTop: 12 }}>My independent multiplayer presidential election strategy game: lobbies, public and private sessions, campaign systems, and UI.</p>
            <div className="btn-row">
              <ExtLink href="https://www.roblox.com/games/131420598833578/Race-to-270" className="btn primary">Play on Roblox</ExtLink>
              <Link to="/projects/race-to-270" className="btn">Project page</Link>
            </div>
          </div>
        </div>
      </Section>

      <Section eyebrow="Highlights" title="Recent recognition">
        <div className="grid grid-3">
          {featured.map((a) => (
            <div className="card highlight" key={a.id}>
              <Trophy size={20} className="accent" />
              <span className="muted small">{a.date}</span>
              <h3>{a.result}</h3>
              <p>{a.title}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 24 }}><Link to="/awards" className="link">All awards &amp; recognition <ArrowRight size={14} /></Link></p>
      </Section>
    </>
  )
}
