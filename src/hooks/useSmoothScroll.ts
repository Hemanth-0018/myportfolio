import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll(prefersReducedMotion: boolean) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current = null
      return
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReducedMotion])

  const scrollToTarget = (selectorOrTop: string | number) => {
    if (typeof selectorOrTop === 'number') {
      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(selectorOrTop)
      } else {
        window.scrollTo({ top: selectorOrTop, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
      }
      return
    }

    const element = document.querySelector(selectorOrTop)
    if (!element) return

    if (lenisRef.current && !prefersReducedMotion) {
      lenisRef.current.scrollTo(element as HTMLElement, { offset: -72 })
    } else {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }

  return { scrollToTarget }
}
