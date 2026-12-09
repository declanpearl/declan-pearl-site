import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import { academicGoals, academicAccomplishments, coursework, gradesAndGpa, satGoals, school, testScores } from '../data/education'

const label = { completed: 'Completed', current: 'Current', planned: 'Planned' }

export default function Academics() {
  return (
    <>
      <PageHeader eyebrow="Academics" title="Academic profile">{school.name} · {school.program} · Graduation {school.graduation}</PageHeader>

      <Section eyebrow="Goals" title="Academic goals">
        <p className="muted">These are goals and interests — not admissions results.</p>
        <ul className="check-list">{academicGoals.map((g) => <li key={g}>{g}</li>)}</ul>
      </Section>

      <Section eyebrow="Testing" title="Test scores">
        <div className="table-wrap">
          <table>
            <thead><tr><th>Assessment</th><th>Grade</th><th>Score</th><th>Notes</th><th>Type</th></tr></thead>
            <tbody>
              {testScores.map((t, i) => (
                <tr key={i}>
                  <td>{t.assessment}</td><td>{t.grade}</td><td className="mono strong">{t.score}</td><td>{t.notes}</td>
                  <td><span className={`tag ${t.official ? 'tag-blue' : ''}`}>{t.official ? 'Official' : 'Practice'}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid grid-2" style={{ marginTop: 24 }}>
          {satGoals.map((g) => (
            <div className="card" key={g.label}><span className="muted small">SAT {g.label}</span><div className="big mono">{g.value}</div></div>
          ))}
        </div>
      </Section>

      <Section eyebrow="Coursework" title="Course history & plan">
        <div className="grid grid-3">
          {coursework.map((c) => (
            <div className={`card course ${c.status}`} key={c.year}>
              <div className="course-head"><span className={`tag status-${c.status}`}>{label[c.status]}</span><span className="muted small">{c.grade}</span></div>
              <h3>{c.year}</h3>
              <ul>{c.courses.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </Section>

      {(gradesAndGpa.length > 0 || academicAccomplishments.length > 0) && (
        <Section title="Grades & accomplishments">
          {gradesAndGpa.map((g) => <p key={g.label}><strong>{g.label}:</strong> {g.value}</p>)}
          {academicAccomplishments.map((a) => <p key={a.title}><span className="muted">{a.date}</span> — {a.title}</p>)}
        </Section>
      )}
    </>
  )
}
