import { about } from '@/data'
import Section from '@/components/ui/Section.jsx'
import QuickSort from './QuickSort.jsx'

// About: a few lines about me, then Quick Sort.
function About() {
  return (
    <Section id="about" title={about.title}>
      {/* glass card */}
      <div data-reveal className="glass rounded-lg bg-foreground/[0.05] p-8 text-foreground md:p-12">
        <div className="max-w-3xl space-y-6 text-lead">
          {about.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-10 max-w-3xl">
          <QuickSort />
        </div>
      </div>
    </Section>
  )
}

export default About
