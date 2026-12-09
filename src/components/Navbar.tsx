import { useEffect, useState } from 'react'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'

interface NavbarProps {
  dark: boolean
  onToggleTheme: () => void
}

const NAV_LINKS = ['About', 'Skills', 'Experience', 'Projects', 'Contact']

export function Navbar({ dark, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')

  useEffect(() => {
    const sections = NAV_LINKS
      .map((link) => document.getElementById(link.toLowerCase()))
      .filter((section): section is HTMLElement => section !== null)

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-25% 0px -55%', threshold: [0.1, 0.25, 0.5] })

    sections.forEach((section) => observer.observe(section))
    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const closeMobileMenu = () => {
      if (desktopQuery.matches) setMenuOpen(false)
    }
    closeMobileMenu()
    desktopQuery.addEventListener('change', closeMobileMenu)

    return () => {
      observer.disconnect()
      desktopQuery.removeEventListener('change', closeMobileMenu)
    }
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav className="navbar-shell mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-5" aria-label="Main navigation">
        <a href="#top" className="brand-mark" aria-label="Aniket Patil home">
          <span className="brand-monogram">AP</span>
          <span className="hidden sm:inline">Aniket Patil</span>
        </a>
        <div className="navbar-links-desktop items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={activeSection === link.toLowerCase() ? 'nav-link active' : 'nav-link'}
              aria-current={activeSection === link.toLowerCase() ? 'page' : undefined}
            >
              {link}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleTheme} className="icon-button" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="/resume/Aniket_Patil_Resume.pdf" download className="resume-button navbar-resume-desktop" aria-label="Download resume">
            <Download size={16} /> Resume
          </a>
          <a href="/resume/Aniket_Patil_Resume.pdf" download className="icon-button navbar-download-mobile" aria-label="Download resume">
            <Download size={18} />
          </a>
          <button type="button" onClick={() => setMenuOpen((open) => !open)} className="icon-button navbar-menu-mobile" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        {menuOpen && (
          <div className="mobile-menu md:hidden">
            {NAV_LINKS.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="nav-link">{link}</a>
            ))}
            <a href="/resume/Aniket_Patil_Resume.pdf" download className="resume-button"><Download size={16} /> Download resume</a>
          </div>
        )}
      </nav>
    </header>
  )
}
