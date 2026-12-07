import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"

// Cards for the site. Paper on the page, corners from the app (24 px), no shadows, no borders unless
// the card sits on paper with nothing behind it.

/** A picture with a title under it. Its color is painted across the top of the card, like the app's project cards. */
export function FeatureCard({
  title,
  wash = "leaf",
  seed = 1,
  className,
  children,
}: {
  title: string
  wash?: WashColor
  seed?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn("relative isolate flex flex-col overflow-hidden rounded-card bg-layer", className)}>
      <CardWash color={wash} seed={seed} />
      <div className="flex h-52 items-center justify-center">
        {children}
      </div>
      <p className="px-6 pt-1 pb-6 type-heading">{title}</p>
    </div>
  )
}

/** A customer's words. Placeholder bars until there are real quotes: never invent one. */
export function QuoteCard({ quote, name, role, className }: { quote?: string; name?: string; role?: string; className?: string }) {
  return (
    <figure className={cn("flex flex-col rounded-card bg-layer p-7", className)}>
      <span className="type-display leading-none text-muted-foreground/50">&ldquo;</span>
      {quote ? (
        <blockquote className="mt-2 type-prose">{quote}</blockquote>
      ) : (
        <div className="mt-2 space-y-2.5" aria-label="A customer's quote goes here">
          <div className="h-2.5 w-full rounded-full bg-border" />
          <div className="h-2.5 w-11/12 rounded-full bg-border" />
          <div className="h-2.5 w-3/5 rounded-full bg-border" />
        </div>
      )}
      <figcaption className="mt-auto flex items-center gap-3 pt-8">
        <span className="size-9 rounded-full bg-border" />
        {name ? (
          <span className="type-body">
            {name}
            <span className="block text-muted-foreground">{role}</span>
          </span>
        ) : (
          <span className="space-y-1.5">
            <span className="block h-2.5 w-24 rounded-full bg-border" />
            <span className="block h-2 w-16 rounded-full bg-border" />
          </span>
        )}
      </figcaption>
    </figure>
  )
}

/** A way into a feature page: its name, big, and an arrow that moves on hover. */
export function LinkCard({ title, href, className }: { title: string; href: string; className?: string }) {
  return (
    <Link href={href} className={cn("group flex min-h-52 flex-col justify-between rounded-card border bg-background p-7 transition-colors duration-200 hover:bg-layer", className)}>
      <span className="type-title">{title}</span>
      <ArrowRight strokeWidth={1.5} className="size-5 self-end transition-transform duration-200 ease-settle group-hover:translate-x-1" />
    </Link>
  )
}

/** A text link with an arrow, for "see more" under a section. */
export function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-1.5 type-subhead font-medium">
      {children}
      <ArrowRight strokeWidth={1.5} className="size-4 transition-transform duration-200 ease-settle group-hover:translate-x-1" />
    </Link>
  )
}
