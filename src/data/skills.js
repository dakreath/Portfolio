// My skills, one row per category.
// status: 'completed' | 'learning' | 'pending'. coursework: true = learned it in class.
export const skills = {
  title: 'Skills',
  categories: [
    {
      name: 'languages',
      skills: [
        { name: 'Python', status: 'completed', coursework: true },
        { name: 'JavaScript', status: 'completed' },
        { name: 'TypeScript', status: 'learning' },
        { name: 'Java', status: 'completed', coursework: true },
        { name: 'C', status: 'learning', coursework: true },
        { name: 'Bash', status: 'learning', coursework: true }, // TODO: double-check this status
      ],
    },
    {
      name: 'frontend',
      skills: [
        { name: 'React', status: 'completed' },
        { name: 'Tailwind CSS', status: 'completed' },
        { name: 'HTML', status: 'completed' },
        { name: 'CSS', status: 'completed' },
        { name: 'Vite', status: 'completed' },
        { name: 'Framer Motion', status: 'completed' },
        { name: 'Next.js', status: 'pending' },
      ],
    },
    {
      name: 'backend & databases',
      skills: [
        { name: 'FastAPI', status: 'learning' },
        { name: 'Node.js', status: 'pending' },
        { name: 'Express', status: 'pending' },
        { name: 'PostgreSQL', status: 'pending' },
        { name: 'MySQL', status: 'pending' },
      ],
    },
    {
      name: 'tools',
      skills: [
        { name: 'Git', status: 'completed' },
        { name: 'GitHub', status: 'completed' },
        { name: 'VS Code', status: 'completed' },
        { name: 'IntelliJ IDEA', status: 'completed' },
        { name: 'Linux', status: 'completed' },
        { name: 'Docker', status: 'pending' },
        { name: 'Figma', status: 'pending' },
        { name: 'AWS', status: 'pending' },
      ],
    },
  ],
}

// flat list for the counts and the SEO keywords
export const allSkills = skills.categories.flatMap((category) => category.skills)
