import { ArrowRight } from 'lucide-react'
import { GithubIcon as Github } from '@/components/github-icon'
import { profile } from '@/lib/portfolio'

export function Hero() {
  return (
    <section id="top" className="mx-auto max-w-5xl px-6 pb-20 pt-20 sm:pt-28">
      <p className="font-mono text-sm text-primary">Hi, my name is</p>
      <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-3 text-balance text-2xl font-medium text-muted-foreground sm:text-4xl">
        {profile.role}. {profile.tagline}.
      </p>
      <p className="mt-6 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
        {profile.summary}
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          View my work
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <Github className="size-4" aria-hidden="true" />
          GitHub
        </a>
      </div>
    </section>
  )
}
