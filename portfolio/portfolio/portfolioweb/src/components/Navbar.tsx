import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { HERO, LINKS, NAV_ITEMS } from '../data/content'
import { useDeviceLocale } from '../hooks/useDeviceLocale'

const SECTION_IDS = [
  'home',
  'about',
  'experience',
  'industry-projects',
  'engineering-projects',
  'contact',
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const { region, time: localTime } = useDeviceLocale()

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setIsOpen(false)

  const navLinkClass = (href: string) => {
    const id = href.replace('#', '')
    const isActive = activeSection === id
    return `border-b py-0.5 text-xs transition-colors focus-ring ${
      isActive
        ? 'border-text-primary text-text-primary'
        : 'border-transparent text-text-secondary hover:border-text-primary hover:text-text-primary'
    }`
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-card focus:px-4 focus:py-2 focus:text-text-inverse focus-ring"
      >
        Skip to main content
      </a>

      <header className="pill-nav fixed inset-x-0 top-0 z-50 px-4 py-3 sm:px-6 lg:px-8">
        <nav
          className="flex items-start justify-between gap-4"
          aria-label="Main navigation"
        >
          <ul className="hidden flex-wrap items-center gap-x-4 gap-y-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={navLinkClass(item.href)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-start gap-6 text-right text-xs leading-tight md:flex">
            <a
              href={LINKS.cv}
              download
              className="border-b border-transparent py-0.5 text-text-secondary transition-colors hover:border-text-primary hover:text-text-primary focus-ring"
            >
              CV
            </a>
            <div>
              <span className="block font-medium text-text-primary">
                {region || 'Your region'}
              </span>
              <span className="tabular-time block text-text-secondary">
                {localTime || '--:--'}
              </span>
            </div>
          </div>

          <a
            href="#home"
            className="text-xs font-medium uppercase tracking-[0.12em] text-text-primary focus-ring md:hidden"
          >
            {HERO.name}
          </a>

          <button
            type="button"
            className="ml-auto p-1 text-text-primary focus-ring md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[45px] z-50 border-b border-black/20 bg-background px-4 py-5 md:hidden"
        >
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href} className="border-t border-black/15">
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between py-3 text-sm text-text-primary focus-ring"
                >
                  {item.label}
                  <span aria-hidden="true">↘</span>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={LINKS.cv}
            download
            onClick={closeMenu}
            className="mt-4 inline-block border-b border-black/20 py-1 text-sm text-text-primary focus-ring"
          >
            Download CV
          </a>
          <p className="mt-5 text-xs text-text-secondary">
            {region || 'Your region'} · <span className="tabular-time">{localTime}</span>
          </p>
        </div>
      )}
    </>
  )
}
