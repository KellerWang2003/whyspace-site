// Mid-fidelity building blocks: every page on this branch is built from these, so the real design can
// replace them one at a time. Visuals are gray boxes that say what goes there.
import Link from "next/link"
import { ChevronDown, Download, Image as ImageIcon, Quote as QuoteIcon } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import type { Qa } from "@/lib/site"

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-foreground px-6 py-1.5 text-center type-body text-background">
        Mid-fidelity mock. The copy and visuals are placeholders.
      </div>
      <SiteHeader />
      <main className="flex flex-1 flex-col">{children}</main>
      <SiteFooter />
    </>
  )
}

export function Section({
  id,
  children,
  className,
  tone = "paper",
}: {
  id?: string
  children: React.ReactNode
  className?: string
  tone?: "paper" | "layer"
}) {
  return (
    <section id={id} className={cn(tone === "layer" && "bg-layer", "scroll-mt-20")}>
      <div className={cn("mx-auto w-full max-w-6xl px-6 py-20 sm:py-24", className)}>{children}</div>
    </section>
  )
}

export function Visual({ label, className }: { label: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed bg-muted p-8 text-center",
        className,
      )}
    >
      <ImageIcon strokeWidth={1.5} className="size-6 text-muted-foreground" />
      <p className="max-w-md type-body text-balance text-muted-foreground">{label}</p>
    </div>
  )
}

export function CtaButtons({ className, center }: { className?: string; center?: boolean }) {
  return (
    <div className={cn("flex flex-wrap gap-3", center && "justify-center", className)}>
      <Button size="lg" className="px-5" nativeButton={false} render={<Link href="/download" />}>
        <Download strokeWidth={1.5} />
        Download
      </Button>
      <Button size="lg" variant="outline" className="px-5" nativeButton={false} render={<Link href="/demo" />}>
        Request a demo
      </Button>
    </div>
  )
}

export function PageHero({ title, line, children }: { title: string; line?: string; children?: React.ReactNode }) {
  return (
    <Section className="pt-20 pb-12 text-center sm:pt-28 sm:pb-16">
      <h1 className="mx-auto max-w-3xl type-display text-balance sm:type-hero">{title}</h1>
      {line && <p className="mx-auto mt-6 max-w-xl type-prose text-balance text-muted-foreground">{line}</p>}
      {children}
    </Section>
  )
}

export function Quote() {
  return (
    <figure className="mx-auto max-w-2xl text-center">
      <QuoteIcon strokeWidth={1.5} className="mx-auto size-6 text-muted-foreground" />
      <blockquote className="mt-4 type-title text-balance text-muted-foreground">
        A real quote from a team using Whyspace goes here.
      </blockquote>
      <figcaption className="mt-6 flex items-center justify-center gap-3">
        <span className="size-9 rounded-full bg-muted" />
        <span className="type-body text-muted-foreground">Name, role, team</span>
      </figcaption>
    </figure>
  )
}

export function FaqList({ items }: { items: Qa[] }) {
  return (
    <div className="divide-y rounded-xl border">
      {items.map((item) => (
        <details key={item.q} className="group px-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 type-prose [&::-webkit-details-marker]:hidden">
            {item.q}
            <ChevronDown strokeWidth={1.5} className="size-4 shrink-0 transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-5 type-body text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  )
}

export function SectionTitle({ title, line, center }: { title: string; line?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <h2 className="type-display text-balance">{title}</h2>
      {line && <p className="mt-4 type-prose text-balance text-muted-foreground">{line}</p>}
    </div>
  )
}

export function ClosingBand({ title = "Your team's decisions, available to every agent." }: { title?: string }) {
  return (
    <Section tone="layer" className="text-center">
      <h2 className="mx-auto max-w-2xl type-display text-balance">{title}</h2>
      <CtaButtons center className="mt-8" />
    </Section>
  )
}

export function Field({
  label,
  type = "text",
  textarea,
  options,
}: {
  label: string
  type?: string
  textarea?: boolean
  options?: string[]
}) {
  const box =
    "w-full rounded-md border bg-background px-3 py-2 type-body outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50"
  return (
    <label className="block">
      <span className="type-body font-medium">{label}</span>
      <span className="mt-1.5 block">
        {textarea ? (
          <textarea rows={4} className={box} />
        ) : options ? (
          <select className={box} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {options.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input type={type} className={box} />
        )}
      </span>
    </label>
  )
}

export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-2xl space-y-6 type-prose [&_h2]:mt-12 [&_h2]:type-title [&_p]:text-muted-foreground">
      {children}
    </div>
  )
}
