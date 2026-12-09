import type { Project } from './types'

export const projects: Project[] = [
  {
    id: 'race-to-270',
    title: 'Race to 270',
    tagline: 'A multiplayer presidential election strategy game on Roblox.',
    type: 'Game',
    status: 'In development',
    url: 'https://www.roblox.com/games/131420598833578/Race-to-270',
    description:
      'An independent political election simulation game about presidential strategy and electoral competition. Players compete for the 270 electoral votes needed to win.',
    role: ['Overall architecture', 'Lobby systems', 'Multiplayer functionality', 'Campaign systems', 'UI design'],
    features: [
      'Multiplayer architecture and server-side organization',
      'Lobby creation and management',
      'Public and private game sessions',
      'User interface design',
      'Political and electoral simulation mechanics',
    ],
    planned: [
      'Candidate selection',
      'Political parties',
      'Campaign issues',
      'Debates',
      'Fundraising',
      'Advertising',
      'Rallies',
      'Polling',
      'Campaign momentum',
      'State-by-state campaigning',
      'Electoral College mechanics',
      'Election night simulation',
    ],
    detailPage: '/projects/race-to-270',
  },
  {
    id: 'civics-in-focus',
    title: 'Civics in Focus',
    tagline: 'Making government and elections easier to understand.',
    type: 'Social Media',
    status: 'Active',
    url: 'https://www.tiktok.com/@civicsinfocus',
    description:
      'An educational civic engagement and political literacy project that explains government institutions, elections, presidential succession, political processes, civic participation, public policy, and government responsibilities through short, accessible content. Nonpartisan and educational.',
    detailPage: '/projects/civics-in-focus',
  },
  {
    id: 'cyberlearn',
    title: 'CyberLearn',
    tagline: 'Cybersecurity and technology education, made accessible.',
    type: 'Education',
    status: 'Active (educational content) · interactive ideas planned',
    url: 'https://www.tiktok.com/@cyber_learn_',
    description:
      'A technology and cybersecurity education initiative focused on making cybersecurity and technology concepts easier to understand through educational social media content and technology literacy.',
    planned: ['Future interactive learning ideas (not yet built)'],
    detailPage: '/projects/cyberlearn',
  },
  {
    id: 'cybersense',
    title: 'CyberSense',
    tagline: 'A cybersecurity literacy project for everyday users.',
    type: 'Education',
    status: 'Early development',
    description:
      'A separate educational cybersecurity literacy project. Existing content areas: password security, Wi-Fi safety, application updates, TikTok privacy, and general technology awareness. No public account or website has been supplied yet.',
    features: ['Password security', 'Wi-Fi safety', 'Application updates', 'TikTok privacy', 'General technology awareness'],
    detailPage: '/projects/cybersense',
  },
  {
    id: 'congressional-app',
    title: 'Congressional App Challenge',
    tagline: 'Participation entry — final status to be updated.',
    type: 'Competition',
    status: 'Submitted / explored · 2026',
    description:
      'Participated in or explored the Congressional App Challenge in 2026. Final competition status and project details will be added here. No placement or award is claimed.',
  },
]

export const projectTypes = ['All', 'Game', 'Education', 'Social Media', 'Competition'] as const
