import type { Award } from './types'

// To add an award: copy any block below, paste it into the list, edit the text.
// featured: true → shown large at the top of the Awards page.
export const awards: Award[] = [
  {
    id: 'alamo-ctf',
    title: 'Alamo CTF at ACEA',
    category: 'Cybersecurity',
    date: 'December 8, 2026',
    result: 'Second-highest individual score',
    description: 'Competed individually in the Alamo Capture the Flag event at the Marriott in San Antonio, Texas.',
    details: ['Demonstrated practical cybersecurity knowledge', 'Solved technical challenges', 'Applied problem-solving and analytical skills'],
    caveat: 'Second-highest-scoring individual participant — not a claim of second place overall for the whole competition.',
    featured: true,
  },
  {
    id: 'psa-state',
    title: 'Texas State Annual PSA Competition',
    category: 'Media',
    date: '2026',
    result: '1st Place Overall',
    description: '“Be the Change” — mental-health awareness public service announcement. Served as primary editor and director.',
    details: ['Primary editor', 'Director'],
    featured: true,
  },
  {
    id: 'adobe-cert',
    title: 'Adobe Certified Professional — Digital Video Using Adobe Premiere Pro 2025',
    category: 'Certification',
    date: 'May 18, 2026',
    result: 'Passed · Score 785',
    description: 'Issued by Certiport.',
    featured: true,
  },
  { id: 'so-team', title: 'Science Olympiad — Team', category: 'Science Olympiad', date: '2026', result: '3rd Place Overall' },
  { id: 'so-mission', title: 'Science Olympiad — Mission Possible', category: 'Science Olympiad', date: '2026', result: '3rd Place' },
  { id: 'so-astro', title: 'Science Olympiad — Astronomy', category: 'Science Olympiad', date: '2026', result: '4th Place' },
  { id: 'acad-super', title: '8th Grade Superintendent’s Award', category: 'Academic', result: 'Recipient' },
  { id: 'acad-gpa', title: '8th Grade Top GPA Award', category: 'Academic', result: 'Recipient' },
  { id: 'acad-top', title: 'Top Academic Performance Awards', category: 'Academic', result: 'Various' },
  { id: 'service-hours', title: 'Service Hour Awards', category: 'Leadership & Service', result: 'Various', description: 'Supporting certificates can be added to /public/certificates.' },
]

export const awardCategories = ['All', 'Cybersecurity', 'Media', 'Certification', 'Science Olympiad', 'Academic', 'Leadership & Service'] as const
