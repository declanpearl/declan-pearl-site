import { useState } from 'react'
import { Film, Play } from 'lucide-react'
import type { VideoItem } from '../data/types'

// Local-file player. Shows poster + play button; loads the file only when clicked
// (optimized loading). If the file is missing, shows a clean placeholder.
export default function VideoPlayer({ video }: { video: VideoItem }) {
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [posterFailed, setPosterFailed] = useState(false)

  return (
    <figure className={`video-card ${video.aspect === 'vertical' ? 'vertical' : 'wide'}`}>
      <div className="video-frame">
        {failed ? (
          <div className="video-missing">
            <Film size={28} />
            <p>Video file not added yet</p>
            <code>{video.src}</code>
          </div>
        ) : playing ? (
          <video
            src={video.src}
            poster={posterFailed ? undefined : video.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label={video.title}
            onError={() => setFailed(true)}
          />
        ) : (
          <button className="video-poster" onClick={() => setPlaying(true)} aria-label={`Play ${video.title}`}>
            {!posterFailed && <img src={video.poster} alt="" loading="lazy" onError={() => setPosterFailed(true)} />}
            <span className="play-btn"><Play size={26} fill="currentColor" /></span>
          </button>
        )}
      </div>
      <figcaption>
        <h3>{video.title}</h3>
        <p>{video.description}</p>
      </figcaption>
    </figure>
  )
}
