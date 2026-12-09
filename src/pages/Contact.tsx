import { Mail, Linkedin, Github } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import SocialLinks from '../components/SocialLinks'
import ExtLink from '../components/ExtLink'
import { profile } from '../data/profile'

export default function Contact() {
  const c = profile.contact
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s connect">Reach out about cybersecurity, film, research, or civic projects.</PageHeader>
      <Section eyebrow="Direct" title="Professional contact">
        <div className="grid grid-3">
          <div className="card"><Mail className="accent" size={20} /><h4>Email</h4>{c.email ? <ExtLink href={`mailto:${c.email}`}>{c.email}</ExtLink> : <p className="muted small">Coming soon</p>}</div>
          <div className="card"><Linkedin className="accent" size={20} /><h4>LinkedIn</h4><ExtLink href={c.linkedin}>LinkedIn</ExtLink></div>
          <div className="card"><Github className="accent" size={20} /><h4>GitHub</h4><ExtLink href={c.github}>GitHub</ExtLink></div>
        </div>
      </Section>
      <Section eyebrow="Elsewhere" title="Projects & social">
        <SocialLinks />
      </Section>
    </>
  )
}
