import { useState } from 'react'
import { skills, skillStatuses } from '@/data'
import { cn } from '@/lib/utils'
import Section from '@/components/ui/Section.jsx'
import StatusDot from '@/components/ui/StatusDot.jsx'

// strongest first
const statusOrder = Object.keys(skillStatuses)
const sortByStatus = (list) =>
  [...list].sort((a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status))

// coursework languages get a pink shade + underline (pink so they don't look like links)
const courseworkLook =
  'rounded bg-tertiary/15 px-1 underline decoration-tertiary decoration-2 underline-offset-4'

// Dot legend on top (click one to filter, again to clear), then a row per category.
function Skills() {
  const [highlight, setHighlight] = useState(null)
  const toggle = (id) => setHighlight((current) => (current === id ? null : id))

  return (
    <Section id="skills" title={skills.title}>
      {/* legend / filter */}
      <div
        role="group"
        aria-label="Highlight skills by status"
        className="glass mb-8 inline-flex flex-wrap gap-1 rounded-full bg-tertiary/90 p-1.5"
      >
        {Object.entries(skillStatuses).map(([id, status]) => {
          const isActive = highlight === id
          return (
            <button
              key={id}
              type="button"
              aria-pressed={isActive}
              onClick={() => toggle(id)}
              className={cn(
                'eyebrow inline-flex min-h-10 items-center gap-2 rounded-full px-3 transition-colors',
                isActive ? 'bg-background text-foreground' : 'text-tertiary-foreground hover:bg-background/20'
              )}
            >
              <StatusDot icon={status.icon} />
              {status.label}
            </button>
          )
        })}
      </div>

      {/* what the pink underline means */}
      <p className="eyebrow mb-8 flex items-center gap-2">
        <span className={cn(courseworkLook, 'normal-case text-foreground')} aria-hidden="true">
          Python
        </span>
        = from coursework
      </p>

      <dl>
        {skills.categories.map((category, i) => (
          <div
            key={category.name}
            data-reveal
            style={{ '--delay': `${i * 0.08}s` }}
            className="grid gap-x-8 gap-y-3 border-t py-6 md:grid-cols-9"
          >
            <dt className="eyebrow pt-1 md:col-span-2">{category.name}</dt>
            <dd className="md:col-span-7">
              <ul className="flex flex-wrap gap-x-6 gap-y-3">
                {sortByStatus(category.skills).map((skill) => {
                  const status = skillStatuses[skill.status]
                  const isDimmed = highlight && highlight !== skill.status
                  const isLit = highlight === skill.status
                  return (
                    <li
                      key={skill.name}
                      className={cn(
                        'inline-flex items-center gap-2 transition-[opacity,transform] duration-300',
                        isDimmed && 'opacity-25',
                        isLit && '-translate-y-0.5 font-semibold'
                      )}
                    >
                      <StatusDot icon={status.icon} />
                      <span className={cn(skill.coursework && courseworkLook)}>{skill.name}</span>
                      <span className="sr-only">
                        ({status.label}
                        {skill.coursework && ', from coursework'})
                      </span>
                    </li>
                  )
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export default Skills
