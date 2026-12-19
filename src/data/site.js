// My details, links and the section list. Header, menus, footer and SEO all read from here.

export const site = {
  name: 'Dak Reath', // what I go by, same as my CV and LinkedIn
  legalName: 'Dak Ngueny Reath', // full name, search engines only, so it still finds me
  role: 'Software Engineering Student & Full-Stack Developer',
  url: 'https://dakreath.github.io/Portfolio/',
  email: 'daknguenyreath@gmail.com',
  description:
    'Dak Reath is a second-year Software Engineering student at McGill University building full-stack apps with React + TypeScript and learning FastAPI. Projects, journey, skills, and contact.',
  shortDescription:
    'Second-year Software Engineering student at McGill. React + TypeScript, FastAPI — always learning, always shipping.',
  school: 'McGill University',

  // files in /public
  photo: { src: 'photo.webp', srcSmall: 'photo-400.webp', alt: 'Portrait of Dak Reath' },
  resume: { href: 'Resume/Resume.pdf', filename: 'Dak-Reath-Resume.pdf' },
  shareImage: 'og-image.jpg',

  // the "Why 4-Colorable?" part of my README
  whyFourColorable: 'https://github.com/dakreath/Portfolio#why-4-colorable',

  // contact form placeholders
  contactPlaceholders: { name: 'Your name', email: 'you@example.com' },
}

// socials (contact + ⌘K menu)
export const socials = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/dakreath', icon: 'github' },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/dak-reath-28a09938a',
    icon: 'linkedin',
  },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/dak_rumjoo', icon: 'instagram' },
]

// sections in page order. Drives the menus and the "01 · about" numbers.
export const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' }, // the header's Projects link jumps here
  { id: 'journey', label: 'Milestones' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact', numbered: false },
]
