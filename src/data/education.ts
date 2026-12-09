export const school = {
  name: 'Roosevelt High School (NEISD)',
  program: 'DATA / Institute of Cyber Security and Innovation (iCSI)',
  graduation: 'Expected 2029',
}

export const academicGoals = [
  'Maintain an exceptionally strong GPA',
  'Pursue challenging coursework — target of approximately 11 AP courses',
  'Build a strong academic and extracurricular profile',
  'Explore highly selective universities, including Harvard University',
  'Also considering George Washington University',
]

export interface TestScore {
  assessment: string
  grade: string
  score: string
  notes: string
  official: boolean
}

export const testScores: TestScore[] = [
  { assessment: 'PSAT', grade: '9th', score: '1310', notes: 'First PSAT', official: true },
  { assessment: 'PSAT', grade: '10th', score: '1380', notes: '690 RW / 690 Math', official: true },
  { assessment: 'PSAT Selection Index', grade: '10th', score: '207', notes: 'November 2026', official: true },
  { assessment: 'SAT Practice Test 5', grade: '9th/10th', score: '1200', notes: '550 RW / 650 Math', official: false },
]

export const satGoals = [
  { label: 'Initial goal', value: '1400+' },
  { label: 'Stretch goal', value: '1500+' },
]

export type CourseStatus = 'completed' | 'current' | 'planned'

export interface CourseYear {
  year: string
  grade: string
  status: CourseStatus
  courses: string[]
}

export const coursework: CourseYear[] = [
  {
    year: '2025–2026',
    grade: '9th Grade',
    status: 'completed',
    courses: ['Precalculus', 'Chemistry', 'AP World History', 'English / GT coursework', 'Cybersecurity coursework', 'JROTC', 'Additional coursework'],
  },
  {
    year: '2026–2027',
    grade: '10th Grade',
    status: 'current',
    courses: ['AP Calculus AB', 'AP Biology', 'AP World History', 'English II GT Honors', 'Cyber 2 (double period)', 'Audio/Video Production II', 'JROTC'],
  },
  {
    year: '2027–2029',
    grade: 'Planned',
    status: 'planned',
    courses: ['AP Chemistry', 'AP Statistics', 'AP Calculus BC', 'AP Physics (potentially senior year)', 'Additional advanced coursework as scheduling permits'],
  },
]

// Add grades / GPA here when you are ready to publish them. Leave empty to hide.
export const gradesAndGpa: { label: string; value: string }[] = []

// Future academic accomplishments (e.g., "AP Scholar — 2028")
export const academicAccomplishments: { date: string; title: string }[] = []
