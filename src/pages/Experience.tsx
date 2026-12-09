import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <>
      <PageHeader eyebrow="Experience" title="Experience & programs">Summer programs, training, creative work, and civic outreach goals.</PageHeader>
      <Section>
        <div className="stack">
          {experience.map((e) => (
            <article className="card" key={e.id}>
              <div className="row-between"><h3>{e.title}</h3><span className="tag tag-blue">{e.kind}</span></div>
              <p className="muted small">{e.org} · {e.dates}</p>
              <p>{e.description}</p>
              {e.status && <span className="tag">{e.status}</span>}
            </article>
          ))}
        </div>
      </Section>
      <Section eyebrow="Civic engagement" title="Government & public policy">
        <div className="prose">
          <p>I’m interested in political science, public policy, government operations, technology policy, legislative processes, and civic participation.</p>
          <h3>Legislative outreach goals</h3>
          <p className="muted">I have explored contacting congressional and state legislative offices. The following are goals, not completed experiences:</p>
          <ul>
            <li>Government office shadowing opportunities</li>
            <li>Exposure to public policy</li>
            <li>Learning about constituent services</li>
            <li>Building relationships with civic organizations</li>
            <li>Participating in meaningful community initiatives</li>
          </ul>
          <p className="note">This is separate from the Civics in Focus project, and does not represent an internship or elected position.</p>
        </div>
      </Section>
    </>
  )
}
