import { ArrowUp, ArrowUpRight, Code2, Download, MapPin } from 'lucide-react'

const currentYear = new Date().getFullYear()
const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
]

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <div className="footer-content">
          <div>
            <a href="#top" className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className="brand-monogram">AP</span>
              Aniket Patil
            </a>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted">
              Building thoughtful web experiences with React, TypeScript, and a focus on the details.
            </p>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted">
              <MapPin size={14} className="text-cyan-400" />
              Pune, India
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[.14em] text-muted">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col items-start gap-3">
              {footerLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-sm text-muted transition-colors hover:text-foreground">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[.14em] text-muted">Let’s connect</h2>
            <p className="mt-4 text-sm leading-6 text-muted">
              Have a role or product challenge in mind? I’d be glad to hear about it.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a href="#contact" className="primary-button">
                Get in touch <ArrowUpRight size={16} />
              </a>
              <a href="/resume/Aniket_Patil_Resume.pdf" download className="secondary-button">
                <Download size={15} /> Resume
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-[var(--border)] pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2">
            <Code2 size={14} />
            © {currentYear} Aniket Patil
          </p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-foreground">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
