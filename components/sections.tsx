import { ArrowUpRight, Mail } from 'lucide-react'
import { GithubIcon as Github } from '@/components/github-icon'
import { Section } from '@/components/section'
import { about, experience, profile, projects, skills } from '@/lib/portfolio'

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="max-w-2xl space-y-4 leading-relaxed text-muted-foreground">
        {about.map((paragraph) => (
          <p key={paragraph} className="text-pretty">
            {paragraph}
          </p>
        ))}
      </div>
    </Section>
  )
}

export function Experience() {
  return (
    <Section id="experience" index="02" title="Experience">
      <ol className="space-y-8">
        {experience.map((job) => (
          <li key={job.company} className="rounded-xl border border-border bg-card p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-medium text-foreground">
                {job.title} <span className="text-primary">@ {job.company}</span>
              </h3>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{job.period}</p>
            </div>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              {job.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Skills() {
  return (
    <Section id="skills" index="03" title="Skills">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.group} className="rounded-xl border border-border bg-card p-6">
            <h3 className="font-mono text-sm text-primary">{group.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-md bg-secondary px-3 py-1 text-sm text-secondary-foreground">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export function Projects() {
  return (
    <Section id="projects" index="04" title="Projects">
      <ul className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => (
          <li key={project.title}>
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="group flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/60"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-medium text-foreground transition-colors group-hover:text-primary">
                  {project.title}
                </h3>
                <ArrowUpRight
                  className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
              <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted-foreground">
                {project.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Contact() {
  return (
    <Section id="contact" index="05" title="Contact">
      <div className="max-w-xl">
        <p className="text-pretty leading-relaxed text-muted-foreground">
          {"I'm open to new opportunities, collaborations, and conversations about full-stack or AI work. The best way to reach me is below."}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Mail className="size-4" aria-hidden="true" />
              Say hello
            </a>
          )}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Github className="size-4" aria-hidden="true" />
            github.com/{profile.githubHandle}
          </a>
        </div>
      </div>
    </Section>
  )
}
