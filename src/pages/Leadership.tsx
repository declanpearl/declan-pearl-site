import { Crown } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { activities } from '../data/activities'

export default function Leadership() {
  return (
    <>
      <PageHeader eyebrow="Leadership & Activities" title="Leadership & activities">Service, competition, and academic organizations.</PageHeader>
      <Section>
        <div className="stack">
          {activities.map((a) => (
            <article className={`card activity ${a.featured ? 'featured' : ''}`} key={a.id}>
              <div className="row-between">
                <h3>{a.featured && a.id === 'leo-club' && <Crown size={18} className="accent" />} {a.organization}</h3>
                <span className="tag tag-blue">{a.role}</span>
              </div>
              <p className="muted small">{a.dates}</p>
              <p>{a.summary}</p>
              <div className="two-col">
                <div><h4>Responsibilities</h4><ul>{a.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul></div>
                {(a.achievements.length > 0 || a.goals) && (
                  <div>
                    {a.achievements.length > 0 && <><h4>Achievements</h4><ul>{a.achievements.map((r) => <li key={r}>{r}</li>)}</ul></>}
                    {a.goals && <><h4>Goals</h4><ul>{a.goals.map((r) => <li key={r}>{r}</li>)}</ul></>}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  )
}
