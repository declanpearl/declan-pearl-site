import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { profile } from '../data/profile'

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="Interdisciplinary by design">A student who enjoys learning, building, researching, creating, and leading.</PageHeader>
      <Section>
        <div className="two-col">
          <div className="prose">{profile.about.map((p, i) => <p key={i}>{p}</p>)}</div>
          <aside className="card facts">
            <h3>Quick facts</h3>
            <dl>
              <dt>Location</dt><dd>{profile.location}</dd>
              <dt>School</dt><dd>{profile.school}</dd>
              <dt>Program</dt><dd>{profile.program}</dd>
              <dt>Graduation</dt><dd>Expected {profile.gradYear}</dd>
            </dl>
          </aside>
        </div>
      </Section>
      <Section eyebrow="Interests" title="Where I’m headed">
        <div className="two-col">
          <div><h3>Academic interests</h3><div className="chips">{profile.academicInterests.map((i) => <span className="chip" key={i}>{i}</span>)}</div></div>
          <div><h3>Career interests</h3><div className="chips">{profile.careerInterests.map((i) => <span className="chip" key={i}>{i}</span>)}</div></div>
        </div>
      </Section>
    </>
  )
}
