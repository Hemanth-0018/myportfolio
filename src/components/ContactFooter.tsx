import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { RevealOnScroll } from '@/components/RevealOnScroll'
import SplitText from '@/components/SplitText'
import { SITE_META, SOCIAL_LINKS } from '@/data/portfolio'

interface ContactFooterProps {
  onNavigate: (target: string | number) => void
  prefersReducedMotion: boolean
}

export function ContactFooter({
  onNavigate,
  prefersReducedMotion,
}: ContactFooterProps) {
  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="mt-12 bg-[#22231F] text-[#F7F5EF]"
    >
      <div className="mx-auto max-w-[1360px] px-6 pt-20 pb-12 md:px-10 md:pt-28 md:pb-16 lg:px-14">
        {/* Top Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-wider text-[#F7F5EF]/65 uppercase">
          <span>04 / Contact</span>
          <span>
            {SITE_META.location} — {SITE_META.availability}
          </span>
        </div>

        {/* Display Headline */}
        <RevealOnScroll prefersReducedMotion={prefersReducedMotion}>
          <h2
            id="contact-heading"
            className="mt-10 font-display text-[clamp(3rem,9vw,7.5rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-[#F7F5EF]"
          >
            {prefersReducedMotion ? (
              <>
                <span className="block">Let&apos;s make</span>
                <span className="block">
                  something <span className="text-[#C5A45D]">matter.</span>
                </span>
              </>
            ) : (
              <>
                <SplitText
                  text="Let's make"
                  tag="span"
                  textAlign="left"
                  trigger="view"
                  effect="rise"
                  mask
                  delay={30}
                  duration={0.75}
                  splitType="words"
                  className="block font-display leading-[0.9] font-extrabold tracking-[-0.04em]"
                />
                <span className="block">
                  something <span className="text-[#C5A45D]">matter.</span>
                </span>
              </>
            )}
          </h2>
        </RevealOnScroll>

        {/* Divider */}
        <div className="mt-14 h-px w-full bg-[#F7F5EF]/15 md:mt-20" />

        {/* Email + Social Links */}
        <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#F7F5EF]/60 uppercase">
              Direct Email Placeholder
            </p>
            <a
              href={`mailto:${SITE_META.email}`}
              className="group mt-2 inline-flex items-center gap-3 rounded-sm font-display text-2xl font-bold tracking-tight text-[#F7F5EF] transition-colors duration-200 hover:text-[#C5A45D] focus-visible:ring-2 focus-visible:ring-[#C5A45D] focus-visible:outline-none md:text-3xl"
            >
              <Mail
                className="size-5 text-[#C5A45D] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
              <span>{SITE_META.email}</span>
              <ArrowUpRight
                className="size-6 text-[#C5A45D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-wider text-[#F7F5EF]/60 uppercase md:text-right">
              Social Channels (Placeholder Links)
            </p>
            <ul className="mt-3 flex flex-wrap items-center gap-6 md:justify-end">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 rounded-sm font-mono text-xs tracking-wider text-[#F7F5EF]/85 uppercase transition-colors duration-200 hover:text-[#C5A45D] focus-visible:ring-2 focus-visible:ring-[#C5A45D] focus-visible:outline-none"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight
                      className="size-3.5 text-[#C5A45D] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#F7F5EF]/12 pt-8 font-mono text-[11px] tracking-wider text-[#F7F5EF]/55 uppercase sm:flex-row sm:items-center">
          <p className="tabular-figures">
            &copy; {SITE_META.copyrightYear} {SITE_META.fullName} — All rights
            reserved.
          </p>

          <button
            type="button"
            onClick={() => onNavigate(0)}
            className="inline-flex items-center gap-1.5 rounded-sm py-1 text-[#F7F5EF]/75 transition-colors duration-200 hover:text-[#C5A45D] focus-visible:ring-2 focus-visible:ring-[#C5A45D] focus-visible:outline-none"
          >
            <span>Back to top</span>
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
