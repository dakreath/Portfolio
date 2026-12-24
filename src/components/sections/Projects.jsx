import { ArrowUpRight } from 'lucide-react'
import { projects, projectStatuses, socials } from '@/data'
import { asset } from '@/lib/asset.js'
import { Button } from '@/components/ui/button'
import Section from '@/components/ui/Section.jsx'
import StatusDot from '@/components/ui/StatusDot.jsx'
import TextLink from '@/components/ui/TextLink.jsx'

// Numbered project list (data in data/projects.js).
// Projects with a screenshot get a wide card, the rest go two per row.

// screenshot cards first (in my order from projects.js), then finished, in progress, upcoming
function rank(project) {
  if (project.image) return 0
  if (project.status === 'completed') return 1
  return project.status === 'in-progress' ? 2 : 3
}
const sortedProjects = [...projects.items]
  .sort((a, b) => rank(a) - rank(b))
  .map((project, i) => ({ ...project, number: String(i + 1).padStart(2, '0') })) // 01, 02...

const featured = sortedProjects.filter((project) => project.image)
const compact = sortedProjects.filter((project) => !project.image)

// cards cycle pink / white / orange / red. --glow makes the hover glow match the card.
// Written out in full because Tailwind can't see class names built from variables.
const GLASS_TINTS = [
  'tinted-glass bg-tertiary/15 ring-1 ring-inset ring-tertiary/40 [--glow:var(--pink)]',
  'tinted-glass bg-foreground/10 ring-1 ring-inset ring-foreground/30 [--glow:var(--headline)]',
  'tinted-glass bg-primary/15 ring-1 ring-inset ring-primary/40 [--glow:var(--orange)]',
  'tinted-glass bg-secondary/15 ring-1 ring-inset ring-secondary/40 [--glow:var(--red)]',
]
const glassTint = (position) => GLASS_TINTS[position % GLASS_TINTS.length]
const github = socials.find((social) => social.id === 'github')

// what every card shows: number, status, title, one line, the stack and links.
// onColor turns the small labels orange.
function ProjectDetails({ project, onColor = false }) {
  const status = projectStatuses[project.status]
  const { code, demo } = project.links ?? {}
  const label = onColor ? 'eyebrow text-highlight' : 'eyebrow'
  const strong = 'text-foreground'
  const body = 'text-copy'

  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className={`eyebrow ${strong}`}>{project.number}</span>
        <span className={label}>{project.category}</span>
        <span className={`${label} inline-flex items-center gap-2`}>
          <StatusDot icon={status.icon} />
          {status.label}
        </span>
      </div>

      <h3 className="mt-4 text-title font-semibold">{project.title}</h3>
      <p className={`mt-3 max-w-xl ${body}`}>{project.description}</p>
      {/* no stack yet? skip the line */}
      {project.stack.length > 0 && (
        <p className="mt-1 font-mono text-sm text-foreground">{project.stack.join(' · ')}</p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        {demo && (
          <Button asChild>
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${project.title} (opens in a new tab)`}
            >
              Live demo <ArrowUpRight />
            </a>
          </Button>
        )}
        {code && (
          <TextLink href={code} aria-label={`Code for ${project.title} on GitHub (opens in a new tab)`}>
            View code
          </TextLink>
        )}
        {!code && !demo && <span className={label}>Links coming soon</span>}
      </div>
    </>
  )
}

function Projects() {
  return (
    <Section id="projects" title={projects.title} intro="Finished work first, then what I'm building now.">
      <ol>
        {/* wide cards. The screenshot stays blurred on purpose, the links show the real thing */}
        {featured.map((project, i) => (
          <li
            key={project.slug}
            data-reveal
            className={`mb-6 grid items-center gap-8 glass rounded-lg p-8 text-foreground md:p-10 lg:grid-cols-9 ${glassTint(i)}`}
          >
            <div className="lg:col-span-4">
              <ProjectDetails project={project} onColor />
            </div>
            <div
              aria-hidden="true"
              data-tilt
              className="overflow-hidden rounded-xl ring-1 ring-foreground/15 lg:col-span-5"
            >
              <img
                src={asset(project.image.src)}
                alt=""
                width="960"
                height="600"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full scale-110 object-cover blur-xl grayscale" // scale up to hide the blurry edges
              />
            </div>
          </li>
        ))}

        {/* the rest, two per row */}
        <li className="grid gap-6 lg:grid-cols-2">
          {compact.map((project, i) => (
            <div
              key={project.slug}
              data-reveal
              style={{ '--delay': `${i * 0.12}s` }}
              className={`glass rounded-lg p-8 text-foreground md:p-10 ${glassTint(featured.length + i)}`}
            >
              <ProjectDetails project={project} onColor />
            </div>
          ))}
        </li>
      </ol>

      {github && (
        // link to the rest of my GitHub
        <div
          data-reveal
          className="mt-14 flex flex-wrap items-center justify-between gap-4 glass rounded-lg bg-foreground/[0.05] px-8 py-6 text-foreground"
        >
          <p className="text-lead">See everything else I build on GitHub.</p>
          <TextLink href={github.href}>
            Visit my GitHub
          </TextLink>
        </div>
      )}
    </Section>
  )
}

export default Projects
