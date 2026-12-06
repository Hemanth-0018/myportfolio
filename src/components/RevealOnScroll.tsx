import { useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

interface RevealOnScrollProps {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  prefersReducedMotion?: boolean
}

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  y = 24,
  prefersReducedMotion = false,
}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const element = containerRef.current
      if (!element || prefersReducedMotion) return

      gsap.fromTo(
        element,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: element,
            start: 'top 86%',
            once: true,
          },
        }
      )
    },
    { scope: containerRef, dependencies: [delay, y, prefersReducedMotion] }
  )

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  )
}
