export const scienceOlympiad = {
  placements: [
    { label: 'Team', result: '3rd Place Overall' },
    { label: 'Mission Possible', result: '3rd Place' },
    { label: 'Astronomy', result: '4th Place' },
  ],
  astronomyTopics: [
    'Kepler’s laws',
    'Parallax',
    'Distance measurements',
    'Period–luminosity relationships',
    'Tully–Fisher relationship',
    'Hubble’s law',
    'Stefan–Boltzmann law',
    'Wien’s law',
  ],
  // Add notes / slides here: { label: 'Kepler notes', href: '/documents/kepler-notes.pdf' }
  materials: [] as { label: string; href: string }[],
}

export const powerOfInfluence = {
  title: 'The Power of Influence',
  team: ['Declan Pearl', 'Julian Rodriguez'],
  year: '2026',
  status: 'In Progress',
  question:
    'How do external information, expectations, and other people’s opinions influence individual judgments and decision-making?',
  background:
    'A behavioral psychology research project on social influence. It examines whether outside information and the opinions of others change the choices people make.',
  focus: ['Decision-making', 'Social influence', 'Behavioral psychology', 'Outside information', 'Expectations', 'Individual judgments'],
  methodology: [
    { step: 'Research proposal', detail: 'Proposal dated November 15, 2026.', done: true },
    { step: 'Experimental design', detail: 'Design and survey questions documented.', done: true },
    { step: 'Data collection', detail: 'Human-participant data collection — in progress.', done: false },
    { step: 'Graphs & analysis', detail: 'Planned once data collection is complete.', done: false },
  ],
  findings: null as string | null, // Write findings here only when real results exist.
  documents: [] as { label: string; href: string }[],
}
