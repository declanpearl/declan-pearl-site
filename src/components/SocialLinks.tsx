import { socials } from '../data/social'
import ExtLink from './ExtLink'

export default function SocialLinks({ ids }: { ids?: string[] }) {
  const list = ids ? socials.filter((s) => ids.includes(s.id)) : socials
  return (
    <div className="social-grid">
      {list.map((s) => (
        <div className="social-item card" key={s.id}>
          <div>
            <strong>{s.label}</strong>
            {s.handle && <div className="muted small mono">{s.handle}</div>}
          </div>
          <ExtLink href={s.url} className="btn small">Open</ExtLink>
        </div>
      ))}
    </div>
  )
}
