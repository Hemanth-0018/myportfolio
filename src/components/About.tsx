import { RevealOnScroll } from '@/components/RevealOnScroll'
import SplitText from '@/components/SplitText'
import { Separator } from '@/components/ui/separator'
import { ABOUT_CONTENT, SITE_META } from '@/data/portfolio'

interface AboutProps {
  prefersReducedMotion: boolean
}

export function About({ prefersReducedMotion }: AboutProps) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <Separator className="mb-16 bg-border md:mb-24" />

      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-12">
        {/* Left Visual Monogram / Portrait Frame */}
        <RevealOnScroll
          prefersReducedMotion={prefersReducedMotion}
          className="md:col-span-5"
        >
          <div className="relative aspect-square border border-[#22231F]/12 bg-[#EAE6DC] p-6 md:p-8">
            <div className="relative flex h-full w-full items-center justify-center border border-[#22231F]/12">
              <span
                className="absolute -top-px -left-px size-3 border-t-2 border-l-2 border-[#C5A45D]"
                aria-hidden="true"
              />
              <span
                className="absolute -right-px -bottom-px size-3 border-r-2 border-b-2 border-[#C5A45D]"
                aria-hidden="true"
              />

              <img
                src="/por.png"
                alt="Hemanth - Full Stack Developer"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <span className="absolute bottom-4 left-4 border border-[#22231F]/15 bg-[#F7F5EF] px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#22231F] uppercase">
                {ABOUT_CONTENT.visualCaption}
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Right Editorial Bio Column */}
        <RevealOnScroll
          prefersReducedMotion={prefersReducedMotion}
          delay={0.08}
          className="md:col-span-6 md:col-start-7"
        >
          <p className="font-mono text-xs tracking-wider text-[#5F6058] uppercase">
            {ABOUT_CONTENT.eyebrow}
          </p>

          <h2
            id="about-heading"
            className="mt-4 font-display text-[clamp(2.25rem,5.2vw,4rem)] leading-[0.98] font-bold tracking-[-0.03em] text-[#22231F]"
          >
            {prefersReducedMotion ? (
              <>
                <span className="block">{ABOUT_CONTENT.headingLead}</span>
                <span className="block text-[#C5A45D]">
                  {ABOUT_CONTENT.headingAccent}
                </span>
                <span className="block">{ABOUT_CONTENT.headingTail}</span>
              </>
            ) : (
              <>
                <SplitText
                  text={ABOUT_CONTENT.headingLead}
                  tag="span"
                  textAlign="left"
                  trigger="view"
                  effect="rise"
                  mask
                  delay={30}
                  duration={0.7}
                  splitType="words"
                  className="block font-display leading-[0.98] font-bold tracking-[-0.03em]"
                />
                <span className="block text-[#C5A45D]">
                  {ABOUT_CONTENT.headingAccent}
                </span>
                <span className="block">{ABOUT_CONTENT.headingTail}</span>
              </>
            )}
          </h2>

          <p className="mt-8 text-base leading-relaxed text-[#22231F] md:text-lg">
            {ABOUT_CONTENT.leadParagraph}
          </p>

          <p className="mt-5 text-base leading-relaxed text-[#5F6058]">
            {ABOUT_CONTENT.secondaryParagraph}
          </p>

          <dl className="mt-10 border-t border-border">
            {ABOUT_CONTENT.details.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 gap-1 border-b border-border py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <dt className="font-mono text-[11px] tracking-wider text-[#5F6058] uppercase sm:col-span-4">
                  {row.label}
                </dt>
                <dd className="text-sm font-medium text-[#22231F] sm:col-span-8">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </RevealOnScroll>
      </div>
    </section>
  )
}
