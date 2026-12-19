import { journey } from '@/data'
import Section from '@/components/ui/Section.jsx'

// Milestones table: date, role, one line. Stacks on phones.
function Journey() {
  return (
    <Section id="journey" title={journey.title} intro="Work, school, workshops and events, newest first.">
      <ol>
        {journey.milestones.map((milestone, i) => {
          const [role, place] = milestone.title.split(' · ')
          const isCurrent = milestone.when.includes('Now')

          return (
            <li
              key={milestone.title}
              data-reveal
              style={{ '--delay': `${Math.min(i, 4) * 0.06}s` }} // stagger the first few
              className="group grid gap-x-8 gap-y-1 border-b py-6 first:pt-0 md:grid-cols-9"
            >
              {/* pink pill for current roles */}
              <span className="self-start md:col-span-2">
                <span
                  className={`eyebrow inline-flex items-center gap-2 ${isCurrent ? 'glass -ml-3 rounded-full bg-tertiary/90 px-3 py-1 text-tertiary-foreground' : 'pt-1'}`}
                >
                  {isCurrent && <span className="size-1.5 rounded-full bg-background" aria-label="Current" />}
                  {milestone.when}
                </span>
              </span>
              <h3 className="font-semibold transition-transform duration-300 group-hover:translate-x-2 md:col-span-3">
                {role}
                {place && <span className="block font-normal text-muted-foreground">{place}</span>}
              </h3>
              <p className="text-copy md:col-span-4">{milestone.body}</p>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}

export default Journey
