import type { Metadata } from "next"
import { Bot, History, Lock, Users } from "lucide-react"
import { ClosingBand, PageHero, PageShell, Section } from "@/components/mid"

export const metadata: Metadata = { title: "Security · Whyspace" }

const ITEMS = [
  { icon: Users, title: "People see only what they're in.", line: "The database's access rules decide who sees what. People invited to one project see only that project." },
  { icon: Bot, title: "AI tools reach only what you can.", line: "A connected AI tool signs in as you, and reaches only Whyspace's decision and doc tools." },
  { icon: History, title: "Every change is kept.", line: "Every version of a decision keeps who changed it and with which AI tool." },
  { icon: Lock, title: "Your Bobbin answers only from your decisions.", line: "It reads only what you, the asker and everyone in the chat can all see." },
]

export default function SecurityPage() {
  return (
    <PageShell>
      <PageHero title="Your decisions stay yours." />
      <Section className="grid gap-4 pt-0 sm:grid-cols-2">
        {ITEMS.map((i) => (
          <div key={i.title} className="rounded-xl border p-6">
            <i.icon strokeWidth={1.5} className="size-5" />
            <p className="mt-4 type-prose font-medium">{i.title}</p>
            <p className="mt-1 type-body text-muted-foreground">{i.line}</p>
          </div>
        ))}
      </Section>
      <Section tone="layer" className="text-center">
        <p className="mx-auto max-w-xl rounded-lg border border-dashed bg-background p-4 type-body">
          Where data lives, how Claude handles it and our certifications go here once they are confirmed.
        </p>
      </Section>
      <ClosingBand />
    </PageShell>
  )
}
