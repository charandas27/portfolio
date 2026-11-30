import { Hero } from '@/components/hero'
import { About, Contact, Experience, Projects, Skills } from '@/components/sections'
import { SiteHeader } from '@/components/site-header'
import { profile } from '@/lib/portfolio'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-border/60">
        <div className="mx-auto max-w-5xl px-6 py-8 font-mono text-xs text-muted-foreground">
          {`© ${new Date().getFullYear()} ${profile.name}`}
        </div>
      </footer>
    </>
  )
}
