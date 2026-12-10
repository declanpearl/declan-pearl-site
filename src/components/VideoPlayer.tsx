import { useState } from 'react'
import { ArrowUpRight, Film } from 'lucide-react'
import type { VideoItem } from '../data/types'

// Gallery video. The player (with its poster/first frame and normal controls) is
// visible as soon as the page loads — no click needed to reveal it. It never
// autoplays. Titles/descriptions stay in src/data/videos.ts but are not shown;
// the title is used only as an accessible label for screen readers.
// If the file is missing, a clean placeholder is shown instead.
export default function VideoPlayer({ video }: { video: VideoItem }) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className={`video-card ${video.aspect === 'vertical' ? 'vertical' : 'wide'}`}>
      <div className="video-frame">
        {failed ? (
          <div className="video-missing">
            <Film size={28} />
            <p>Video file not added yet</p>
            <code>{video.src}</code>
          </div>
        ) : (
          <video
            // "#t=0.1" makes browsers (including iPhone Safari) show the first frame
            // when no poster image exists, instead of a black box.
            src={`${video.src}#t=0.1`}
            poster={video.poster}
            controls
            playsInline
            preload="metadata"
            aria-label={video.title}
            onError={() => setFailed(true)}
          />
        )}
      </div>
      {video.link && (
        <a className="video-link" href={video.link.url} target="_blank" rel="noopener noreferrer">
          {video.link.label} <ArrowUpRight size={14} />
        </a>
      )}
    </figure>
  )
}
