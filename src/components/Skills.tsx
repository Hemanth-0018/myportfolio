import { RevealOnScroll } from '@/components/RevealOnScroll'
import SplitText from '@/components/SplitText'
import { Separator } from '@/components/ui/separator'
import { SKILL_GROUPS } from '@/data/portfolio'

interface SkillsProps {
  prefersReducedMotion: boolean
}

export function Skills({ prefersReducedMotion }: SkillsProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono text-xs tracking-wider text-[#5F6058] uppercase">
            03 / Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-3 font-display text-[clamp(2.5rem,6.5vw,4.75rem)] leading-[0.95] font-bold tracking-[-0.035em] text-[#22231F]"
          >
            {prefersReducedMotion ? (
              'Tools of the trade'
            ) : (
              <SplitText
                text="Tools of the trade"
                tag="span"
                textAlign="left"
                trigger="view"
                effect="rise"
                mask
                delay={35}
                duration={0.75}
                splitType="words"
                className="font-display leading-[0.95] font-bold tracking-[-0.035em]"
              />
            )}
            <span className="text-[#C5A45D]" aria-hidden="true">
              .
            </span>
          </h2>
        </div>

        <p className="font-mono text-xs leading-relaxed text-[#5F6058] md:col-span-4 md:col-start-9">
          [Skills Note Placeholder] Core languages, frameworks, and tools used
          to design, build, and ship production web software.
        </p>
      </div>

      <Separator className="mt-10 mb-12 bg-border" />

      <div className="grid grid-cols-1 divide-y divide-border border-b border-border md:grid-cols-3 md:divide-x md:divide-y-0">
        {SKILL_GROUPS.map((group, idx) => (
          <RevealOnScroll
            key={group.index}
            prefersReducedMotion={prefersReducedMotion}
            delay={idx * 0.06}
            className="py-8 first:pt-2 md:px-8 md:py-6 md:first:pl-0 md:last:pr-0"
          >
            <p className="font-mono text-[11px] tracking-wider text-[#5F6058] uppercase">
              {group.index}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#22231F]">
              {group.title}
            </h3>

            <ul className="mt-6 space-y-2.5">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-3 text-base text-[#22231F]/90"
                >
                  <span
                    className="size-1.5 shrink-0 bg-[#C5A45D]"
                    aria-hidden="true"
                  />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  )
}
