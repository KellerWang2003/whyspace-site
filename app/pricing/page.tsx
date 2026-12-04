import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"
import { cn } from "cn"
import { APP_URL } from "@/lib/site"
import { ClosingBand, FaqList, PageHero, PageShell, Section, SectionTitle } from "@/components/mid"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Pricing · Whyspace" }

const PLANS = [
  {
    name: "Free",
    price: "$0",
    line: "For small teams getting started.",
    cta: "Get started",
    href: APP_URL,
    primary: true,
    features: ["Unlimited projects", "Bobbin for every member", "Connect any AI tool", "Desktop and web apps"],
  },
  {
    name: "Team",
    price: "Price to come",
    line: "For small product teams.",
    cta: "Request a demo",
    href: "/demo",
    features: ["Everything in Free", "Guests with limited access", "Version history", "Email support"],
  },
  {
    name: "Business",
    price: "Price to come",
    line: "For larger teams with many projects.",
    cta: "Request a demo",
    href: "/demo",
    features: ["Everything in Team", "Admin controls", "Priority support", "Custom terms"],
  },
]

const ROWS = [
  ["Projects", "Unlimited", "Unlimited", "Unlimited"],
  ["Bobbin", "Every member", "Every member", "Every member"],
  ["AI tools", "Any", "Any", "Any"],
  ["Guests", "Yes", "Yes", "Yes"],
  ["Version history", "Full", "Full", "Full"],
  ["Support", "Email", "Email", "Priority"],
]

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero title="Simple pricing for small teams." />
      <Section className="grid gap-4 pt-0 md:grid-cols-3">
        {PLANS.map((p) => (
          <div key={p.name} className={cn("flex flex-col rounded-xl border p-6", p.primary && "border-foreground")}>
            <p className="type-prose font-medium">{p.name}</p>
            <p className="mt-4 type-display">{p.price}</p>
            <p className="mt-2 type-body text-muted-foreground">{p.line}</p>
            <ul className="mt-6 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2 type-body">
                  <Check strokeWidth={1.5} className="size-4" />
                  {f}
                </li>
              ))}
            </ul>
            <Button
              className="mt-8"
              size="lg"
              variant={p.primary ? "default" : "outline"}
              nativeButton={false}
              render={p.href.startsWith("http") ? <a href={p.href} /> : <Link href={p.href} />}
            >
              {p.cta}
            </Button>
          </div>
        ))}
      </Section>
      <Section tone="layer">
        <SectionTitle title="Compare plans" />
        <div className="mt-8 overflow-x-auto rounded-xl border bg-background">
          <table className="w-full type-body">
            <thead>
              <tr className="border-b text-left">
                <th className="p-4 font-medium" />
                {PLANS.map((p) => (
                  <th key={p.name} className="p-4 font-medium">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {ROWS.map(([label, ...cells]) => (
                <tr key={label}>
                  <td className="p-4">{label}</td>
                  {cells.map((c, i) => (
                    <td key={i} className="p-4 text-muted-foreground">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <Section className="grid gap-12 lg:grid-cols-3">
        <SectionTitle title="Questions" />
        <div className="lg:col-span-2">
          <FaqList
            items={[
              { q: "Can we start free?", a: "Yes. Start on Free and move to a paid plan when your team grows." },
              { q: "Do guests count as members?", a: "The answer goes here once plans are set." },
              { q: "Can I cancel any time?", a: "Yes." },
            ]}
          />
        </div>
      </Section>
      <ClosingBand />
    </PageShell>
  )
}
