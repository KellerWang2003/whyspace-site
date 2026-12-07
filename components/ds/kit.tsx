// The design system page's own pieces, like the app's Components screen (whyspace-app screens/dev/kit.tsx):
// type and hairlines carry the layout; nothing here is decoration.
import { cn } from "cn"

/** One part of the system: a hairline, its name, then its groups. */
export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-6 border-t border-foreground/80 pt-5 pb-20">
      <header className="mb-10">
        <h2 id={`${id}-title`} className="type-title">
          {title}
        </h2>
      </header>
      <div className="flex flex-col divide-y">{children}</div>
    </section>
  )
}

/** One kind of thing inside a part: its name in the margin, the specimens beside it. */
export function Group({
  title,
  note,
  className,
  children,
}: {
  title: string
  note?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4 py-8 first:pt-0 last:pb-0 lg:flex-row lg:gap-10">
      <div className="flex shrink-0 flex-col gap-1 lg:w-36">
        <h3 className="type-label">{title}</h3>
        {note && <div className="type-label font-normal text-muted-foreground">{note}</div>}
      </div>
      <div className={cn("min-w-0 flex-1", className)}>{children}</div>
    </div>
  )
}

/** A token or class name, as you would type it. */
export function Code({ children, className }: { children: React.ReactNode; className?: string }) {
  return <code className={cn("font-mono type-label font-normal text-muted-foreground", className)}>{children}</code>
}

/** One specimen with its name under it. */
export function Specimen({
  name,
  note,
  className,
  children,
}: {
  name: React.ReactNode
  note?: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <figure className="flex min-w-0 flex-col items-start gap-3">
      <div className={cn("flex min-h-10 w-full items-center", className)}>{children}</div>
      <figcaption className="flex flex-col gap-0.5">
        <Code className="text-foreground">{name}</Code>
        {note && <span className="type-label font-normal text-muted-foreground">{note}</span>}
      </figcaption>
    </figure>
  )
}
