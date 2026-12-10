export type Status = 'verified' | 'needs-confirmation'

export interface SocialLink {
  id: string
  label: string
  handle?: string
  url: string | null // null = not supplied yet (shown as "coming soon")
  needsReview?: boolean
  note?: string
}

export interface VideoItem {
  id: string
  title: string
  description: string
  category: 'personal-editing' | 'stfc'
  group?: string // e.g. "Public Service Announcements"
  src: string // e.g. /videos/edit-01.mp4
  poster: string // e.g. /thumbnails/edit-01.jpg
  aspect?: 'vertical' | 'wide'
  needsReview?: boolean // true until you confirm the title/description
  link?: { label: string; url: string } // optional small link shown under the video
}

export interface Award {
  id: string
  title: string
  category: 'Academic' | 'Science Olympiad' | 'Cybersecurity' | 'Media' | 'Certification' | 'Leadership & Service'
  date?: string
  result: string
  description?: string
  details?: string[]
  featured?: boolean
  caveat?: string
  document?: string // e.g. /certificates/my-cert.pdf
}

export interface Activity {
  id: string
  organization: string
  role: string
  dates: string
  summary: string
  responsibilities: string[]
  achievements: string[]
  goals?: string[]
  featured?: boolean
  documents?: { label: string; href: string }[]
}

export interface TimelineEntry {
  date: string
  title: string
  category: string
  result: string
  detail?: string
}

export interface Project {
  id: string
  title: string
  tagline: string
  type: 'Game' | 'Education' | 'Competition' | 'Social Media'
  status: string
  url?: string
  description: string
  role?: string[]
  features?: string[]
  planned?: string[]
  links?: { label: string; url: string }[]
  detailPage?: string
}
