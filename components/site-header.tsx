import { profile } from '@/lib/portfolio'

const links = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-6 px-6">
        <a href="#top" className="font-mono text-sm font-medium text-foreground">
          {profile.name.split(' ').map((n) => n[0]).join('')}
          <span className="text-primary">.</span>
        </a>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-5 overflow-x-auto text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.href} className="hidden first:block sm:block">
                <a href={link.href} className="transition-colors hover:text-foreground">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
