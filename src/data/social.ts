import type { SocialLink } from './types'

// Single source of truth for every external link on the site.
// url: null  → shown as "coming soon" (never a fake link).
export const socials: SocialLink[] = [
  {
    id: 'editing-tiktok',
    label: 'Personal Video Editing (TikTok)',
    handle: '@d3clanedits',
    url: 'https://www.tiktok.com/@d3clanedits',
  },
  { id: 'civics', label: 'Civics in Focus (TikTok)', handle: '@civicsinfocus', url: 'https://www.tiktok.com/@civicsinfocus' },
  { id: 'cyberlearn', label: 'CyberLearn (TikTok)', handle: '@cyber_learn_', url: 'https://www.tiktok.com/@cyber_learn_' },
  { id: 'race270', label: 'Race to 270 (Roblox)', url: 'https://www.roblox.com/games/131420598833578/Race-to-270' },
  {
    id: 'stfc-site',
    label: 'South Texas Film Company — Website',
    url: 'https://southtexasfilmco.web.app/',
  },
  {
    id: 'stfc-instagram',
    label: 'South Texas Film Company — Instagram',
    handle: '@southtexasfilmcompany',
    url: 'https://www.instagram.com/southtexasfilmcompany/',
  },
]

export const getSocial = (id: string) => socials.find((s) => s.id === id)!
