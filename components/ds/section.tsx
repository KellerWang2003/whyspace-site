import { cn } from "cn"

// A band of the page: full width, the content in the middle, a section's worth of space above and below.
// Paper by default; layer for a quiet change of ground; grain adds the paper texture.
export function Band({
  id,
  tone = "paper",
  grain,
  className,
  inner,
  children,
}: {
  id?: string
  tone?: "paper" | "layer"
  grain?: boolean
  className?: string
  inner?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={cn("relative isolate scroll-mt-20", tone === "layer" && "bg-layer", grain && "paper-grain", className)}>
      <div className={cn("mx-auto w-full max-w-6xl px-page py-section", inner)}>{children}</div>
    </section>
  )
}

// A section's title: a big serif line, and at most one plain line under it.
export function SectionTitle({
  title,
  line,
  size = "xl",
  center,
  className,
}: {
  title: string
  line?: string
  size?: "xl" | "display"
  center?: boolean
  className?: string
}) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <h2 className={cn("text-balance", size === "xl" ? "type-display-xl" : "type-display")}>{title}</h2>
      {line && <p className="mt-5 type-lead text-balance text-muted-foreground">{line}</p>}
    </div>
  )
}
