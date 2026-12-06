import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import SplitText from '@/components/SplitText'
import { Button } from '@/components/ui/button'
import { NAV_LINKS, SITE_META } from '@/data/portfolio'

interface HeroProps {
  onNavigate: (target: string | number) => void
  prefersReducedMotion: boolean
}

export function Hero({ onNavigate, prefersReducedMotion }: HeroProps) {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="mx-auto max-w-[1360px] px-6 pt-10 pb-20 md:px-10 md:pt-14 md:pb-28 lg:px-14"
    >
      {/* Top Swiss Editorial Meta Strip */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4 font-mono text-[11px] tracking-wider text-[#5F6058] uppercase">
        <span className="tabular-figures">[00] {SITE_META.editionLabel}</span>
        <span className="flex items-center gap-2">
          <span>{SITE_META.location}</span>
          <span aria-hidden="true" className="text-[#C5A45D]">
            /
          </span>
          <span>{SITE_META.availability}</span>
        </span>
      </div>

      {/* Role Eyebrow */}
      <div className="mt-10 flex items-center gap-3 md:mt-14">
        <span className="h-px w-8 bg-[#C5A45D]" aria-hidden="true" />
        <p className="font-mono text-xs tracking-wider text-[#5F6058] uppercase">
          {SITE_META.roleLabel}
        </p>
      </div>

      {/* Oversized Asymmetric Display Typography */}
      <h1
        id="hero-heading"
        className="mt-6 font-display leading-[0.86] font-extrabold tracking-[-0.045em] text-[#22231F] select-none"
      >
        <span className="block text-[clamp(4.25rem,14vw,11.5rem)]">
          {prefersReducedMotion ? (
            SITE_META.firstName
          ) : (
            <SplitText
              text={SITE_META.firstName}
              tag="span"
              textAlign="left"
              trigger="load"
              effect="rise"
              mask
              delay={45}
              duration={0.85}
              splitType="chars"
              className="font-display leading-[0.86] font-extrabold tracking-[-0.045em]"
            />
          )}
        </span>

        <span className="relative mt-2 flex flex-wrap items-center gap-4 md:mt-1 md:pl-[14%] lg:pl-[18%]">
          <span className="display-outline block text-[clamp(4.25rem,14vw,11.5rem)]">
            {prefersReducedMotion ? (
              SITE_META.lastName
            ) : (
              <SplitText
                text={SITE_META.lastName}
                tag="span"
                textAlign="left"
                trigger="load"
                effect="rise"
                mask
                delay={55}
                duration={0.9}
                splitType="chars"
                className="display-outline font-display leading-[0.86] font-extrabold tracking-[-0.045em]"
              />
            )}
          </span>

          <span className="inline-flex items-center gap-2 border border-[#22231F]/25 bg-[#F7F5EF] px-2.5 py-1 font-mono text-[10px] tracking-widest text-[#22231F] uppercase">
            <span className="size-1.5 bg-[#C5A45D]" aria-hidden="true" />
            Portfolio
          </span>
        </span>
      </h1>

      {/* Asymmetric Lower Hero Grid */}
      <div className="mt-12 grid grid-cols-1 gap-10 border-t border-border pt-8 md:mt-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6 lg:col-span-6">
          <p className="max-w-xl text-base leading-relaxed text-[#22231F] md:text-lg">
            {SITE_META.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              onClick={() => onNavigate('#work')}
              className="bg-[#22231F] px-6 font-mono text-xs tracking-wider text-[#F7F5EF] uppercase hover:bg-[#22231F]/90"
            >
              Selected Work
              <ArrowDownRight className="size-4 text-[#C5A45D]" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate('#contact')}
              className="border-[#22231F]/25 bg-transparent px-6 font-mono text-xs tracking-wider text-[#22231F] uppercase hover:border-[#C5A45D] hover:bg-[#EAE6DC]"
            >
              Get in Touch
              <ArrowUpRight className="size-4" />
            </Button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
          <p className="text-sm leading-relaxed text-[#5F6058]">
            {SITE_META.heroSecondaryNote}
          </p>

          <div className="border-t border-border pt-4">
            <p className="font-mono text-[11px] tracking-wider text-[#5F6058] uppercase">
              Index
            </p>
            <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-2">
              {NAV_LINKS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(item.href)
                    }}
                    className="group inline-flex items-center gap-2 font-mono text-xs text-[#22231F] transition-colors duration-200 hover:text-[#8E6F2D] focus-visible:ring-2 focus-visible:ring-[#C5A45D] focus-visible:outline-none"
                  >
                    <span className="tabular-figures text-[#C5A45D]">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
