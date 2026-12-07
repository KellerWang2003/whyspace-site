// Bigger pieces the site's pages are built from: a pricing plan, a blog post, a changelog entry and the FAQ.
// The mid-fi pages draw these inline today; the hi-fi pages use these.
import Link from "next/link"
import { Check } from "lucide-react"
import { cn } from "cn"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { CardWash, type WashColor } from "@/components/brand/paint"

/** One plan. The plan to pick has its color painted across the top and the primary button. */
export function PricingCard({
  name,
  price,
  line,
  features,
  cta,
  href,
  pick,
  className,
}: {
  name: string
  price: string
  line: string
  features: string[]
  cta: string
  href: string
  pick?: boolean
  className?: string
}) {
  return (
    <div className={cn("relative isolate flex flex-col overflow-hidden rounded-card border bg-background p-7", pick && "border-foreground/30", className)}>
      {pick && <CardWash color="leaf" />}
      <p className="type-subhead">{name}</p>
      <p className="mt-5 type-display">{price}</p>
      <p className="mt-2 type-body text-muted-foreground">{line}</p>
      <ul className="mt-7 flex-1 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 type-body">
            <Check strokeWidth={1.5} className="size-4 text-primary" />
            {f}
          </li>
        ))}
      </ul>
      <Button className="mt-8" size="lg" variant={pick ? "default" : "outline"} nativeButton={false} render={<Link href={href} />}>
        {cta}
      </Button>
    </div>
  )
}

/** A blog post in a list: its cover, title and one line. */
export function PostCard({ title, line, tag, wash = "sky", seed = 2 }: { title: string; line: string; tag: string; wash?: WashColor; seed?: number }) {
  return (
    <Link href="/blog" className="group flex flex-col">
      <div className="relative isolate aspect-4/3 overflow-hidden rounded-card bg-layer">
        <CardWash color={wash} seed={seed} />
      </div>
      <Badge variant="outline" className="mt-5">
        {tag}
      </Badge>
      <p className="mt-3 type-heading group-hover:underline">{title}</p>
      <p className="mt-1 type-body text-muted-foreground">{line}</p>
    </Link>
  )
}

/** A changelog entry: the date in the margin, what changed beside it. */
export function ChangelogEntry({ date, title, line, tag }: { date: string; title: string; line: string; tag?: string }) {
  return (
    <article className="grid gap-3 sm:grid-cols-4">
      <p className="type-body text-muted-foreground">{date}</p>
      <div className="sm:col-span-3">
        {tag && <Badge className="mb-3">{tag}</Badge>}
        <h3 className="type-title">{title}</h3>
        <p className="mt-2 type-prose text-muted-foreground">{line}</p>
      </div>
    </article>
  )
}

/** The FAQ: one question open at a time. */
export function Faq({ items, className }: { items: { q: string; a: string }[]; className?: string }) {
  return (
    <Accordion className={cn("border-y", className)}>
      {items.map((item) => (
        <AccordionItem key={item.q} value={item.q}>
          <AccordionTrigger>{item.q}</AccordionTrigger>
          <AccordionContent>{item.a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
