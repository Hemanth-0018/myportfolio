import { useState, type MouseEvent } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { NAV_LINKS, SITE_META } from '@/data/portfolio'

interface NavbarProps {
  onNavigate: (target: string | number) => void
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault()
    setMobileOpen(false)
    onNavigate(href)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-[#F7F5EF]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6 md:px-10 lg:px-14">
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="group inline-flex items-center gap-2.5 rounded-sm py-1 text-[#22231F] outline-none focus-visible:ring-2 focus-visible:ring-[#C5A45D]"
          aria-label={`${SITE_META.fullName} — Back to top`}
        >
          <span className="font-display text-lg font-bold tracking-tight">
            {SITE_META.initials}
            <span className="text-[#C5A45D]">.</span>
          </span>
          <span className="hidden font-mono text-[11px] tracking-wider text-[#5F6058] uppercase sm:inline">
            {SITE_META.fullName}
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="rounded-sm py-1 font-mono text-xs tracking-wider text-[#22231F]/80 uppercase transition-colors duration-200 hover:text-[#22231F] focus-visible:ring-2 focus-visible:ring-[#C5A45D] focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-[#22231F]/20 bg-transparent font-mono text-[11px] tracking-wider text-[#22231F] uppercase hover:border-[#C5A45D] hover:bg-[#EAE6DC]"
          >
            <a href="#contact" onClick={(e) => handleLinkClick(e, '#contact')}>
              <span
                className="size-1.5 rounded-full bg-[#C5A45D]"
                aria-hidden="true"
              />
              {SITE_META.availabilityBadge}
            </a>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-sm border border-[#22231F]/15 text-[#22231F] transition-colors duration-200 hover:bg-[#EAE6DC] focus-visible:ring-2 focus-visible:ring-[#C5A45D] focus-visible:outline-none md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border bg-[#F7F5EF] px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link, idx) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="flex items-center justify-between border-b border-border/70 pb-3 font-mono text-xs tracking-wider text-[#22231F] uppercase transition-colors duration-200 hover:text-[#8E6F2D] focus-visible:ring-2 focus-visible:ring-[#C5A45D] focus-visible:outline-none"
                >
                  <span>{link.label}</span>
                  <span className="tabular-figures text-[#5F6058]">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  )
}
