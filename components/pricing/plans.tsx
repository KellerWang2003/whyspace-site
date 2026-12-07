"use client"
// The pricing page's plans, with one switch for paying monthly or yearly. The comparison lives in the cards
// (Keller, Dec 7): Compare plans opens all three at once, what's the same on every plan, then what's different,
// row for row, so the cards read side by side.
import { useState } from "react"
import Link from "next/link"
import { Check, ChevronDown, Minus } from "lucide-react"
import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { APP_URL } from "@/lib/site"
import { DIFFERENT, PLANS, priceOf, SAME, YEARLY_OFF, type Billing, type Plan, type PlanId } from "@/lib/plans"

const COLOR: Record<PlanId, WashColor> = { free: "leaf", pro: "lavender", teams: "sky" }

// The price, as big as a headline.
const NUMBER = { "--text-hero": "clamp(3.25rem, 2.4rem + 2.6vw, 4.75rem)" } as React.CSSProperties

function per(plan: Plan, billing: Billing) {
  if (plan.monthly === 0) return "for your whole workspace"
  return billing === "yearly" ? "for each member a month, paid yearly" : "for each member a month"
}

function BillingSwitch({ billing, onChange }: { billing: Billing; onChange: (b: Billing) => void }) {
  return (
    <div role="group" aria-label="Billing" className="mx-auto flex w-fit items-center gap-1 rounded-full bg-layer p-1">
      {(["monthly", "yearly"] as const).map((b) => (
        <button
          key={b}
          type="button"
          aria-pressed={billing === b}
          onClick={() => onChange(b)}
          className={cn(
            "flex h-10 items-center gap-2 rounded-full border px-5 type-subhead font-medium focus-ring",
            billing === b ? "border-border bg-paper text-foreground" : "border-transparent text-muted-foreground",
          )}
        >
          {b === "monthly" ? "Monthly" : "Yearly"}
          {b === "yearly" && <span className="rounded-full bg-leaf-wash px-2 py-0.5 type-label text-foreground">Save {YEARLY_OFF * 100}%</span>}
        </button>
      ))}
    </div>
  )
}

function PlanButton({ plan }: { plan: Plan }) {
  const look = plan.primary ? "default" : "outline"
  const paper = plan.primary ? undefined : { background: "var(--color-paper)" }
  const link = plan.href === "app" ? <a href={APP_URL} /> : <Link href={plan.href} />
  return (
    <Button size="xl" variant={look} className="mt-8 w-full" style={paper} nativeButton={false} render={link}>
      {plan.cta}
    </Button>
  )
}

type Open = { open: boolean; onOpenChange: (open: boolean) => void }

function PlanCard({ plan, billing, seed, open, onOpenChange }: { plan: Plan; billing: Billing; seed: number } & Open) {
  return (
    <div className="relative isolate flex h-full flex-col overflow-hidden rounded-card p-7 sm:p-9">
      {/* The painted top keeps its height when the comparison opens, so the wash isn't painted again. */}
      <CardWash color={COLOR[plan.id]} seed={seed} className="h-96" />
      <h2 className="type-title">{plan.name}</h2>
      <p className="mt-2 min-h-12 max-w-xs type-subhead text-balance text-muted-foreground">{plan.line}</p>
      <p className="mt-10 type-hero tabular-nums" style={NUMBER}>
        ${priceOf(plan, billing)}
      </p>
      <p className="mt-2 type-body text-muted-foreground">{per(plan, billing)}</p>
      <PlanButton plan={plan} />
      <ul className="mt-8 grid gap-3">
        {plan.includes.map((item, i) => (
          <li key={item} className={cn("flex items-start gap-3 type-subhead", i === 0 && plan.id !== "free" ? "font-medium" : "font-normal")}>
            <Check strokeWidth={1.5} className="mt-1 size-4 shrink-0 text-primary" />
            {item}
          </li>
        ))}
      </ul>
      <Details plan={plan} open={open} onOpenChange={onOpenChange} />
    </div>
  )
}

/** One row of the comparison: the same rows in the same order in every card, with a fixed slot for the mark, so
 * each name wraps the same way and the rows line up across the three cards. */
function Line({ name, on }: { name: string; on: boolean }) {
  return (
    <li className={cn("flex items-start gap-4 border-t border-foreground/10 py-3 type-body", !on && "text-muted-foreground")}>
      <span className="flex-1 text-balance">{name}</span>
      {on ? (
        <Check aria-label="Included" strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-primary" />
      ) : (
        <Minus aria-label="Not included" strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-muted-foreground/40" />
      )}
    </li>
  )
}

/** The card's part of the comparison, at its bottom so it starts at the same height in every card. */
function Details({ plan, open, onOpenChange }: { plan: Plan } & Open) {
  return (
    <Collapsible open={open} onOpenChange={onOpenChange} className="mt-auto pt-8">
      <CollapsibleTrigger className="group/compare -mx-3 flex w-[calc(100%+--spacing(6))] items-center justify-between rounded-xl px-3 py-3 type-subhead font-medium focus-ring hover:bg-foreground/5">
        Compare plans
        <ChevronDown strokeWidth={1.5} className="size-4 text-muted-foreground transition-transform duration-300 group-data-panel-open/compare:rotate-180 motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <h3 className="pt-5 pb-3 type-label text-muted-foreground">The same on every plan</h3>
        <ul>
          {SAME.map((name) => (
            <Line key={name} name={name} on />
          ))}
        </ul>
        <h3 className="pt-8 pb-3 type-label text-muted-foreground">What’s different</h3>
        <ul>
          {DIFFERENT.map((row) => (
            <Line key={row.name} name={row.name} on={row.on[plan.id]} />
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly")
  const [open, setOpen] = useState(false)
  return (
    <>
      <BillingSwitch billing={billing} onChange={setBilling} />
      <div className="mt-10 grid gap-4 pb-section lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.id} order={i}>
            <PlanCard plan={p} billing={billing} seed={i + 4} open={open} onOpenChange={setOpen} />
          </Reveal>
        ))}
      </div>
    </>
  )
}
