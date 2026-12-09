import PageHeader from '../components/PageHeader'
import Section from '../components/Section'
import VideoPlayer from '../components/VideoPlayer'
import ExtLink from '../components/ExtLink'
import { getSocial } from '../data/social'
import { personalEdits, stfcVideos } from '../data/videos'

export default function CreativeMedia() {
  const tiktok = getSocial('editing-tiktok')
  const site = getSocial('stfc-site')
  const ig = getSocial('stfc-instagram')
  const groups = Array.from(new Set(stfcVideos.map((v) => v.group)))

  return (
    <div className="cinema">
      <PageHeader eyebrow="Creative Media" title="Direct. Edit. Tell the story." variant="cinema">
        Two distinct bodies of work: my individual editing, and collaborative productions with South Texas Film Company.
      </PageHeader>

      <Section id="personal" eyebrow="Individual work" title="Personal Video Editing">
        <p className="muted">Solo editing projects shared on my editing TikTok. These are independent personal projects — not South Texas Film Company productions.</p>
        <div className="grid grid-4 videos">
          {personalEdits.map((v) => <VideoPlayer key={v.id} video={v} />)}
        </div>
        <p style={{ marginTop: 24 }}><ExtLink href={tiktok.url}>{tiktok.handle} on TikTok</ExtLink></p>
      </Section>

      <Section id="stfc" eyebrow="Collaborative production" title="South Texas Film Company">
        <div className="two-col">
          <div className="prose">
            <p>South Texas Film Company is a collaborative film production group. I serve as <strong>Head Director / Editor</strong>, working on directing and editing productions.</p>
            <p>According to its website, the company makes commercials, brand films, PSAs and service videos, promotional videos, and event coverage in South Texas.</p>
            <p className="muted">Disciplines: directing, editing, cinematography, collaborative filmmaking.</p>
            <div className="btn-row">
              <ExtLink href={site.url}>Official website</ExtLink>
              <ExtLink href={ig.url}>Instagram</ExtLink>
            </div>
          </div>
          <aside className="card facts">
            <h3>My role</h3>
            <ul>
              <li>Head Director / Editor</li>
              <li>Directing</li>
              <li>Editing</li>
              <li>Cinematography</li>
              <li>Production planning</li>
            </ul>
          </aside>
        </div>

        <h3 className="sub">Production gallery</h3>
        {groups.map((g) => (
          <div key={g} className="video-group">
            <h4 className="group-title">{g}</h4>
            <div className="grid grid-2 videos">
              {stfcVideos.filter((v) => v.group === g).map((v) => <VideoPlayer key={v.id} video={v} />)}
            </div>
          </div>
        ))}

        <h3 className="sub">Behind the scenes</h3>
        <p className="muted">Behind-the-scenes photos and clips will be added here (add files to <code>/public/images</code> and list them in <code>src/data/videos.ts</code>).</p>
      </Section>
    </div>
  )
}
