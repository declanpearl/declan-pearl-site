# How to update your content

Every change below means editing ONE file in `src/data`, saving, and (to publish) pushing to GitHub — see DEPLOY.md.
Copy an existing block, paste it, and change the text. Keep commas and quotes exactly as in the examples.

## Add an award — `src/data/awards.ts`
```ts
{ id: 'my-new-award', title: 'Award name', category: 'Academic', date: '2027', result: '1st Place' },
```
Categories: Academic, Science Olympiad, Cybersecurity, Media, Certification, Leadership & Service.
Add `featured: true` to show it large at the top.

## Add a timeline entry — `src/data/timeline.ts`
```ts
{ date: 'March 2027', title: 'Event name', category: 'Competition', result: 'Result' },
```
Only use a month/day if you know it. Otherwise just the year.

## Add an activity — `src/data/activities.ts`
```ts
{ id: 'new-club', organization: 'Club name', role: 'Member', dates: '10th grade – present',
  summary: 'One sentence.', responsibilities: ['Thing you do'], achievements: [] },
```

## Add a project — `src/data/projects.ts`
```ts
{ id: 'my-project', title: 'My Project', tagline: 'Short line', type: 'Game', status: 'In development',
  description: 'What it is.', url: 'https://example.com' },
```
Types: Game, Education, Social Media, Competition. (Its page is created automatically if you add `detailPage: '/projects/my-project'`.)

## Add a video — `src/data/videos.ts`
1. Copy `edit-05.mp4` into `public/videos` and `edit-05.jpg` into `public/thumbnails`.
2. Add a block:
```ts
{ id: 'edit-05', title: 'Real title', description: 'Real description.', category: 'personal-editing',
  src: '/videos/edit-05.mp4', poster: '/thumbnails/edit-05.jpg', aspect: 'vertical' }
```
Use `category: 'stfc'` plus `group: 'Public Service Announcements'` for South Texas Film Company productions.
Once you've reviewed a video's title and description, delete the `needsReview: true` line.

## Replace a thumbnail
Save a new JPG in `public/thumbnails` with the SAME file name as the old one.

## Update a social link — `src/data/social.ts`
Change the `url:` value. For South Texas Film Company, replace `null` with the real URL in quotes:
`url: 'https://www.instagram.com/yourhandle'`

## Add a research document — `src/data/research.ts`
Put the PDF in `public/documents`, then add to `documents` (or `materials`):
```ts
{ label: 'Research proposal', href: '/documents/research-proposal.pdf' }
```
Only add results to `findings` when you have real data.

## Update academic info — `src/data/education.ts`
Edit `testScores`, `coursework`, or fill `gradesAndGpa` (hidden while empty):
```ts
export const gradesAndGpa = [{ label: 'Unweighted GPA', value: '4.0' }]
```

## Add contact details — `src/data/profile.ts`
Fill in `email`, `linkedin`, `github` (replace `null` with the value in quotes).
