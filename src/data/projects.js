// My projects. Numbers (01, 02...) are added automatically.
//
// status:      'completed' | 'in-progress' | 'upcoming'
// links:       { code, demo }, both optional
// image:       { src, alt } from public/projects/ (960x600 .webp), optional
// description: one short line, the rest belongs in the repo's README
export const projects = {
  title: 'Projects',
  items: [
    {
      slug: 'gambella-marketplace',
      category: 'E-commerce · Ethiopia',
      title: 'Gambella Marketplace',
      description: 'Mobile-first marketplace for Gambella, Ethiopia. Team of 3.',
      // TODO: rest of the stack once we pick it (backend, db, hosting)
      stack: ['React', 'Tailwind CSS'],
      status: 'in-progress',
      // TODO: screenshot + links when it's live
    },
    {
      slug: 'portfolio',
      category: 'Web architecture · SEO',
      title: 'My Portfolio Website',
      description: 'This site. Fast, accessible, prerendered.',
      stack: ['React', 'CSS', 'Vite', 'Tailwind'],
      status: 'completed',
      image: {
        src: 'projects/portfolio.webp',
        alt: 'Portfolio headline: From Kakuma to McGill, building software that ships.',
      },
      links: {
        code: 'https://github.com/dakreath/Portfolio',
        demo: 'https://dakreath.github.io/Portfolio/',
      },
    },
    {
      slug: 'afterly', // was Gively, renamed Dec 2026
      category: 'App · McGill',
      title: 'Afterly',
      description:
        'Real-time, peer-powered academic help for McGill students, beyond campus hours. Still building: the demo runs on mock data for now.',
      stack: ['React', 'TypeScript', 'Python', 'FastAPI'],
      status: 'in-progress',
      image: {
        src: 'projects/afterly.webp',
        alt: 'Afterly requests page: a list of open course questions with an Ask for help button',
      },
      links: {
        code: 'https://github.com/dakreath/Afterly',
        demo: 'https://afterly-three.vercel.app',
      },
    },
    {
      slug: 'affinity-checker',
      category: 'Vanilla JS · DOM',
      title: 'Affinity Checker', // matches the live page
      description: 'A fun mini-game between close friends and partners.',
      stack: ['HTML', 'CSS', 'Vanilla JavaScript'],
      status: 'completed',
      image: {
        src: 'projects/matchmaker.webp',
        alt: 'The name-matching app with two name fields and a Calculate button',
      },
      links: {
        code: 'https://github.com/dakreath/MatchMaker',
        demo: 'https://dakreath.github.io/MatchMaker/',
      },
    },
    {
      slug: 'mcgill-professor-project',
      category: 'Research · McGill University',
      title: 'Project with a McGill professor',
      // TODO: topic + tech once it starts
      description: 'Starts January 2027.',
      stack: ['Python and/or Java (TBD)'],
      status: 'upcoming',
    },
  ],
}

// status labels: data/statuses.js
