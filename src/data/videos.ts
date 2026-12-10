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

// South Texas Film Company gallery. Titles and descriptions are NOT shown on the
// page (the gallery shows only the videos) but are kept here for organization and
// used as accessible labels. "link" shows as a small link under that video.
export const stfcVideos: VideoItem[] = [
  {
    id: 'psa',
    title: 'Be the Change',
    description:
      'My award-winning public service announcement, which received 1st Place Overall in the Texas State Annual PSA Competition.',
    category: 'stfc',
    group: 'Public Service Announcements',
    src: '/videos/psa.mp4',
    poster: '/thumbnails/psa.jpg',
    aspect: 'wide',
    link: {
      label: '1st Place Overall — Texas State Annual PSA Competition',
      url: 'https://txsscweb1.txssc.txstate.edu/about/programs/youth-school-safety/annual-contest/psa.html',
    },
  },
  {
    id: 'paloma-blanca',
    title: 'Paloma Blanca',
    description: 'Restaurant advertisement for Paloma Blanca, a Mexican restaurant, produced by South Texas Film Company.',
    category: 'stfc',
    group: 'Advertisements',
    src: '/videos/paloma-blanca.mp4',
    poster: '/thumbnails/paloma-blanca.jpg',
    aspect: 'wide',
  },
  {
    id: 'south-texas-film-reel',
    title: 'South Texas Film Company Reel',
    description:
      "The official showreel for South Texas Film Company, highlighting the company's video production, cinematography, and creative work.",
    category: 'stfc',
    group: 'Showreel',
    src: '/videos/south-texas-film-reel.mp4',
    poster: '/thumbnails/south-texas-film-reel.jpg',
    aspect: 'wide',
  },
]
