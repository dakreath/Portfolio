import { useRef } from 'react'
import { Download } from 'lucide-react'
import { hero, site, socials } from '@/data'
import { asset } from '@/lib/asset.js'
import { FOUR_COLOR_RING } from '@/lib/fourColors.js'
import { openPhotoView } from '@/lib/photoView.js'
import { Button } from '@/components/ui/button'
import BrandIcon from '@/components/ui/BrandIcon.jsx'
import Layer from '@/components/ui/Layer.jsx'
import TextLink from '@/components/ui/TextLink.jsx'
import PhotoArrows from '@/components/ui/PhotoArrows.jsx'
import HeroIntroText from './HeroIntroText.jsx'

// Top of the page: status + photo, the intro (HeroIntroText.jsx), buttons, then a facts card.

// the two profiles recruiters actually check
const quickProfiles = socials.filter((social) => ['linkedin', 'github'].includes(social.id))

function Hero() {
  // the arrow needs to know where these are
  const sectionRef = useRef(null)
  const nameRef = useRef(null)
  const photoRef = useRef(null)

  return (
    <Layer id="top" first className="pb-section">
      <section ref={sectionRef} className="wrap relative pt-12 md:pt-20">
        {/* keeps the McGill line level with the middle of my photo */}
        <div className="flex items-center justify-between gap-6 duration-700 animate-in fade-in fill-mode-both">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <p className="eyebrow glass inline-flex items-center gap-2 rounded-full bg-tertiary/90 px-3 py-1.5 text-tertiary-foreground">
              <span className="size-1.5 rounded-full bg-background" aria-hidden="true" />
              {hero.status}
            </p>
            <p className="eyebrow">{hero.eyebrow}</p>
          </div>

          {/* my photo with a slowly turning 4-color ring. Click for the full view. */}
          <button
            ref={photoRef}
            type="button"
            onClick={openPhotoView}
            aria-label="View my photo in full"
            className="relative -mr-2 shrink-0 cursor-zoom-in rounded-full p-px md:-mr-8 outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-[spin_12s_linear_infinite] rounded-full opacity-60 motion-reduce:animate-none"
              style={{ background: FOUR_COLOR_RING }}
            />
            <span className="relative block rounded-full bg-background p-1">
              <img
                src={asset(site.photo.srcSmall)}
                srcSet={`${asset(site.photo.srcSmall)} 400w, ${asset(site.photo.src)} 800w`}
                sizes="(max-width: 768px) 96px, 160px"
                width="400"
                height="400"
                alt={site.photo.alt}
                fetchpriority="high"
                decoding="async"
                data-tilt
                className="size-24 rounded-full object-cover md:size-40"
              />
            </span>
          </button>
        </div>

        {/* the intro */}
        <HeroIntroText nameRef={nameRef} />

        {/* arrow from my name to my photo */}
        <PhotoArrows boxRef={sectionRef} nameRef={nameRef} photoRef={photoRef} />

        {/* résumé, work, email and profiles up front. External links open in a new tab. */}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 duration-700 animate-in fade-in slide-in-from-bottom-4 fill-mode-both delay-1000">
          <Button size="lg" asChild>
            <a href={asset(site.resume.href)} download={site.resume.filename}>
              <Download /> Download résumé
            </a>
          </Button>
          {hero.actions.map((action) => (
            <TextLink key={action.label} href={action.href}>
              {action.label}
            </TextLink>
          ))}
          <ul className="flex gap-2" aria-label="Profiles">
            {quickProfiles.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  title={social.label}
                  className="glass grid size-11 place-items-center rounded-full bg-foreground/[0.06] transition-colors hover:bg-primary"
                >
                  <BrandIcon name={social.icon} className="size-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* quick facts */}
        <dl
          data-reveal
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-8 glass rounded-lg bg-foreground/[0.05] p-8 text-foreground md:mt-24 md:p-10"
        >
          {hero.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="eyebrow text-highlight">{fact.label}</dt>
              <dd className="mt-2">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </Layer>
  )
}

export default Hero
