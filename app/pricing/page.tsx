import type { Metadata } from "next"
import Link from "next/link"
import { Check } from "lucide-react"
import { CardWash, type WashColor } from "@/components/brand/paint"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { StoryNav } from "@/components/story/nav"
import { PageHero, Questions } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"

const LINE = "The only difference is how many AI credits your team gets each month."

export const metadata: Metadata = { title: "Pricing · Whyspace", description: `Every feature on every plan. ${LINE}` }

// The app's two plans, as Settings › Plan has them: the same features, different AI credits. Pro has no price
// yet, so it says Coming soon, as the app does. Never a price that isn't set.
const PLANS: { name: string; color: WashColor; soon?: boolean; credits: string; per: string; cta: string; href: string }[] = [
  { name: "Free", color: "leaf", credits: "300", per: "AI credits a month, shared by your workspace.", cta: "Download", href: "/download" },
  { name: "Pro", color: "lavender", soon: true, credits: "600", per: "AI credits a month for each member.", cta: "Request a demo", href: "/demo" },
]

const INCLUDED = [
  "A Bobbin for every member",
  "Every AI tool you connect",
  "Decisions logged as you chat",
  "Clash checks",
  "Projects, threads and tasks",
  "Context docs",
  "Every version kept",
  "Team chat",
  "GitHub pull requests",
  "Mac and web apps",
]

const QUESTIONS = [
  { q: "What uses AI credits?", a: "Whyspace’s own AI: your Bobbin’s answers, catch-ups, clash checks and logging decisions from chats. Chatting in your own AI tools doesn’t." },
  { q: "What happens when we run out?", a: "Your Bobbin’s answers pause until the next month starts. Your decisions and docs stay as they are." },
  { q: "When does Pro arrive?", a: "Soon. Until then, every team starts on Free." },
]

// The number of credits, as big as a headline.
const NUMBER = { "--text-hero": "clamp(3.5rem, 2.4rem + 3.4vw, 5.5rem)" } as React.CSSProperties

export default function PricingPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="leaf" name="Pricing" title="Every feature on every plan." line={LINE} buttons={false}>
          <div className="pb-section">
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
              {PLANS.map((p, i) => (
                <Reveal key={p.name} order={i}>
                  <div className="relative isolate flex h-full flex-col overflow-hidden rounded-card p-8 sm:p-10">
                    <CardWash color={p.color} seed={i + 4} />
                    <div className="flex items-center gap-3">
                      <h2 className="type-title">{p.name}</h2>
                      {p.soon && <span className="rounded-full bg-paper px-3 py-1 type-label">Coming soon</span>}
                    </div>
                    <p className="mt-12 type-hero tabular-nums" style={NUMBER}>
                      {p.credits}
                    </p>
                    <p className="mt-3 max-w-xs type-lead text-balance text-muted-foreground">{p.per}</p>
                    <Button
                      size="xl"
                      variant={p.soon ? "outline" : "default"}
                      className="mt-12 self-start"
                      style={p.soon ? { background: "var(--color-paper)" } : undefined}
                      nativeButton={false}
                      render={<Link href={p.href} />}
                    >
                      {p.cta}
                    </Button>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal className="mx-auto mt-4 max-w-5xl">
              <div className="grid gap-10 rounded-card bg-layer p-8 sm:p-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
                <h2 className="type-display text-balance">Both plans include everything.</h2>
                <ul className="grid content-start gap-x-8 gap-y-4 sm:grid-cols-2">
                  {INCLUDED.map((item) => (
                    <li key={item} className="flex items-center gap-3 type-subhead font-normal">
                      <Check strokeWidth={1.5} className="size-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </PageHero>
        <Questions items={QUESTIONS} />
        <ClosingStory />
      </main>
    </>
  )
}
