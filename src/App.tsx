import { About } from '@/components/About'
import { ContactFooter } from '@/components/ContactFooter'
import { Hero } from '@/components/Hero'
import { Navbar } from '@/components/Navbar'
import { Projects } from '@/components/Projects'
import { Skills } from '@/components/Skills'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'

export function App() {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { scrollToTarget } = useSmoothScroll(prefersReducedMotion)

  return (
    <div className="min-h-screen bg-[#F7F5EF] font-sans text-[#22231F]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-sm focus:bg-[#22231F] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F7F5EF] focus:ring-2 focus:ring-[#C5A45D] focus:outline-none"
      >
        Skip to main content
      </a>

      <Navbar onNavigate={scrollToTarget} />

      <main id="main-content">
        <Hero
          onNavigate={scrollToTarget}
          prefersReducedMotion={prefersReducedMotion}
        />
        <Projects prefersReducedMotion={prefersReducedMotion} />
        <About prefersReducedMotion={prefersReducedMotion} />
        <Skills prefersReducedMotion={prefersReducedMotion} />
      </main>

      <ContactFooter
        onNavigate={scrollToTarget}
        prefersReducedMotion={prefersReducedMotion}
      />
    </div>
  )
}

export default App
