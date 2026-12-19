import { useEffect, useState } from 'react'
import { usePageEffects } from '@/hooks/usePageEffects.js'

import ColorSheet from '@/components/layout/ColorSheet.jsx'
import CommandPalette from '@/components/layout/CommandPalette.jsx'
import Footer from '@/components/layout/Footer.jsx'
import Header from '@/components/layout/Header.jsx'
import TopRod from '@/components/layout/TopRod.jsx'
import PhotoView from '@/components/layout/PhotoView.jsx'
import Welcome from '@/components/layout/Welcome.jsx'

// sections, top to bottom
import About from '@/components/sections/About.jsx'
import Contact from '@/components/sections/Contact.jsx'
import Hero from '@/components/sections/Hero.jsx'
import Journey from '@/components/sections/Journey.jsx'
import Projects from '@/components/sections/Projects.jsx'
import Skills from '@/components/sections/Skills.jsx'

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false) // ⌘K menu
  usePageEffects() // reveal, glass light, tilt

  // page behind the welcome screen is inert until it closes
  const [welcomeOpen, setWelcomeOpen] = useState(false)
  useEffect(() => {
    setWelcomeOpen(document.documentElement.classList.contains('welcome'))
  }, [])
  const behindWelcome = welcomeOpen ? { inert: '' } : {}

  return (
    <>
      <Welcome onClose={() => setWelcomeOpen(false)} />

      <div {...behindWelcome}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>

        {/* the 4-color line around the window */}
        <TopRod />
        <Header onOpenPalette={() => setPaletteOpen(true)} />

        <main id="main">
          <Hero />
          <About />
          <Projects />
          <Journey />
          <Skills />
          <Contact />
        </main>

        <Footer />
      </div>
      <CommandPalette open={paletteOpen} setOpen={setPaletteOpen} />
      <ColorSheet />
      <PhotoView />
    </>
  )
}

export default App
