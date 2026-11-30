export function Section({
  id,
  index,
  title,
  children,
}: {
  id: string
  index: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-5xl scroll-mt-20 px-6 py-16">
      <div className="mb-10 flex items-center gap-4">
        <h2 id={`${id}-title`} className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight text-foreground">
          <span className="font-mono text-base text-primary">{index}</span>
          {title}
        </h2>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>
      {children}
    </section>
  )
}
