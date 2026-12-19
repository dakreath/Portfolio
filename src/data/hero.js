import { site } from './site.js'

// Text for the top of the page.
export const hero = {
  eyebrow: 'Software Engineering · McGill University',
  status: 'Open to SWE internships',
  // fourColors: the line blends pink → white → orange → red. highlight: plain orange instead.
  intro: [
    { text: "Hi, I'm Dak.", fourColors: true },
    {
      text: 'A software engineering student building full-stack web apps and campus tools with React, TypeScript and Python, and proficient in Java.',
      fourColors: true,
    },
  ],
  // links next to the résumé button (the header has Projects, so no "View my work" here)
  actions: [
    { label: 'Email me', href: `mailto:${site.email}` },
  ],
}
