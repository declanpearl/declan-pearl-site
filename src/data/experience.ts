export interface ExperienceItem {
  id: string
  title: string
  org: string
  dates: string
  kind: 'Summer Program' | 'Training' | 'Creative' | 'Outreach'
  description: string
  status?: string
}

export const experience: ExperienceItem[] = [
  { id: 'nlc', title: 'NLC CyberHacks Camp', org: 'NLC', dates: 'July 9–12, 2025', kind: 'Summer Program', description: 'Participated in a summer cybersecurity camp focused on cybersecurity and technology enrichment. Specific activities and projects will be documented later.' },
  { id: 'samsat', title: 'SAMSAT Camps', org: 'San Antonio Museum of Science and Technology', dates: 'July 7–25, 2025', kind: 'Summer Program', description: 'Participated in summer STEM enrichment programming.' },
  { id: 'stfc-role', title: 'Head Director / Editor', org: 'South Texas Film Company', dates: 'Ongoing', kind: 'Creative', description: 'Direct and edit collaborative film productions, including public service announcements.' },
  { id: 'cisco', title: 'Cisco Networking Academy & OpenEDG training', org: 'Supplemental CyberPatriot training', dates: 'Ongoing', kind: 'Training', description: 'Coursework in English for IT 1 and 2, Endpoint Security, and Network Defense. Coursework only — not listed as professional certifications.' },
  {
    id: 'outreach',
    title: 'Legislative office outreach',
    org: 'Congressional and state legislative offices',
    dates: 'Exploratory',
    kind: 'Outreach',
    description: 'Exploring shadowing opportunities and civic engagement with government offices. This is a goal, not a completed internship or position.',
    status: 'Goal',
  },
]
