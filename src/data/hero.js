import { site } from './site.js'

// Text for the top of the page.
export const hero = {
  eyebrow: 'Software Engineering · McGill University',
  status: 'Open to SWE internships',
  // fourColors: the line blends pink → white → orange → red. highlight: plain orange instead.
  intro: [
    { text: "Hi, I'm Dak.", fourColors: true },
    {
      text: 'A software engineering student who enjoys exploring unique ideas, solving problems, and turning concepts into reality.',
      fourColors: true,
    },
  ],
  // links next to the résumé button
  actions: [
    { label: 'View my work', href: '#projects' },
    { label: 'Email me', href: `mailto:${site.email}` },
  ],
  // facts card
  facts: [
    // school + internships are already up top, no need to repeat them
    { label: 'Building with', value: 'React' },
    { label: 'Learning', value: 'TypeScript, FastAPI' },
  ],
}
