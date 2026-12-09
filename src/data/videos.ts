import type { VideoItem } from './types'

// HOW TO ADD A VIDEO
// 1. Put the .mp4 in /public/videos  (e.g. public/videos/edit-05.mp4)
// 2. Put a thumbnail in /public/thumbnails (e.g. public/thumbnails/edit-05.jpg)
// 3. Copy a block below, change id/title/description/src/poster.
// If a file is missing, the site shows a clean "video not added yet" card instead of breaking.

// IMPORTANT: no video files were attached when this site was built, so titles and
// descriptions below are NEUTRAL PLACEHOLDERS (needsReview: true). Replace them
// after you drop the real files in.

export const personalEdits: VideoItem[] = [1, 2, 3, 4].map((n) => ({
  id: `edit-0${n}`,
  title: `Edit 0${n}`,
  description: 'Personal editing project. Title and description to be added after the video is reviewed.',
  category: 'personal-editing' as const,
  src: `/videos/edit-0${n}.mp4`,
  poster: `/thumbnails/edit-0${n}.jpg`,
  aspect: 'vertical' as const,
  needsReview: true,
}))

export const stfcVideos: VideoItem[] = [
  {
    id: 'psa',
    title: 'Public Service Announcement',
    description: 'PSA produced with South Texas Film Company. Will be linked to “Be the Change” only after the supplied file is confirmed to be that project.',
    category: 'stfc',
    group: 'Public Service Announcements',
    src: '/videos/psa.mp4',
    poster: '/thumbnails/psa.jpg',
    aspect: 'wide',
    needsReview: true,
  },
  {
    id: 'paloma-blanca',
    title: 'Paloma Blanca',
    description: 'Production by South Texas Film Company. Category (narrative / creative) and description to be confirmed after review.',
    category: 'stfc',
    group: 'Narrative / Creative Productions',
    src: '/videos/paloma-blanca.mp4',
    poster: '/thumbnails/paloma-blanca.jpg',
    aspect: 'wide',
    needsReview: true,
  },
  {
    id: 'south-texas-film-reel',
    title: 'South Texas Film Company Reel',
    description: 'Production reel. Will be presented as a showreel once its contents are confirmed.',
    category: 'stfc',
    group: 'Production Reels',
    src: '/videos/south-texas-film-reel.mp4',
    poster: '/thumbnails/south-texas-film-reel.jpg',
    aspect: 'wide',
    needsReview: true,
  },
]
