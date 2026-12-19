import { sections } from '@/data'
import Layer from './Layer.jsx'

// sections with numbered: false are skipped
const numberedSections = sections.filter((section) => section.numbered !== false)

// "01", "02"... from the order in data/site.js
export function sectionNumber(id) {
  const position = numberedSections.findIndex((section) => section.id === id) + 1
  return position > 0 ? String(position).padStart(2, '0') : null
}

// Shared section layout: "01 · about" + title on the left (sticky), content on the right.
// Stacks on phones. dark = black sheet with orange labels.
function Section({ id, title, intro, dark = false, children }) {
  const number = sectionNumber(id)
  const label = sections.find((section) => section.id === id)?.label ?? id
  const line = 'border-border'

  return (
    <Layer id={id} dark={dark} className="pb-section pt-16 md:pt-24">
      <section className="wrap rail" aria-labelledby={`${id}-title`}>
        <header data-reveal className={`rail-label border-t ${line} pt-6 md:sticky md:top-28 md:self-start`}>
          <p className={`eyebrow ${dark ? 'text-highlight' : ''}`}>
            {number && `${number} · `}
            {label}
          </p>
          <h2 id={`${id}-title`} className="mt-4 text-title font-semibold">
            {title}
          </h2>
          {intro && (
            <p className={`mt-4 max-w-xs ${dark ? 'text-copy' : 'text-muted-foreground'}`}>{intro}</p>
          )}
        </header>
        <div className={`rail-content md:border-t ${line} md:pt-6`}>{children}</div>
      </section>
    </Layer>
  )
}

export default Section
