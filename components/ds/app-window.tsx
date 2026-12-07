import { cn } from "cn"

// The app, small: a project's decisions with a new one at the top. Generic team and decisions only.
const PROJECTS = [
  ["Website", "bg-apricot"],
  ["Mobile app", "bg-sky"],
  ["Launch", "bg-lavender"],
  ["Research", "bg-rose"],
] as const

const DECISIONS = [
  ["Launch the beta on March 3.", "Designer · AI chat"],
  ["Ship onboarding before search.", "PM"],
  ["Use the new payments API.", "Engineer · coding agent"],
  ["Keep the free plan.", "PM · AI chat"],
  ["Leave dark mode for later.", "Designer"],
] as const

export function AppWindow({ className }: { className?: string }) {
  return (
    <div className={cn("grid h-110 grid-cols-(--app-window-cols) overflow-hidden rounded-window border bg-background text-left max-lg:grid-cols-1", className)}>
      <div className="relative flex flex-col gap-1 bg-layer p-3.5 pt-11 max-lg:hidden">
        <div className="absolute top-4 left-4 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2.5 rounded-full bg-border" />
          ))}
        </div>
        {PROJECTS.map(([name, dot], i) => (
          <div key={name} className={cn("flex h-8 items-center gap-2 rounded-lg px-2.5 type-body text-muted-foreground", i === 1 && "bg-background text-foreground")}>
            <span className={cn("size-2 rounded-full", dot, i === 1 && "animate-breathe")} />
            {name}
          </div>
        ))}
      </div>
      <div className="border-l p-7 max-lg:border-l-0">
        <p className="mb-4 type-heading">Decisions</p>
        {DECISIONS.map(([text, who], i) => (
          <div key={text} className={cn("flex items-center gap-2.5 px-3.5 py-3 type-body", i === 0 ? "rounded-xl bg-leaf-wash" : i > 1 && "border-t")}>
            <span className="text-primary">●</span>
            {text}
            <span className="ml-auto type-label font-normal whitespace-nowrap text-muted-foreground max-sm:hidden">{who}</span>
          </div>
        ))}
      </div>
      <div className="border-l bg-layer/40 p-6 max-lg:hidden">
        <p className="type-label text-muted-foreground">Context</p>
        <p className="mt-2.5 type-body">The beta opens March 3 with email sign-up only.</p>
        {["w-11/12", "w-4/5", "w-5/6", "w-1/2"].map((w, i) => (
          <div key={i} className={cn("mt-2.5 h-2 rounded-full bg-border/70", w, i === 0 && "mt-5")} />
        ))}
      </div>
    </div>
  )
}
