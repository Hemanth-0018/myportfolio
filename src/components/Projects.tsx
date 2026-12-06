import { ArrowUpRight, GitBranch } from 'lucide-react'
import { RevealOnScroll } from '@/components/RevealOnScroll'
import SplitText from '@/components/SplitText'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { PROJECTS } from '@/data/portfolio'

interface ProjectsProps {
  prefersReducedMotion: boolean
}

export function Projects({ prefersReducedMotion }: ProjectsProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1360px] px-6 py-20 md:px-10 md:py-28 lg:px-14"
    >
      {/* Section Header */}
      <div className="grid grid-cols-1 items-end gap-6 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="font-mono text-xs tracking-wider text-[#5F6058] uppercase">
            01 / Selected Work
          </p>
          <h2
            id="work-heading"
            className="mt-3 font-display text-[clamp(2.75rem,7vw,5.25rem)] leading-[0.94] font-bold tracking-[-0.035em] text-[#22231F]"
          >
            {prefersReducedMotion ? (
              'Selected work'
            ) : (
              <SplitText
                text="Selected work"
                tag="span"
                textAlign="left"
                trigger="view"
                effect="rise"
                mask
                delay={35}
                duration={0.75}
                splitType="words"
                className="font-display leading-[0.94] font-bold tracking-[-0.035em]"
              />
            )}
            <span className="text-[#C5A45D]" aria-hidden="true">
              .
            </span>
          </h2>
        </div>

        <p className="font-mono text-xs leading-relaxed text-[#5F6058] md:col-span-4 md:col-start-9">
          [Section Intro Placeholder] A curated set of recent engineering builds,
          highlighting architecture, interface precision, and shipped code.
        </p>
      </div>

      <Separator className="mt-10 mb-14 bg-border md:mb-20" />

      {/* Alternating Asymmetric Project Rows */}
      <div className="flex flex-col gap-20 md:gap-28">
        {PROJECTS.map((project, idx) => {
          const isReversed = idx % 2 === 1

          return (
            <RevealOnScroll
              key={project.index}
              prefersReducedMotion={prefersReducedMotion}
              delay={0.05}
            >
              <article
                aria-labelledby={`project-title-${project.index}`}
                className="group grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                {/* Visual Frame */}
                <div
                  className={
                    isReversed
                      ? 'md:col-span-6 md:order-2'
                      : 'md:col-span-6 md:order-1'
                  }
                >
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#22231F]/12 bg-[#EAE6DC] p-6 transition-colors duration-300 group-hover:border-[#C5A45D]/70 md:p-8">
                    {/* Inner Swiss Hairline Frame */}
                    <div className="relative flex h-full w-full items-center justify-center border border-[#22231F]/12">
                      {/* Subtle Gold Corner Ticks */}
                      <span
                        className="absolute -top-px -left-px size-3 border-t-2 border-l-2 border-[#C5A45D]"
                        aria-hidden="true"
                      />
                      <span
                        className="absolute -right-px -bottom-px size-3 border-r-2 border-b-2 border-[#C5A45D]"
                        aria-hidden="true"
                      />

                      <img
                        src={project.image}
                        alt={`${project.title} preview`}
                        className="h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        loading="lazy"
                      />

                      <span className="absolute bottom-4 left-4 border border-[#22231F]/15 bg-[#F7F5EF] px-3 py-1.5 font-mono text-[10px] tracking-wider text-[#22231F] uppercase">
                        {project.imageLabel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Project Copy & Links */}
                <div
                  className={
                    isReversed
                      ? 'md:col-span-5 md:order-1'
                      : 'md:col-span-5 md:col-start-8 md:order-2'
                  }
                >
                  <div className="flex items-center gap-3 font-mono text-[11px] tracking-wider text-[#5F6058] uppercase">
                    <span className="tabular-figures text-[#22231F]">
                      {project.index}
                    </span>
                    <span className="text-[#C5A45D]" aria-hidden="true">
                      /
                    </span>
                    <span>{project.category}</span>
                    <span className="text-[#22231F]/25" aria-hidden="true">
                      —
                    </span>
                    <span className="tabular-figures">{project.year}</span>
                  </div>

                  <h3
                    id={`project-title-${project.index}`}
                    className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-[#22231F] md:text-4xl"
                  >
                    {project.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-[#5F6058]">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <ul
                    className="mt-6 flex flex-wrap gap-2"
                    aria-label={`Technologies used in ${project.title}`}
                  >
                    {project.tags.map((tag) => (
                      <li key={tag}>
                        <Badge
                          variant="outline"
                          className="rounded-sm border-[#22231F]/18 bg-transparent px-2.5 py-1 font-mono text-[11px] font-normal tracking-wide text-[#22231F]"
                        >
                          {tag}
                        </Badge>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Button
                      asChild
                      size="sm"
                      className="bg-[#22231F] font-mono text-[11px] tracking-wider text-[#F7F5EF] uppercase hover:bg-[#22231F]/90"
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                        <ArrowUpRight className="size-3.5 text-[#C5A45D]" />
                      </a>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-[#22231F]/20 bg-transparent font-mono text-[11px] tracking-wider text-[#22231F] uppercase hover:border-[#C5A45D] hover:bg-[#EAE6DC]"
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <GitBranch className="size-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    </Button>
                  </div>

                  <p className="mt-5 border-t border-border pt-3 font-mono text-[11px] text-[#5F6058]">
                    {project.highlightNote}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          )
        })}
      </div>
    </section>
  )
}
