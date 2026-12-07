import type { Metadata } from "next"
import { PricingPlans } from "@/components/pricing/plans"
import { StoryNav } from "@/components/story/nav"
import { PageHero, Questions } from "@/components/story/page-kit"
import { ClosingStory } from "@/components/story/sections"

const TITLE = "Start free. Upgrade when your team needs more."
const LINE = "Every plan keeps your team’s decisions in one place. Paid plans add clash detection, Slack and more AI credits."

export const metadata: Metadata = { title: "Pricing · Whyspace", description: `${TITLE} ${LINE}` }

const QUESTIONS = [
  { q: "What uses AI credits?", a: "Whyspace’s own AI: your Bobbin’s answers, catch-ups, clash checks and logging decisions from chats. Chatting in your own AI tools doesn’t." },
  { q: "What happens when we run out?", a: "Your Bobbin’s answers pause until the next month starts. Your decisions and docs stay as they are." },
  { q: "How does paying yearly work?", a: "You pay for twelve months at once, and each month costs 20% less." },
]

export default function PricingPage() {
  return (
    <>
      <StoryNav />
      <main className="flex flex-1 flex-col">
        <PageHero color="leaf" name="Pricing" title={TITLE} line={LINE} buttons={false}>
          <PricingPlans />
        </PageHero>
        <Questions items={QUESTIONS} />
        <ClosingStory />
      </main>
    </>
  )
}
