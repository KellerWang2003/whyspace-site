"use client"
// The pricing page's plans and the table that compares them, with one switch for paying monthly or yearly that
// both follow. The table answers what's the same on every plan, then what's different (Keller, Dec 7).
import { useState } from "react"
import Link from "next/link"
import { Check, Minus } from "lucide-react"
import { cn } from "cn"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { APP_URL } from "@/lib/site"
import { DIFFERENT, PLANS, priceOf, SAME, YEARLY_OFF, type Billing, type Mark, type Plan, type PlanId } from "@/lib/plans"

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

function PlanCard({ plan, billing, seed }: { plan: Plan; billing: Billing; seed: number }) {
  return (
    <div className="relative isolate flex h-full flex-col overflow-hidden rounded-card p-7 sm:p-9">
      <CardWash color={COLOR[plan.id]} seed={seed} />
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
    </div>
  )
}

function Cell({ mark }: { mark: Mark }) {
  if (typeof mark === "object")
    return (
      <span className="type-body text-balance">
        <span className="sm:hidden">{mark.short}</span>
        <span className="max-sm:hidden">{mark.long}</span>
      </span>
    )
  return mark ? (
    <>
      <Check aria-hidden strokeWidth={1.5} className="mx-auto size-5 text-primary" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <Minus aria-hidden strokeWidth={1.5} className="mx-auto size-5 text-muted-foreground/40" />
      <span className="sr-only">Not included</span>
    </>
  )
}

function GroupRow({ title }: { title: string }) {
  return (
    <tr>
      <th scope="colgroup" colSpan={4} className="pt-14 pb-4 text-left type-heading">
        {title}
      </th>
    </tr>
  )
}

function Row({ name, marks }: { name: string; marks: Record<PlanId, Mark> }) {
  return (
    <tr className="border-t">
      <th scope="row" className="py-4 pr-4 text-left type-subhead font-normal text-balance">
        {name}
      </th>
      {PLANS.map((p) => (
        <td key={p.id} className="px-2 py-4 text-center">
          <Cell mark={marks[p.id]} />
        </td>
      ))}
    </tr>
  )
}

const EVERY = { free: true, pro: true, teams: true } as const

function Compare({ billing }: { billing: Billing }) {
  return (
    <section className="py-section">
      <h2 className="type-display-xl">Compare plans</h2>
      <table className="mt-10 w-full table-fixed border-collapse">
        <caption className="sr-only">What every plan has, then what changes from plan to plan.</caption>
        <thead>
          <tr>
            <th scope="col" className="sticky top-16 z-10 w-2/5 bg-paper py-4">
              <span className="sr-only">Feature</span>
            </th>
            {PLANS.map((p) => (
              <th key={p.id} scope="col" className="sticky top-16 z-10 bg-paper px-2 py-4 text-center font-normal">
                <span className="block type-heading">{p.name}</span>
                <span className="mt-1 block type-body text-muted-foreground tabular-nums">
                  ${priceOf(p, billing)}
                  {p.monthly > 0 && <span className="max-sm:hidden"> a member</span>}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <GroupRow title="The same on every plan" />
          {SAME.map((name) => (
            <Row key={name} name={name} marks={EVERY} />
          ))}
          <GroupRow title="What’s different" />
          {DIFFERENT.map((row) => (
            <Row key={row.name} name={row.name} marks={row.marks} />
          ))}
        </tbody>
      </table>
    </section>
  )
}

export function PricingPlans() {
  const [billing, setBilling] = useState<Billing>("monthly")
  return (
    <>
      <BillingSwitch billing={billing} onChange={setBilling} />
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.id} order={i}>
            <PlanCard plan={p} billing={billing} seed={i + 4} />
          </Reveal>
        ))}
      </div>
      <Compare billing={billing} />
    </>
  )
}
